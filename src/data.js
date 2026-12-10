export const BRAND_LOGO = "/logo/Bypass365.png";

export const products = [
  {
    id: 1,
    name: "VPN",
    emoji: "🔒",
    featured: true,
    tagline: "Your Privacy, Our Priority",
    description: "Military-grade encryption with 8 servers across 4 continents — built for Windows and Android.",
    color: { bg: "linear-gradient(135deg,#0f2027,#203a43,#2c5364)", accent: "#00d4ff" },
    features: [
      "8 servers spanning 4 continents worldwide",
      "Military-grade AES-256 encryption",
      "Zero-log policy — your data stays yours",
      "Available on Windows and Android",
    ],
    tags: ["Windows", "Android", "8 Servers"],
  },
  {
    id: 2,
    name: "Antivirus",
    emoji: "🛡️",
    featured: false,
    tagline: "Stay Protected 24/7",
    description: "Real-time threat detection for Windows — silently guards your PC around the clock.",
    color: { bg: "linear-gradient(135deg,#1a0533,#3b0764,#6b21a8)", accent: "#c084fc" },
    features: [
      "Built exclusively for Windows PCs",
      "Real-time threat detection and removal",
      "Protects against malware, ransomware, and spyware",
      "Automatic updates for latest threat definitions",
    ],
    tags: ["Windows", "Malware Protection", "Real-time"],
  },
  {
    id: 3,
    name: "WiFi",
    emoji: "📶",
    featured: false,
    tagline: "Powerful WiFi, Every Corner",
    description: "Extend and boost your network on Windows and Android — one simple plan, full coverage.",
    color: { bg: "linear-gradient(135deg,#ecfdf5,#f0fdf9,#d1fae5)", accent: "#059669" },
    features: [
      "Works on Windows and Android devices",
      "Extend range and eliminate dead zones",
      "One affordable plan — no tiers to choose from",
      "Fast, reliable hotspot and signal boost",
    ],
    tags: ["Windows", "Android", "One Plan"],
  },
];

export const heroData = {
  brand: "Bypass365",
  headline: "One Platform,\nEndless Possibilities",
  subheadline:
    "Discover our powerful suite of products designed to keep you secure, entertained, fit, and sharp.",
  cta: "Explore Products",
};
