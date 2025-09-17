import { PublicKey, Transaction, VersionedTransaction } from "@solana/web3.js";
import { NATIVE_MINT, TOKEN_PROGRAM_ID } from "@solana/spl-token";
import {
  Liquidity,
  Token,
  Percent,
  LiquidityPoolKeys,
  jsonInfo2PoolKeys,
  CurrencyAmount,
  SOL,
  Currency,
  // @ts-expect-error - Raydium SDK types are not fully compatible
} from "@raydium-io/raydium-sdk";

import { WalletContextState } from "@solana/wallet-adapter-react";
import { solConnection } from "../utils/util";
import { SOL_USDC_PAIR, STANDARD_TOKENS } from "../constants/constants";
import { formatAmmKeysById } from "../utils/swapOnlyAmm";


// Cache to prevent duplicate API calls
const quoteCache = new Map<string, { data: unknown; timestamp: number }>();
const CACHE_DURATION = 5000; // 5 seconds

// Transaction size constants
const MAX_TRANSACTION_SIZE = 1232; // Solana's maximum transaction size in bytes
const WARNING_THRESHOLD = 1000; // Warning threshold at 1000 bytes

/**
 * Check the size of a transaction and log warnings if needed
 * @param transaction - The transaction to check
 * @param transactionType - Type of transaction for logging
 * @returns Object with size info and warnings
 */
export const checkTransactionSize = (
  transaction: Transaction | VersionedTransaction,
  transactionType: string = "Transaction"
): { size: number; isOverLimit: boolean; isNearLimit: boolean; warning: string | null } => {
  let serializedSize: number;
  
  try {
    if (transaction instanceof VersionedTransaction) {
      // For VersionedTransaction, serialize and get size
      const serialized = transaction.serialize();
      serializedSize = serialized.length;
    } else {
      // For legacy Transaction, serialize and get size
      const serialized = transaction.serialize();
      serializedSize = serialized.length;
    }
    
    const isOverLimit = serializedSize > MAX_TRANSACTION_SIZE;
    const isNearLimit = serializedSize > WARNING_THRESHOLD;
    
    let warning: string | null = null;
    
    if (isOverLimit) {
      warning = `❌ ${transactionType} size (${serializedSize} bytes) exceeds Solana's maximum limit of ${MAX_TRANSACTION_SIZE} bytes!`;
    } else if (isNearLimit) {
      warning = `⚠️ ${transactionType} size (${serializedSize} bytes) is approaching the limit of ${MAX_TRANSACTION_SIZE} bytes.`;
    }
    
    console.log(`📏 ${transactionType} Size Check:`, {
      size: `${serializedSize} bytes`,
      limit: `${MAX_TRANSACTION_SIZE} bytes`,
      usage: `${((serializedSize / MAX_TRANSACTION_SIZE) * 100).toFixed(1)}%`,
      status: isOverLimit ? 'OVER_LIMIT' : isNearLimit ? 'WARNING' : 'OK'
    });
    
    if (warning) {
      console.warn(warning);
    }
    
    return {
      size: serializedSize,
      isOverLimit,
      isNearLimit,
      warning
    };
  } catch (error) {
    console.error(`Failed to check ${transactionType} size:`, error);
    return {
      size: 0,
      isOverLimit: false,
      isNearLimit: false,
      warning: `Failed to check ${transactionType} size: ${error}`
    };
  }
};

/**
 * Check transaction size from Jupiter API response
 * @param swapTransaction - Base64 encoded transaction from Jupiter
 * @param transactionType - Type of transaction for logging
 * @returns Object with size info and warnings
 */
export const checkJupiterTransactionSize = (
  swapTransaction: string,
  transactionType: string = "Jupiter Swap"
): { size: number; isOverLimit: boolean; isNearLimit: boolean; warning: string | null } => {
  try {
    // Decode the base64 transaction
    const transactionBuf = new Uint8Array(Buffer.from(swapTransaction, 'base64'));
    const transaction = VersionedTransaction.deserialize(transactionBuf);
    
    return checkTransactionSize(transaction, transactionType);
  } catch (error) {
    console.error(`Failed to check ${transactionType} size:`, error);
    return {
      size: 0,
      isOverLimit: false,
      isNearLimit: false,
      warning: `Failed to deserialize ${transactionType}: ${error}`
    };
  }
};

// // Global cleanup function
// const cleanupCache = () => {
//   const now = Date.now();
//   for (const [key, value] of quoteCache.entries()) {
//     if (now - value.timestamp > CACHE_DURATION) {
//       quoteCache.delete(key);
//     }
//   }
// };

