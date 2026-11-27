// `why` lines for ctrld and Twelvestrings are Raagan's own words; the Seri line was approved as drafted.

export const featured = [
  {
    id: 'ctrld',
    no: '01 · FroMH',
    title: 'ctrld',
    kind: 'ctrld',
    blurb:
      'A wallet that helps people keep the financial promises they make to themselves, with spending pacts, stakes, and trusted accountability before money moves.',
    why: 'Built because budget apps only tell you what happened. ctrld checks you before the money leaves.',
    tags: ['Product', 'UI/UX', 'Mobile'],
    links: [
      { label: 'Discover ctrld', href: 'https://tryctrld.xyz/', external: true },
      { label: 'Read on FroMH', href: '/fromh', external: false },
    ],
  },
  {
    id: 'twelvestrings',
    no: '02 · FroMH',
    title: 'Twelvestrings',
    kind: 'strings',
    blurb:
      'Browser-based guitar practice with live pitch detection, an interactive fretboard, and real-time note sharing over WebSockets.',
    why: "Built because I wanted to play a guitar game with a friend and couldn't find one, so I built my own.",
    tags: ['Rust', 'React', 'Web Audio', 'WebSockets'],
    links: [
      { label: 'Visit', href: 'https://twelvestrings.xyz', external: true },
      { label: 'GitHub', href: 'https://github.com/raagan-u/twelvestrings', external: true },
    ],
  },
  {
    id: 'seri',
    no: '03',
    title: 'Seri Protocol',
    kind: 'seri',
    blurb:
      "Permissionless price discovery on Solana. Any tokenized asset enters an auction, the market finds the fair price, and liquidity bootstraps itself. Inspired by Uniswap's CCA, built natively for Solana.",
    why: 'Built so that no bots and no insiders decide what something is worth.',
    tags: ['Solana', 'Anchor', 'Rust', 'Vue'],
    links: [{ label: 'GitHub', href: 'https://github.com/raagan-u/seri_protocol', external: true }],
  },
];

export const more = [
  {
    id: 'particle',
    title: 'Particle-PartiSync',
    description:
      'Particle, an ERC20 with blacklisting and whitelisting, and PartiSync, a subscription smart contract.',
    tech: ['Solidity'],
    github: 'https://github.com/raagan-u/particle-partisync',
    contracts: [
      {
        name: 'Particle Token',
        address: '0x733E0CF1fFcBdB93f456e1317Ec8306F8acea404',
        network: 'Arbitrum Sepolia',
        explorer: 'https://sepolia.arbiscan.io/address/',
      },
      {
        name: 'PartiSync',
        address: '0x4fe06c9d281F66a2D9849d60ACa9ef4c506B4d7A',
        network: 'Arbitrum Sepolia',
        explorer: 'https://sepolia.arbiscan.io/address/',
      },
    ],
  },
  {
    id: 'zappit',
    title: 'zAppIt',
    description:
      'Cross-chain payments and fund requests through NFC taps, with anonymous networking powered by zero-knowledge proofs.',
    tech: ['TypeScript', 'React Native', 'Expo', 'NFC', 'ethers.js'],
    github: 'https://github.com/raagan-u/zAppIt',
  },
  {
    id: 'simplmempl',
    title: 'SimplMempl',
    description:
      'A simple mempool, node and blockchain, built to learn data structures and algorithms by building a mempool and a node with validation pipelines.',
    badge: 'Hand-written. No LLM or AI-generated code.',
    tech: ['Rust'],
    github: 'https://github.com/raagan-u/SimplMempl',
  },
  {
    id: 'javacard',
    title: 'JavaCard Playground',
    description: 'A playground for JavaCard programs, with SECP256k1 digest signing implemented on the card.',
    tech: ['Java', 'JavaCard'],
    github: 'https://github.com/raagan-u/javacardplayground',
  },
  {
    id: 'wallet-rs',
    title: 'Wallet-rs',
    description: 'A blockchain wallet in Rust.',
    tech: ['Rust', 'Bitcoin', 'Alloy'],
    github: 'https://github.com/raagan-u/wallet-rs',
  },
  {
    id: 'garden-tui',
    title: 'Garden-TUI',
    description: 'A terminal UI for the Garden Finance API.',
    tech: ['Rust', 'Bitcoin', 'Ratatui', 'Alloy'],
    github: 'https://github.com/raagan-u/garden-tui',
  },
];

export const contributions = [
  {
    id: 'merry',
    title: 'Merry',
    description: 'A multi-blockchain testing environment.',
    tech: ['Docker', 'Go'],
    github: 'https://github.com/raagan-u/merry',
  },
  {
    id: 'blockchain',
    title: 'Blockchain',
    description: 'Go clients for interacting with blockchain nodes, including a Bitcoin batcher wallet.',
    tech: ['Go', 'Bitcoin', 'Geth'],
    github: 'https://github.com/hashiraio/blockchain',
  },
];

const icon = (file) => new URL(`../assets/tech/${file}`, import.meta.url).href;

// Groups of what I've worked with. Every item has an icon.
export const toolbox = [
  {
    title: 'Backend',
    note: "Where I'm strongest",
    items: [
      { name: 'Rust', icon: icon('rust.png') },
      { name: 'Go', icon: icon('go.svg') },
      { name: 'Python', icon: icon('python.ico') },
      { name: 'PostgreSQL', icon: icon('postgres.png') },
      { name: 'MongoDB', icon: icon('mongo.png') },
      { name: 'SQL', icon: icon('sql.png') },
      { name: 'Docker', icon: icon('docker.png') },
    ],
  },
  {
    title: 'Blockchain & smart contracts',
    note: 'Bitcoin, EVM and Solana',
    items: [
      { name: 'Solidity', icon: icon('solidity.ico') },
      { name: 'Bitcoin', icon: icon('bitcoin.png') },
      { name: 'Solana / Anchor', icon: icon('solana.svg') },
      { name: 'Lightning', icon: icon('zap.svg') },
      { name: 'Alloy / ethers.js', icon: icon('ethereum.svg') },
    ],
  },
  {
    title: 'Web & mobile',
    note: 'Interfaces people actually use',
    items: [
      { name: 'React', icon: icon('react.png') },
      { name: 'Vue', icon: icon('vue.png') },
      { name: 'TypeScript', icon: icon('ts.png') },
      { name: 'React Native / Expo', icon: icon('expo.svg') },
    ],
  },
  {
    title: 'Design & product',
    note: 'Learning, and getting better every week',
    items: [{ name: 'Figma', icon: icon('figma.svg') }, { name: 'UI/UX design', icon: icon('pen-tool.svg') }, { name: 'Market research', icon: icon('search.svg') }],
  },
  {
    title: 'Exploring for fun',
    note: 'Curious, not claiming mastery',
    items: [{ name: 'Unity', icon: icon('unity.svg') }, { name: 'Hardware', icon: icon('cpu.svg') }, { name: 'JavaCard', icon: icon('credit-card.svg') }],
  },
];

export const socials = [
  { label: 'GitHub', href: 'https://github.com/raagan-u' },
  { label: 'LinkedIn', href: 'https://in.linkedin.com/in/raagan-u-01a170203' },
  { label: 'Instagram', href: 'https://www.instagram.com/_raagan' },
  { label: 'Email', href: 'mailto:raaganuthayaargn@gmail.com' },
];
