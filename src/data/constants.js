export const NAV_LINKS = [
  { name: "My Recipes", path: "/" },
  { name: "Scan Pantry", path: "/mypantry" },
  { name: "Meal Planner", path: "/mealplanner" },
];

export const FEATURES = [
  {
    icon: "📷",
    title: "AI Product Scanning",
    desc: "Capture or upload any product label for instant recognition with 99.2% accuracy.",
  },
  {
    icon: "⚡",
    title: "Instant Description",
    desc: "Get detailed info, ingredients, allergens, and nutritional breakdown in seconds.",
  },
  {
    icon: "🍳",
    title: "Smart Recommendations",
    desc: "Discover curated recipes that use exactly what's sitting in your pantry.",
  },
  {
    icon: "🚀",
    title: "Fast Processing",
    desc: "Results in milliseconds powered by our proprietary vision model.",
  },
];

export const PLANs = [
  {
    name: "Basic",
    price: "Free",
    features: [
      "Basic scanning",
      "5 scans/day",
      "Nutritional info",
      "Community recipes",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Pro",
    price: "$9.99",
    per: "/mo",
    features: [
      "Everything in Basic",
      "Unlimited scans",
      "Smart Recommendations",
      "Meal planning",
    ],
    cta: "Choose Plan",
    popular: true,
  },
  {
    name: "Premium",
    price: "$19.99",
    per: "/mo",
    features: [
      "Everything in Pro",
      "API access",
      "Priority support",
      "Custom integrations",
    ],
    cta: "Choose Plan",
    popular: false,
  },
];

export const MOCK_RESULT = {
  productName: "Artisan Sourdough Bread",
  brand: "Local Bakery Co.",
  keyFeatures: ["Organic flour", "Long fermentation", "Vegan"],
  aiDescription:
    "A crusty, tangy sourdough loaf with a chewy open crumb — perfect for hearty sandwiches or pairing with good olive oil and sea salt.",
  smartRecommendation:
    "Goes great with: Heirloom Tomato Soup or Avocado Spread.",
  nutrition: { cal: "240", fat: "1.5g", carbs: "48g", protein: "8g" },
};
