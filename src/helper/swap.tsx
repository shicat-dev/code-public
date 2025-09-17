import {
  PublicKey,
  Transaction,
  TransactionInstruction,
  VersionedTransaction,
} from "@solana/web3.js";
import { checkTransactionSize, checkJupiterTransactionSize } from "./simulateSwap";
import {
  NATIVE_MINT,
  TOKEN_PROGRAM_ID,
  createAssociatedTokenAccountInstruction,
  getAssociatedTokenAddressSync,
} from "@solana/spl-token";
import {
  Token,
  // @ts-ignore
} from "@raydium-io/raydium-sdk";
import { WalletContextState } from "@solana/wallet-adapter-react";
import { solConnection } from "../utils/util";
import { SOL_USDC_PAIR, STANDARD_TOKENS } from "../constants/constants";
import { getBuyTx, getSellTx } from "../utils/swapOnlyAmm";

export const jupiterSwap = async (
  wallet: WalletContextState,
  inputToken: string,
  inputDecimals: number,
  outputToken: string,
  inputAmount: number,
  onSwap: (result: string) => void,
  onFailed: (error: string) => void
) => {
  if (!wallet?.signTransaction || !wallet?.publicKey) {
    onFailed("wallet not connected");
    return;
  }

  try {
    console.log("Starting Jupiter swap...");
    
    // Step 1: Get quote from Jupiter API
    const amountIn = Math.floor(inputAmount * 10 ** inputDecimals);
    const quoteUrl = `https://quote-api.jup.ag/v6/quote?inputMint=${inputToken}&outputMint=${outputToken}&amount=${amountIn}&slippageBps=50`;
    
    console.log("Fetching quote from Jupiter...");
    const quoteResponse = await fetch(quoteUrl);
    
    if (!quoteResponse.ok) {
      throw new Error(`Quote API error: ${quoteResponse.status}`);
    }
    
    const quoteData = await quoteResponse.json();
    console.log("Quote received:", quoteData);

    // Step 2: Get serialized swap transaction
    console.log("Getting swap transaction...");
    const swapResponse = await fetch('https://quote-api.jup.ag/v6/swap', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        quoteResponse: quoteData,
        userPublicKey: wallet.publicKey.toString(),
        wrapAndUnwrapSol: true,
        dynamicComputeUnitLimit: true,
        prioritizationFeeLamports: {
          priorityLevelWithMaxLamports: {
            maxLamports: 10000000,
            priorityLevel: "high"
          }
        }
      })
    });

    if (!swapResponse.ok) {
      throw new Error(`Swap API error: ${swapResponse.status}`);
    }

    const swapData = await swapResponse.json();
    console.log("Swap transaction received:", swapData);

    // Step 3: Check transaction size before deserializing
    console.log("🔍 Checking Jupiter transaction size...");
    const sizeCheck = checkJupiterTransactionSize(swapData.swapTransaction, "Jupiter Swap");
    
    if (sizeCheck.isOverLimit) {
      console.error("❌ Transaction size exceeds Solana limit - swap will likely fail!");
      onFailed(`Transaction too large: ${sizeCheck.size} bytes (max: 1232 bytes)`);
      return;
    } else if (sizeCheck.isNearLimit) {
      console.warn("⚠️ Transaction size is large - monitor for potential issues");
    } else {
      console.log("✅ Transaction size is within acceptable limits");
    }

    // Step 4: Deserialize the transaction
    const swapTransactionBuf = new Uint8Array(Buffer.from(swapData.swapTransaction, 'base64'));
    const transaction = VersionedTransaction.deserialize(swapTransactionBuf);
    
    console.log("Sending transaction via wallet...");
    
    // Use wallet's sendTransaction method instead of manual signing
    const txid = await wallet.sendTransaction!(transaction, solConnection, {
      skipPreflight: true,
      maxRetries: 2
    });

    console.log("Transaction sent:", txid);
    
    if (txid === "1111111111111111111111111111111111111111111111111111111111111111") {
      throw new Error("Transaction failed to send - received placeholder transaction ID");
    }

    // Step 4: Confirm transaction
    await solConnection.confirmTransaction(txid, "confirmed");

    const swapTx = `https://solscan.io/tx/${txid}`;
    console.log("Swap completed:", swapTx);
    onSwap(swapTx);

  } catch (error) {
    console.error("Jupiter swap failed:", error);
    onFailed(error instanceof Error ? error.message : JSON.stringify(error));
  }
};