// // Periodic cleanup every 30 seconds
// setInterval(cleanupCache, 30000);

export const simulateJupiterSwap = async (
  wallet: WalletContextState,
  inputToken: string,
  inputDecimals: number,
  outputToken: string,
  outputDecimals: number,
  inputAmount: number,
  updateReceive: (amountOut: string) => void
) => {
  if (!wallet?.publicKey) return;

  // Prevent API calls for very small amounts
  if (inputAmount <= 0) {
    updateReceive("0.00");
    return;
  }

  // Create cache key
  const cacheKey = `${inputToken}-${outputToken}-${Math.floor(inputAmount * 1000)}`;
  const now = Date.now();
  
  // Check cache first
  if (quoteCache.has(cacheKey)) {
    const cached = quoteCache.get(cacheKey)!;
    if (now - cached.timestamp < CACHE_DURATION) {
      const data = cached.data as { outAmount?: string };
      if (data.outAmount) {
        const outputAmount = parseFloat(data.outAmount) / 10 ** outputDecimals;
        updateReceive(outputAmount.toFixed(5));
        return;
      }
    } else {
      // Remove expired cache
      quoteCache.delete(cacheKey);
    }
  }

  const url = `https://ultra-api.jup.ag/order?inputMint=${inputToken}&outputMint=${outputToken}&amount=${inputAmount * 10 ** inputDecimals}&taker=${wallet?.publicKey.toBase58()}&swapMode=ExactIn`;

  try {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(10000) // 10 second timeout
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Check transaction size if swapTransaction is available
    if (data.swapTransaction) {
      console.log("🔍 Checking Jupiter transaction size...");
      const sizeCheck = checkJupiterTransactionSize(data.swapTransaction, "Jupiter Swap Simulation");
      
      if (sizeCheck.isOverLimit) {
        console.error("❌ Transaction size exceeds Solana limit - swap may fail!");
      } else if (sizeCheck.isNearLimit) {
        console.warn("⚠️ Transaction size is large - monitor for potential issues");
      } else {
        console.log("✅ Transaction size is within acceptable limits");
      }
    }
    
    // Cache the response
    quoteCache.set(cacheKey, { data, timestamp: now });
    
    // Clean old cache entries
    for (const [key, value] of quoteCache.entries()) {
      if (now - value.timestamp > CACHE_DURATION) {
        quoteCache.delete(key);
      }
    }
    
    // Extract the output amount from Jupiter response
    if (data.outAmount) {
      const outputAmount = parseFloat(data.outAmount) / 10 ** outputDecimals;
      updateReceive(outputAmount.toFixed(5));
    } else {
      updateReceive("0.00");
    }
  } catch (error: unknown) {
    if (error instanceof Error && error.name !== 'AbortError') {
      console.error("Failed to fetch Jupiter quote:", error);
    }
    updateReceive("0.00");
  }
};

/**
 * Check transaction size for Raydium swap transactions
 * @param wallet - Wallet context
 * @param inputToken - Input token mint
 * @param inputAmount - Input amount
 * @param reverse - Whether it's a reverse swap
 * @returns Promise with transaction size info
 */
export const checkRaydiumTransactionSize = async (
  wallet: WalletContextState,
  _inputToken: string,
  inputAmount: number,
  reverse: boolean
): Promise<{ size: number; isOverLimit: boolean; isNearLimit: boolean; warning: string | null }> => {
  try {
    const solCurrency = new Token(
      TOKEN_PROGRAM_ID,
      new PublicKey(STANDARD_TOKENS[0].mint),
      STANDARD_TOKENS[0].decimals
    );
    const usdcCurrency = new Token(
      TOKEN_PROGRAM_ID,
      new PublicKey(STANDARD_TOKENS[1].mint),
      STANDARD_TOKENS[1].decimals
    );

    // Get the transaction from Raydium
    const poolInfos = await formatAmmKeysById(solConnection, SOL_USDC_PAIR);
    const poolKeys = jsonInfo2PoolKeys(poolInfos) as LiquidityPoolKeys;
    
    if (!poolKeys) {
      throw new Error("Failed to fetch pool info");
    }

    // Create a mock transaction to check size
    const mockTransaction = new Transaction();
    mockTransaction.feePayer = wallet.publicKey!;
    
    // Add some basic instructions that would be in a real swap
    // This is a simplified version for size estimation
    const { getBuyTx, getSellTx } = await import("../utils/swapOnlyAmm");
    
    const swapTx = reverse
      ? await getBuyTx(solConnection, wallet, solCurrency, usdcCurrency, inputAmount, SOL_USDC_PAIR)
      : await getSellTx(solConnection, wallet, solCurrency, usdcCurrency, inputAmount, SOL_USDC_PAIR);

    if (swapTx instanceof VersionedTransaction) {
      return checkTransactionSize(swapTx, "Raydium Swap");
    } else if (swapTx && typeof swapTx === 'object' && 'serialize' in swapTx) {
      return checkTransactionSize(swapTx as Transaction, "Raydium Swap");
    } else {
      throw new Error("Invalid transaction type received from Raydium");
    }
  } catch (error) {
    console.error("Failed to check Raydium transaction size:", error);
    return {
      size: 0,
      isOverLimit: false,
      isNearLimit: false,
      warning: `Failed to check Raydium transaction size: ${error}`
    };
  }
};

