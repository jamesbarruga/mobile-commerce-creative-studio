import type { Marketplace, MarketplaceRuleSet } from "./schemas";

export const amazonRuleRegistry: MarketplaceRuleSet[] = [
  {
    id: "amazon-title-2025-200-char",
    marketplace: "amazon_us",
    region: "US",
    categoryScope: "most categories",
    ruleType: "title_format",
    fieldAffected: "Amazon title",
    severity: "block",
    effectiveDate: "2025-01-21",
    sourceUrl:
      "https://sellercentral.amazon.com/seller-forums/discussions/t/533f9cf7-3b5e-4974-b523-02e4a1a42c5f",
    userMessage:
      "Keep most Amazon titles under 200 characters and avoid repeated words or disallowed symbols.",
  },
  {
    id: "amazon-main-image-white-background",
    marketplace: "amazon_us",
    region: "Global",
    categoryScope: "physical products",
    ruleType: "image_requirement",
    fieldAffected: "Main image",
    severity: "warn",
    effectiveDate: "2026-05-12",
    sourceUrl:
      "https://sellercentral.amazon.com/seller-forums/discussions/t/13af96ea-6b07-4bf9-8dbe-a13292c2e3b1",
    userMessage:
      "Main image should show the actual product on a white background without text, badges, borders, or unpurchased props.",
  },
  {
    id: "amazon-aplus-brand-registry",
    marketplace: "amazon_us",
    region: "Global",
    categoryScope: "A+ content",
    ruleType: "aplus_eligibility",
    fieldAffected: "A+ content outline",
    severity: "warn",
    effectiveDate: "2026-05-12",
    sourceUrl: "https://sell.amazon.com/tools/a-content",
    userMessage:
      "A+ outline can be prepared now, but publishing depends on account and Brand Registry eligibility.",
  },
  {
    id: "amazon-eu-gpsr-responsible-person",
    marketplace: "amazon_uk_eu",
    region: "EU",
    categoryScope: "EU product safety",
    ruleType: "gpsr_reminder",
    fieldAffected: "EU safety information",
    severity: "warn",
    effectiveDate: "2024-12-13",
    sourceUrl:
      "https://sellercentral.amazon.com/seller-forums/discussions/t/c8b9cb87-6d0f-433d-b71d-62c316bc8abf",
    userMessage:
      "EU packs should remind the seller to confirm Responsible Person, manufacturer contact, and safety/warning documents where required.",
  },
  {
    id: "sellerstudio-block-prohibited-claims",
    marketplace: "amazon_us",
    region: "Global",
    categoryScope: "all products",
    ruleType: "claim_safety",
    fieldAffected: "Listing copy",
    severity: "block",
    effectiveDate: "2026-05-12",
    sourceUrl: "local://sellerstudio/claim-safety-v1",
    userMessage:
      "Prohibited or unverified claims cannot be exported until rewritten or backed by approved evidence.",
  },
];

export function getMarketplaceRules(marketplace: Marketplace) {
  return amazonRuleRegistry.filter(
    (rule) =>
      rule.marketplace === marketplace ||
      (rule.region === "Global" && marketplace.startsWith("amazon")),
  );
}

export function marketplaceToneHint(marketplace: Marketplace) {
  if (marketplace === "amazon_uk_eu") {
    return "UK spelling, safety-reminder fields, and conservative claim language.";
  }

  if (marketplace === "amazon_au") {
    return "AU spelling, metric-friendly phrasing, and direct farm-operator language.";
  }

  return "US Amazon phrasing with practical farm-owner search language.";
}
