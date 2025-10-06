export interface Question {
  level: number
  question: string
  options: {
    A: string
    B: string
    C: string
    D: string
  }
  correctAnswer: "A" | "B" | "C" | "D"
  explanation: string
  prize: string
}

export const quizQuestions: Question[] = [
  // Levels 1-5: Basic Re Protocol concepts
  {
    level: 1,
    question: "What is Re Protocol?",
    options: {
      A: "A cryptocurrency exchange",
      B: "A decentralized reinsurance protocol",
      C: "A lending platform",
      D: "A NFT marketplace",
    },
    correctAnswer: "B",
    explanation:
      "Re Protocol is a decentralized reinsurance protocol that bridges traditional insurance markets with DeFi by connecting institutional capital to fully collateralized insurance risk.",
    prize: "$100",
  },
  {
    level: 2,
    question: "What does ICL stand for in Re Protocol?",
    options: {
      A: "International Capital Ledger",
      B: "Insurance Capital Layer",
      C: "Integrated Crypto Liquidity",
      D: "Investment Collateral Lock",
    },
    correctAnswer: "B",
    explanation:
      "ICL stands for Insurance Capital Layer, which are the core custody vaults within Re Protocol that hold user deposits and allocate capital to the reinsurance market.",
    prize: "$500",
  },
  {
    level: 3,
    question: "What are the two main yield tokens offered by Re Protocol?",
    options: {
      A: "reETH and reBTC",
      B: "reUSD and reUSDe",
      C: "reDAI and reUSDC",
      D: "reLINK and reUNI",
    },
    correctAnswer: "B",
    explanation:
      "Re Protocol offers reUSD (principal-protected, low-volatility) and reUSDe (profit-sharing, first-loss) as its two main yield tokens for capital providers.",
    prize: "$1,000",
  },
  {
    level: 4,
    question: "What type of asset do capital providers stake into ICL smart contracts?",
    options: {
      A: "Bitcoin",
      B: "Ethereum",
      C: "Stablecoins like USDC",
      D: "NFTs",
    },
    correctAnswer: "C",
    explanation:
      "Capital providers stake admitted assets such as USDC into the Insurance Capital Layer smart contracts, which then mint reUSD or reUSDe tokens.",
    prize: "$2,500",
  },
  {
    level: 5,
    question: "What is the primary source of yield in Re Protocol?",
    options: {
      A: "Trading fees",
      B: "Staking rewards",
      C: "Underwriting spread from insurance premiums",
      D: "Liquidation penalties",
    },
    correctAnswer: "C",
    explanation:
      "Yield is earned through the underwriting spread from fully collateralized U.S. insurance programs, focusing on low-volatility lines like homeowners, auto, and workers' compensation.",
    prize: "$5,000",
  },
  // Levels 6-10: Intermediate - products, capital structure, returns
  {
    level: 6,
    question: "What is the key characteristic of reUSD?",
    options: {
      A: "High risk, high reward token",
      B: "Principal-protected, low-volatility token",
      C: "Governance token",
      D: "Collateral-free lending token",
    },
    correctAnswer: "B",
    explanation:
      "reUSD is a principal-protected, low-volatility token with its price tracking the higher of 7-day average SOFR + 250 bps or Ethena sUSDe basis yield, suitable for passive yield seekers.",
    prize: "$10,000",
  },
  {
    level: 7,
    question: "What is the historical IRR (Internal Rate of Return) range for reUSDe holders?",
    options: {
      A: "5-8%",
      B: "8-12%",
      C: "16-25%",
      D: "30-40%",
    },
    correctAnswer: "C",
    explanation:
      "reUSDe has historically yielded 16-25% IRR net of fees, as holders absorb portfolio losses but capture surplus profits from the first-loss position.",
    prize: "$25,000",
  },
  {
    level: 8,
    question: "How does capital move from ICLs to reinsurers?",
    options: {
      A: "Direct blockchain transfers",
      B: "Through legally binding Surplus Notes",
      C: "Via peer-to-peer lending",
      D: "Automated market makers",
    },
    correctAnswer: "B",
    explanation:
      "Capital is lent under legally binding Surplus Notes to vetted reinsurers, with funds moving off-chain into U.S.-domiciled trust banks as collateral.",
    prize: "$50,000",
  },
  {
    level: 9,
    question: "What must be signed before capital can be withdrawn from an ICL?",
    options: {
      A: "Smart Contract Release",
      B: "Governance Proposal",
      C: "Surplus Note",
      D: "Liquidity Pool Agreement",
    },
    correctAnswer: "C",
    explanation:
      "Capital can only be withdrawn from an ICL after a Surplus Note is signed between Re Protocol and a licensed reinsurer, ensuring proper legal and financial structure.",
    prize: "$100,000",
  },
  {
    level: 10,
    question: "What types of insurance lines does Re Protocol focus on?",
    options: {
      A: "High-risk exotic derivatives",
      B: "Low-volatility lines like homeowners, auto, and workers' comp",
      C: "Cryptocurrency insurance only",
      D: "International shipping insurance",
    },
    correctAnswer: "B",
    explanation:
      "Re Protocol focuses on low-volatility insurance lines including homeowners, auto, and workers' compensation to provide stable, predictable returns.",
    prize: "$250,000",
  },
  // Levels 11-15: Advanced - technical design, liquidity, risk
  {
    level: 11,
    question: "What technology does Re Protocol use for risk management and transparency?",
    options: {
      A: "Manual audits only",
      B: "Chainlink Oracles and actuarial analysis",
      C: "Centralized databases",
      D: "Community voting",
    },
    correctAnswer: "B",
    explanation:
      "Re Protocol employs actuarial analysis and Chainlink Oracles for risk management and transparency, publishing trust balances and surplus-note schedules on-chain.",
    prize: "$500,000",
  },
  {
    level: 12,
    question: "What is the key difference between reUSD and reUSDe in terms of risk exposure?",
    options: {
      A: "reUSD has higher risk than reUSDe",
      B: "Both have identical risk profiles",
      C: "reUSDe is first-loss and absorbs portfolio losses, reUSD is principal-protected",
      D: "reUSD is uninsured, reUSDe is fully insured",
    },
    correctAnswer: "C",
    explanation:
      "reUSDe holders are in a first-loss position, absorbing portfolio losses but capturing surplus profits, while reUSD is principal-protected with lower volatility.",
    prize: "$750,000",
  },
  {
    level: 13,
    question: "What is Re Protocol's target annual asset growth (APY)?",
    options: {
      A: "Up to 10% APY",
      B: "Up to 15% APY",
      C: "Up to 23% APY",
      D: "Up to 35% APY",
    },
    correctAnswer: "C",
    explanation:
      "Re Protocol aims for an annual asset growth of up to 23% APY, providing attractive risk-adjusted returns through its reinsurance marketplace.",
    prize: "$1,000,000",
  },
  {
    level: 14,
    question: "How does Re Protocol ensure full collateralization of insurance risk?",
    options: {
      A: "Through fractional reserves",
      B: "By moving funds to U.S.-domiciled trust banks as collateral",
      C: "Using algorithmic stablecoins",
      D: "Via uncollateralized lending",
    },
    correctAnswer: "B",
    explanation:
      "Re Protocol ensures full collateralization by moving capital off-chain into U.S.-domiciled trust banks as collateral under legally binding Surplus Notes with licensed reinsurers.",
    prize: "$2,000,000",
  },
  {
    level: 15,
    question: "What is the primary innovation that Re Protocol brings to the reinsurance industry?",
    options: {
      A: "Eliminating all insurance premiums",
      B: "Tokenized access to reinsurance-backed contracts with blockchain transparency and lower barriers to entry",
      C: "Replacing all traditional insurance companies",
      D: "Creating unregulated insurance markets",
    },
    correctAnswer: "B",
    explanation:
      "Re Protocol's key innovation is providing tokenized access to reinsurance-backed contracts through blockchain technology, offering unprecedented transparency, efficiency, and lower barriers to entry compared to traditional reinsurance markets.",
    prize: "$5,000,000",
  },
]

export const prizeStructure = [
  "$100",
  "$500",
  "$1,000",
  "$2,500",
  "$5,000",
  "$10,000",
  "$25,000",
  "$50,000",
  "$100,000",
  "$250,000",
  "$500,000",
  "$750,000",
  "$1,000,000",
  "$2,000,000",
  "$5,000,000",
]