export const simulateSwap = async (
  wallet: WalletContextState,
  inputToken: string,
  inputAmount: number,
  updateReceive: (amountOut: string) => void
) => {
  if (!wallet?.publicKey) return;

  // for SOL-USDC pair
  const solCurrency = new Token(
    TOKEN_PROGRAM_ID,
    new PublicKey(STANDARD_TOKENS[0].mint),
    STANDARD_TOKENS[0].decimals
  );
  const usdcCurrency = new Token(
    TOKEN_PROGRAM_ID,
    new PublicKey(STANDARD_TOKENS[1].mint),
    STANDARD_TOKENS[1].decimals
  );

  let reverse = true;
  if (inputToken === NATIVE_MINT.toString()) {
    reverse = false;
  }

  try {
    console.log("Simulating output amount..");
    
    // Check transaction size before proceeding
    console.log("🔍 Checking Raydium transaction size...");
    const sizeCheck = await checkRaydiumTransactionSize(wallet, inputToken, inputAmount, reverse);
    
    if (sizeCheck.isOverLimit) {
      console.error("❌ Raydium transaction size exceeds Solana limit - swap may fail!");
    } else if (sizeCheck.isNearLimit) {
      console.warn("⚠️ Raydium transaction size is large - monitor for potential issues");
    } else {
      console.log("✅ Raydium transaction size is within acceptable limits");
    }
    
    const poolInfos = await formatAmmKeysById(solConnection, SOL_USDC_PAIR);
    const poolKeys = jsonInfo2PoolKeys(poolInfos) as LiquidityPoolKeys;
    if (poolKeys == null) {
      console.error("Failed to fetch pool info");
      return;
    }

    const poolInfo = await Liquidity.fetchInfo({
      connection: solConnection,
      poolKeys,
    });

    if (reverse) {
      // default slippage
      const slippage = new Percent(1, 100);

      const amountIn = Math.floor(inputAmount * 10 ** usdcCurrency.decimals);
      console.log("amountOut", amountIn);
      const currencyOut = new CurrencyAmount(
        new Currency(
          usdcCurrency.decimals,
          usdcCurrency.symbol,
          usdcCurrency.name
        ),
        amountIn
      );

      const { minAmountOut } = Liquidity.computeAmountOut({
        poolKeys: poolKeys,
        poolInfo: poolInfo,
        amountIn: currencyOut,
        currencyOut: solCurrency,
        slippage: slippage,
      });

      const outputAmount =
        parseFloat(minAmountOut.raw) * 50 / 10 ** solCurrency.decimals;
      console.log("minAmountOut", outputAmount);

      updateReceive(outputAmount.toFixed(5));
    } else {
      // default slippage
      const slippage = new Percent(1, 100);

      const amountIn = Math.floor(inputAmount * 10 ** solCurrency.decimals);
      console.log("amountIn", amountIn);
      const currencyIn = new CurrencyAmount(SOL, amountIn);

      const { minAmountOut } = Liquidity.computeAmountOut({
        poolKeys: poolKeys,
        poolInfo: poolInfo,
        amountIn: currencyIn,
        currencyOut: usdcCurrency,
        slippage: slippage,
      });

      const outputAmount =
        parseFloat(minAmountOut.raw) / 10 ** usdcCurrency.decimals;
      console.log("minAmountOut", outputAmount);

      updateReceive(outputAmount.toFixed(5));
    }
  } catch (error) {
    console.error("Failed to simulate swap", error);
  }
};


