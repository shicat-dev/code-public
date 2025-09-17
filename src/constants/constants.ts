export const SOLANA_RPC = "https://mainnet.helius-rpc.com/?api-key=6c89f208-1da7-457d-bce2-19eee95e1330";
export const SOL_PRICE_API =
  "https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd";

export const USDC_MINT = "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v";
export const SOL_USDC_PAIR = "58oQChx4yWmvKdwLLZzBi4ChoCc2fqCUWBkwMihLYQo2";

export const STANDARD_TOKENS: TokenMetadata[] = [
  {
    mint: "So11111111111111111111111111111111111111112",
    image:
      "https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/So11111111111111111111111111111111111111112/logo.png",
    name: "Wrapped SOL",
    symbol: "SOL",
    price: {
      pricePerToken: 159.42,
      currency: "USDC",
    },
    tokenProgram: "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA",
    mutable: true,
    decimals: 9,
  },
  {
    mint: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
    image:
      "https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v/logo.png",
    name: "USD Coin",
    symbol: "USDC",
    price: {
      pricePerToken: 1,
      currency: "USDC",
    },
    tokenProgram: "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA",
    mutable: true,
    decimals: 6,
  },
  {
    mint: "Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB",
    image:
      "https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB/logo.svg",
    name: "Tether USD",
    symbol: "USDT",
    price: {
      pricePerToken: 1,
      currency: "USDC",
    },
    tokenProgram: "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA",
    mutable: true,
    decimals: 6,
  },
  {
    mint: "mSoLzYCxHdYgdzU16g5QSh3i5K3z3KZK7ytfqcJm7So",
    image:
      "https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/mSoLzYCxHdYgdzU16g5QSh3i5K3z3KZK7ytfqcJm7So/logo.png",
    name: "Marinade Staked SOL",
    symbol: "mSOL",
    price: {
      pricePerToken: 160.5,
      currency: "USDC",
    },
    tokenProgram: "MarBmsSgKXdrN1egZf5sqe1TMai9K1rChYNDJgjq7aD",
    mutable: true,
    decimals: 9,
  },
  {
    mint: "7vfCXTUXx5WJV5JADk17DUJ4ksgau7utNKj4b963voxs",
    image:
      "https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/7vfCXTUXx5WJV5JADk17DUJ4ksgau7utNKj4b963voxs/logo.png",
    name: "Ether (Wormhole)",
    symbol: "ETH",
    price: {
      pricePerToken: 3200,
      currency: "USDC",
    },
    tokenProgram: "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA",
    mutable: true,
    decimals: 8,
  },
  {
    mint: "A9mUU4qviSctJVPJdBJWkb28deg915LYJKrzQ19ji3FM",
    image:
      "https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/A9mUU4qviSctJVPJdBJWkb28deg915LYJKrzQ19ji3FM/logo.png",
    name: "USD Coin (Wormhole)",
    symbol: "USDCet",
    price: {
      pricePerToken: 1,
      currency: "USDC",
    },
    tokenProgram: "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA",
    mutable: true,
    decimals: 6,
  },
  {
    mint: "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263",
    image:
      "https://arweave.net/hQiPZOsRZXGXBJd_82PhVdlM_hACsT_q6wqwf5cSY7I",
    name: "Bonk",
    symbol: "BONK",
    price: {
      pricePerToken: 0.00003,
      currency: "USDC",
    },
    tokenProgram: "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA",
    mutable: true,
    decimals: 5,
  },
  {
    mint: "JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN",
    image:
      "https://static.jup.ag/jup/icon.png",
    name: "Jupiter",
    symbol: "JUP",
    price: {
      pricePerToken: 1.2,
      currency: "USDC",
    },
    tokenProgram: "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA",
    mutable: true,
    decimals: 6,
  },
  {
    mint: "5oVNBeEEQvYi1cX3ir8Dx5n1P7pdxydbGF2X4TxVusJm",
    image:
      "https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/5oVNBeEEQvYi1cX3ir8Dx5n1P7pdxydbGF2X4TxVusJm/logo.png",
    name: "Wrapped USDC (Allbridge from Polygon)",
    symbol: "apUSDC",
    price: {
      pricePerToken: 1,
      currency: "USDC",
    },
    tokenProgram: "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA",
    mutable: true,
    decimals: 6,
  },
  {
    mint: "7dHbWXmci3dT8UFYWYZweBLXgycu7Y3iL6trKn1Y7ARj",
    image:
      "https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/7dHbWXmci3dT8UFYWYZweBLXgycu7Y3iL6trKn1Y7ARj/logo.png",
    name: "Orca",
    symbol: "ORCA",
    price: {
      pricePerToken: 3.5,
      currency: "USDC",
    },
    tokenProgram: "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA",
    mutable: true,
    decimals: 6,
  },
  {
    mint: "SHDWyBxihqiCj6YekG2GUr7wqKLeLAMK1gHZck9pL6y",
    image:
      "https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/SHDWyBxihqiCj6YekG2GUr7wqKLeLAMK1gHZck9pL6y/logo.png",
    name: "Shadow Token",
    symbol: "SHDW",
    price: {
      pricePerToken: 0.8,
      currency: "USDC",
    },
    tokenProgram: "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA",
    mutable: true,
    decimals: 9,
  },
  {
    mint: "HZ1JovNiVvGrGNiiYvEozEVgZ58xaU3RKwX8eACQBCt3",
    image:
      "https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/HZ1JovNiVvGrGNiiYvEozEVgZ58xaU3RKwX8eACQBCt3/logo.png",
    name: "PYTH",
    symbol: "PYTH",
    price: {
      pricePerToken: 0.4,
      currency: "USDC",
    },
    tokenProgram: "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA",
    mutable: true,
    decimals: 6,
  },
];
