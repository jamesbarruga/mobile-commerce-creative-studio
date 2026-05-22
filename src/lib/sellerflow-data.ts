import {
  BadgeCheck,
  Camera,
  ChartNoAxesCombined,
  Clapperboard,
  Clock3,
  Eye,
  Flame,
  Image,
  Megaphone,
  Palette,
  Package,
  PenLine,
  Play,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Wand2,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type ProductCard = {
  name: string;
  category: string;
  sales: string;
  score: number;
  status: string;
  accent: string;
  imageClass: string;
};

export type CreationTemplate = {
  title: string;
  label: string;
  detail: string;
  icon: LucideIcon;
  accent: string;
  actionId: keyof typeof studioActions;
};

export type StudioAction = {
  title: string;
  kicker: string;
  outcome: string;
  steps: string[];
  primaryLabel: string;
  note: string;
  source: string;
};

export const studioActions = {
  generateCampaign: {
    title: "Generate useful campaign pack",
    kicker: "One product -> reviewed outputs",
    outcome:
      "Creates an Amazon-ready listing draft, a short-form video brief, caption variants, thumbnail direction, and a schedule card from product facts.",
    steps: [
      "Check product title, category, audience, variants, and approved claims.",
      "Draft Amazon title, description, five bullets, image checklist, and A+ outline.",
      "Create TikTok/Reels hook, 9:16 scene list, caption, hashtags, and cover idea.",
      "Flag claims that need proof before export or publishing.",
    ],
    primaryLabel: "Start campaign checklist",
    note: "Useful because it saves repetitive launch prep without auto-publishing risky content.",
    source: "Amazon listing fields, TikTok Creative Center, Canva planner",
  },
  createFromProduct: {
    title: "Create from product",
    kicker: "Product facts first",
    outcome:
      "Starts a product readiness pass before any AI draft, so the app does not invent specs, claims, or compliance details.",
    steps: [
      "Collect name, brand, category, source URL, SKU or ASIN, variants, and target markets.",
      "Mark facts as approved, missing, or needs proof.",
      "Attach photos and tag them as main, detail, lifestyle, packaging, or A+ reference.",
      "Unlock generation only after the minimum useful facts are present.",
    ],
    primaryLabel: "Open product checklist",
    note: "This stays in MVP. It is the guardrail that keeps AI useful instead of messy.",
    source: "Amazon product listing setup + Shopify Magic prompt guidance",
  },
  makeVideo: {
    title: "Make product video",
    kicker: "9:16 video brief",
    outcome:
      "Turns the selected product into a short-form video plan with hook, scenes, on-screen text, caption, and cover frame.",
    steps: [
      "Choose platform ratio, defaulting to vertical 9:16.",
      "Build a three-scene script: hook, product proof, CTA.",
      "Suggest commercial-safe audio/trend direction without claiming direct rights.",
      "Create thumbnail text and export notes for CapCut or a video provider later.",
    ],
    primaryLabel: "Generate video brief",
    note: "Video generation itself is later; the useful v1 action is a production-ready brief.",
    source: "TikTok Creative Center tools + Meta/short-form workflow patterns",
  },
  writeCaption: {
    title: "Write platform captions",
    kicker: "Caption pack",
    outcome:
      "Creates caption variations for TikTok, Instagram, Facebook, Shopify, and Amazon copy blocks using the same verified product facts.",
    steps: [
      "Pick platform and tone, then pull approved benefits and product keywords.",
      "Write hooks, caption variants, CTAs, and hashtag groups.",
      "Keep marketplace copy factual and social copy more conversational.",
      "Show editable cards before anything is copied or scheduled.",
    ],
    primaryLabel: "Generate caption set",
    note: "Captions are high-frequency seller work, so this belongs in the core app.",
    source: "Shopify Magic guidance + TikTok Keyword Insights",
  },
  createAd: {
    title: "Create ad creative",
    kicker: "Ad angle builder",
    outcome:
      "Builds a lightweight ad pack: angle, audience, headline, primary text, visual direction, CTA, and proof warnings.",
    steps: [
      "Pick the strongest customer problem and product proof.",
      "Draft three ad angles: practical, emotional, and offer-led.",
      "Generate thumbnail/image prompts and copy variants.",
      "Flag subjective claims like best, guaranteed, or unsupported performance promises.",
    ],
    primaryLabel: "Build ad angles",
    note: "Good for sellers, but it stays draft-first until ad account integrations exist.",
    source: "TikTok Creative Center + Amazon claim safety guardrails",
  },
  boostSales: {
    title: "Boost sales checklist",
    kicker: "Creative rescue, not fake analytics",
    outcome:
      "Runs a practical refresh checklist for a slow product: listing gaps, image gaps, stale captions, weak offer, and next creative test.",
    steps: [
      "Review product score, recent content status, and missing assets.",
      "Suggest one listing refresh, one video refresh, and one offer test.",
      "Prepare a new creative pack instead of showing deep charts.",
      "Send risky pricing, inventory, or platform actions to Settings for later integrations.",
    ],
    primaryLabel: "Run refresh checklist",
    note: "This is useful as a guided checklist; deep revenue analytics is not MVP.",
    source: "Canva planner analytics pattern + SellerStudio MVP boundary",
  },
  tiktokAd: {
    title: "TikTok ad generator",
    kicker: "Trend-aware draft",
    outcome:
      "Creates a TikTok ad draft with hook, scene list, voiceover, text overlays, caption, hashtag direction, and trend research reminders.",
    steps: [
      "Use product category and audience as inputs.",
      "Draft short scenes with a clear first-second hook.",
      "Suggest trend checks by region, industry, hashtag, song, and video pattern.",
      "Export a script card for review instead of auto-posting.",
    ],
    primaryLabel: "Draft TikTok ad",
    note: "Useful for creator-led sellers, but still review-first.",
    source: "TikTok Creative Center and Trends",
  },
  luxuryAd: {
    title: "Luxury ad pack",
    kicker: "Premium visual direction",
    outcome:
      "Creates a premium product story with hero image prompt, refined caption, ad headline, and marketplace-safe copy.",
    steps: [
      "Choose elevated tone and visual references.",
      "Rewrite benefits into premium but factual language.",
      "Generate hero image and thumbnail prompts.",
      "Keep unverifiable claims in needs-review.",
    ],
    primaryLabel: "Build luxury pack",
    note: "Useful as a style preset, not a whole separate feature.",
    source: "Shopify media generation + Amazon A+ visual content patterns",
  },
  productShowcase: {
    title: "Product showcase pack",
    kicker: "Marketplace-first",
    outcome:
      "Prepares the practical listing pack: title, bullets, description, image order, A+ outline, and export blocks.",
    steps: [
      "Compile verified product facts and target marketplace.",
      "Draft listing cards and gallery plan.",
      "Add A+ content outline when account eligibility is available.",
      "Export Markdown or copy blocks for Seller Central.",
    ],
    primaryLabel: "Create showcase pack",
    note: "This is the strongest MVP feature because sellers can use it immediately.",
    source: "Amazon listings and A+ Content",
  },
  captionSet: {
    title: "Caption set",
    kicker: "Batch content",
    outcome:
      "Creates a small batch of caption cards instead of a giant calendar: hooks, CTAs, hashtags, and platform rewrites.",
    steps: [
      "Select product, platform, and tone.",
      "Generate five caption variants and two hooks per platform.",
      "Add hashtags and posting-time suggestion.",
      "Move approved cards into Schedule.",
    ],
    primaryLabel: "Make caption batch",
    note: "Small batches are useful; huge 30-day auto calendars become clutter fast.",
    source: "Canva planner + Shopify text generation guidance",
  },
  exportCampaign: {
    title: "Export campaign",
    kicker: "Review before export",
    outcome:
      "Packages approved cards into copy blocks, Markdown, CSV-ready fields, and image/video production notes.",
    steps: [
      "Check every output card for missing facts or blocked claims.",
      "Bundle Amazon title, bullets, description, search terms, and A+ outline.",
      "Bundle social captions, video script, thumbnail prompt, and schedule note.",
      "Export only reviewed content; direct marketplace posting stays later.",
    ],
    primaryLabel: "Run export review",
    note: "Export-first keeps v1 useful without dangerous direct publishing.",
    source: "SellerStudio build plan + Amazon review flow",
  },
  newPost: {
    title: "Schedule content card",
    kicker: "Planner, not autopilot",
    outcome:
      "Creates a schedule card with platform preview, caption, asset checklist, and recommended time.",
    steps: [
      "Choose approved creative output.",
      "Preview platform crop, caption, hashtags, and thumbnail.",
      "Pick date and time; use AI suggestion as a hint.",
      "Keep direct publishing disabled until integrations are real.",
    ],
    primaryLabel: "Create schedule card",
    note: "Scheduling is useful as planning now; auto-posting belongs later.",
    source: "Canva Content Planner and YouTube/Meta scheduling patterns",
  },
  approveCampaign: {
    title: "Approve campaign card",
    kicker: "Simple review lane",
    outcome:
      "Moves a draft through review by collecting approval, comments, and final export readiness.",
    steps: [
      "Open the selected campaign card.",
      "Check comments, missing facts, and warning labels.",
      "Mark approved or send back to draft.",
      "Keep complex roles and client portals for later.",
    ],
    primaryLabel: "Review selected card",
    note: "Useful for agencies as a simple lane; full permissions would be bloat right now.",
    source: "Canva team workflow pattern + SellerStudio MVP boundary",
  },
} satisfies Record<string, StudioAction>;

export const todayTasks = [
  "Post the skincare product reel",
  "Approve three Amazon listing cards",
  "Create a weekend discount ad",
  "Reply to client comments",
];

export const sellerCategories = [
  "Beauty",
  "Fashion",
  "Tech",
  "Pets",
  "Food",
  "Home",
  "Construction",
  "Handmade",
];

export const workspaceModes = [
  {
    label: "Creator",
    detail: "Videos, captions, thumbnails",
    active: true,
  },
  {
    label: "Seller",
    detail: "Listings, sales, products",
    active: false,
  },
  {
    label: "Agency",
    detail: "Clients, teams, approvals",
    active: false,
  },
];

export const products: ProductCard[] = [
  {
    name: "GlowMist Serum",
    category: "Beauty",
    sales: "$18.4k",
    score: 92,
    status: "TikTok ready",
    accent: "from-pink-300 to-orange-200",
    imageClass:
      "bg-[radial-gradient(circle_at_50%_25%,#fff7ed_0_12%,#f9a8d4_13%_24%,transparent_25%),linear-gradient(145deg,#831843,#fb7185_62%,#fed7aa)]",
  },
  {
    name: "UrbanSip Bottle",
    category: "Home",
    sales: "$11.9k",
    score: 86,
    status: "Needs captions",
    accent: "from-cyan-300 to-blue-300",
    imageClass:
      "bg-[linear-gradient(90deg,transparent_38%,#dbeafe_39%_61%,transparent_62%),linear-gradient(145deg,#0f172a,#0891b2_68%,#cffafe)]",
  },
  {
    name: "FlexDesk Lamp",
    category: "Tech",
    sales: "$9.7k",
    score: 79,
    status: "Ad refresh",
    accent: "from-violet-300 to-fuchsia-300",
    imageClass:
      "bg-[radial-gradient(circle_at_58%_30%,#f5f3ff_0_9%,transparent_10%),linear-gradient(145deg,#312e81,#7c3aed_58%,#f0abfc)]",
  },
];

export const creationTemplates: CreationTemplate[] = [
  {
    title: "TikTok Ad",
    label: "Viral product video",
    detail: "Hook, caption, thumbnail, cut list",
    icon: Clapperboard,
    accent: "from-cyan-300 to-blue-400",
    actionId: "tiktokAd",
  },
  {
    title: "Luxury Ad",
    label: "Premium campaign",
    detail: "Hero image, copy set, story angle",
    icon: Sparkles,
    accent: "from-fuchsia-300 to-rose-400",
    actionId: "luxuryAd",
  },
  {
    title: "Product Showcase",
    label: "Marketplace pack",
    detail: "Listing copy, gallery plan, SEO",
    icon: ShoppingBag,
    accent: "from-emerald-300 to-teal-400",
    actionId: "productShowcase",
  },
  {
    title: "Caption Set",
    label: "30 day content batch",
    detail: "Captions, hashtags, repost variants",
    icon: PenLine,
    accent: "from-amber-200 to-orange-400",
    actionId: "captionSet",
  },
];

export const playgroundTools = [
  {
    title: "Swap background",
    detail: "Try clean, luxury, cozy, or viral product scenes.",
    icon: Palette,
  },
  {
    title: "Generate thumbnails",
    detail: "Create fast cover options for TikTok, Reels, and ads.",
    icon: Image,
  },
  {
    title: "Test captions",
    detail: "Compare hooks and platform captions before posting.",
    icon: PenLine,
  },
  {
    title: "Enhance product shot",
    detail: "Improve lighting, cleanup, crop, and platform ratios.",
    icon: Sparkles,
  },
];

export const generatedContent = [
  {
    title: "Close-up serum hook",
    platform: "TikTok",
    metric: "+38% predicted clicks",
    icon: Play,
  },
  {
    title: "Amazon title refresh",
    platform: "Amazon",
    metric: "SEO score 91",
    icon: BadgeCheck,
  },
  {
    title: "Blue background ad",
    platform: "Meta",
    metric: "Best visual pattern",
    icon: Image,
  },
];

export const insights = [
  {
    title: "Videos with close-up product shots perform better.",
    detail: "Use the first 2 seconds for texture, hand movement, or packaging.",
    icon: Eye,
    accent: "text-cyan-200",
  },
  {
    title: "Blue backgrounds are converting higher this week.",
    detail: "Apply it to beauty and home products before the next campaign run.",
    icon: TrendingUp,
    accent: "text-blue-200",
  },
  {
    title: "Your 8 PM posts are beating morning posts.",
    detail: "Schedule new TikTok and Instagram previews for tonight.",
    icon: Clock3,
    accent: "text-amber-200",
  },
];

export const scheduleCards = [
  { time: "10:00", title: "GlowMist TikTok reel", platform: "TikTok", color: "bg-pink-300" },
  { time: "14:00", title: "UrbanSip carousel", platform: "Instagram", color: "bg-cyan-300" },
  { time: "20:00", title: "FlexDesk product ad", platform: "Facebook", color: "bg-violet-300" },
];

export const automationCards = [
  {
    title: "New product launch",
    detail: "Generate listing copy, captions, ad creative, and first schedule card.",
    icon: Zap,
  },
  {
    title: "Sales drop rescue",
    detail: "Suggest new creative angles and prepare a discount campaign.",
    icon: Flame,
  },
  {
    title: "Morning trend report",
    detail: "Summarize competitor moves and create three content ideas.",
    icon: ChartNoAxesCombined,
  },
];

export const sourceVaultFiles = [
  {
    title: "Deep Product Blueprint",
    type: "DOCX",
    status: "Absorbed",
    path: "projects/SellStudio/source-files/SellerFlow_AI_Studio_Deep_Product_Blueprint.docx",
    take:
      "Button dictionary, Creation Launcher flow, state model, versioning rules, and no-bloat warnings.",
  },
  {
    title: "Blueprint Absorption Note",
    type: "MD",
    status: "Decision source",
    path: "projects/SellStudio/resources/2026-05-12-sellerflow-blueprint-absorption.md",
    take:
      "What we are actually taking from the deep blueprint and what stays delayed.",
  },
  {
    title: "Dashboard Concept",
    type: "DOCX",
    status: "Visual direction",
    path: "projects/SellStudio/source-files/Sellerflow Ai Studio Dashboard Concept.docx",
    take:
      "The beginner-friendly TikTok + Canva + AI + ecommerce product feeling.",
  },
  {
    title: "Feature Action Triage",
    type: "MD",
    status: "Guardrail",
    path: "projects/SellStudio/resources/2026-05-12-sellerflow-feature-action-triage.md",
    take:
      "Keeps every feature useful and pushes bloat into later or hidden states.",
  },
];

export const assetTypes = [
  { label: "Product photos", count: 128, icon: Camera },
  { label: "Video clips", count: 34, icon: Play },
  { label: "Ad banners", count: 67, icon: Megaphone },
  { label: "Listings", count: 21, icon: Package },
  { label: "AI outputs", count: 312, icon: Wand2 },
];
