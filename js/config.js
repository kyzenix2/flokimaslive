/* =========================================================
   Floki's Christmas ($FLOKIMAS) - Ethereum site config
   To go live, edit ONLY this file:
     - CA:     set to the Ethereum ERC-20 address, e.g. "0x..."  (keep "TBA" until launch)
     - X_URL:  official X account URL   (leave "" to keep hidden)
     - TG_URL: official Telegram URL    (leave "" to keep hidden)
   Trade / explorer links switch to the token automatically once CA is a valid 0x address.
   ========================================================= */
window.FLOKIMAS_CONFIG = {
  NAME: "Floki's Christmas",
  TICKER: "FLOKIMAS",
  CHAIN: "Ethereum",
  CHAIN_ID: 1,

  CA: "0x915ba2df37b30fa5d316321866b19003dc466283",
  X_URL: "https://x.com/flokimas_on_eth",
  TG_URL: "",

  // Ethereum links
  UNISWAP_BASE: "https://app.uniswap.org/swap?chain=mainnet",
  ETHEREUM_BASE: "https://etherscan.io/token/",
  DEXSCREENER_BASE: "https://dexscreener.com/ethereum/"
};