export const swap = async (
  wallet: WalletContextState,
  inputToken: string,
  inputAmount: number,
  onSwap: (result: string) => void,
  onFailed: (error: string) => void
) => {
  if (!wallet?.signTransaction || !wallet?.publicKey) {
    onFailed("wallet not connected");
    return;
  }

  let reverse = true;
  if (inputToken === NATIVE_MINT.toString()) {
    reverse = false;
  }

  // // for SOL-USDC pair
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

  try {
    let preIxs: TransactionInstruction[] = [];

    const wSolAccount = getAssociatedTokenAddressSync(
      solCurrency.mint,
      wallet.publicKey!
    );

    const wSolAccountInfo = await solConnection.getAccountInfo(wSolAccount);
    if (!wSolAccountInfo) {
      preIxs.push(
        createAssociatedTokenAccountInstruction(
          wallet.publicKey,
          wSolAccount,
          wallet.publicKey,
          solCurrency.mint
        )
      );
      // }

      // // Wrap input sol
      // if (!reverse) {
      // preIxs.push(
      //   SystemProgram.transfer({
      //     fromPubkey: wallet.publicKey,
      //     toPubkey: wSolAccount,
      //     lamports: amountIn,
      //   })
      // );
      // preIxs.push(createSyncNativeInstruction(wSolAccount, TOKEN_PROGRAM_ID));
    }

    const tokenAta = getAssociatedTokenAddressSync(
      usdcCurrency.mint,
      wallet.publicKey!
    );
    const tokenAtaInfo = await solConnection.getAccountInfo(tokenAta);
    if (!tokenAtaInfo) {
      preIxs.push(
        createAssociatedTokenAccountInstruction(
          wallet.publicKey,
          tokenAta,
          wallet.publicKey,
          solCurrency.mint
        )
      );
    }

    if (preIxs.length > 0) {
      const preTx = new Transaction();
      preTx.add(...preIxs);
      preTx.feePayer = wallet.publicKey;
      const latestBlockhash = await solConnection.getLatestBlockhash();
      preTx.recentBlockhash = latestBlockhash.blockhash;

      const txSig = await wallet.sendTransaction(preTx, solConnection);
      console.log(`Wrap sol transaction: ${txSig}`);
      await solConnection.confirmTransaction(txSig);
    }

    const walletSendTx = reverse
      ? await getBuyTx(
        solConnection,
        wallet,
        solCurrency,
        usdcCurrency,
        inputAmount,
        SOL_USDC_PAIR
      )
      : await getSellTx(
        solConnection,
        wallet,
        solCurrency,
        usdcCurrency,
        inputAmount,
        SOL_USDC_PAIR
      );

    console.log("Send and confirm swap transaction..");
    // Sign and send
    if (walletSendTx instanceof VersionedTransaction) {
      // Check transaction size before sending
      console.log("🔍 Checking Raydium transaction size...");
      const sizeCheck = checkTransactionSize(walletSendTx, "Raydium Swap");
      
      if (sizeCheck.isOverLimit) {
        console.error("❌ Raydium transaction size exceeds Solana limit - swap will likely fail!");
        onFailed(`Transaction too large: ${sizeCheck.size} bytes (max: 1232 bytes)`);
        return;
      } else if (sizeCheck.isNearLimit) {
        console.warn("⚠️ Raydium transaction size is large - monitor for potential issues");
      } else {
        console.log("✅ Raydium transaction size is within acceptable limits");
      }
      
      const latestBlockhash = await solConnection.getLatestBlockhash();
      walletSendTx.message.recentBlockhash = latestBlockhash.blockhash;
      // wallet.signTransaction(walletSendTx);
      console.log(
        (await solConnection.simulateTransaction(walletSendTx, undefined)).value
          .logs
      );
      const txSig = await wallet.sendTransaction(walletSendTx, solConnection, {
        skipPreflight: true,
        preflightCommitment: "processed",
      });
      const res = await solConnection.confirmTransaction(txSig, "processed");
      console.log(res);
      const swapTx = txSig ? `https://solscan.io/tx/${txSig}` : "";
      onSwap(swapTx);
    } else {
      onFailed("Swap failed");
    }
  } catch (error) {
    console.error("Failed to simulate swap", error);
    onFailed(JSON.stringify(error));
  }
};


