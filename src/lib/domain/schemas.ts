import { z } from "zod";

export const ComplianceStateSchema = z.enum(["pass", "warn", "block"]);
export type ComplianceState = z.infer<typeof ComplianceStateSchema>;

export const MarketplaceSchema = z.enum([
  "amazon_us",
  "amazon_uk_eu",
  "amazon_au",
]);
export type Marketplace = z.infer<typeof MarketplaceSchema>;

export const marketplaceLabels: Record<Marketplace, string> = {
  amazon_us: "Amazon US",
  amazon_uk_eu: "Amazon UK/EU",
  amazon_au: "Amazon Australia",
};

export const ClaimStatusSchema = z.enum([
  "approved",
  "needs_proof",
  "prohibited",
]);
export type ClaimStatus = z.infer<typeof ClaimStatusSchema>;

export const ReadinessStatusSchema = z.enum([
  "confirmed",
  "unknown",
  "missing",
  "not_required",
]);
export type ReadinessStatus = z.infer<typeof ReadinessStatusSchema>;

export const BrandVoiceSchema = z.object({
  tone: z.string(),
  audience: z.string(),
  language: z.string(),
  wordsToUse: z.array(z.string()),
  wordsToAvoid: z.array(z.string()),
  sample: z.string(),
});
export type BrandVoice = z.infer<typeof BrandVoiceSchema>;

export const ClaimEvidenceSchema = z.object({
  id: z.string(),
  claimId: z.string(),
  claimText: z.string(),
  sourceType: z.enum(["listing", "document", "photo", "user_note", "manual"]),
  source: z.string(),
  status: ReadinessStatusSchema,
  notes: z.string(),
});
export type ClaimEvidence = z.infer<typeof ClaimEvidenceSchema>;

export const ProductClaimSchema = z.object({
  id: z.string(),
  text: z.string(),
  status: ClaimStatusSchema,
  evidenceIds: z.array(z.string()),
  marketplaceRelevance: z.array(MarketplaceSchema),
});
export type ProductClaim = z.infer<typeof ProductClaimSchema>;

export const ProductFactCardSchema = z.object({
  productId: z.string(),
  productName: z.string(),
  brandName: z.string(),
  category: z.string(),
  sourceMarketplace: MarketplaceSchema,
  targetMarketplaces: z.array(MarketplaceSchema),
  asin: z.string().optional(),
  price: z.object({
    amount: z.number(),
    currency: z.string(),
  }),
  targetCustomer: z.string(),
  features: z.array(z.string()),
  benefits: z.array(z.string()),
  useCases: z.array(z.string()),
  materials: z.string(),
  variants: z.array(z.string()),
  includedItems: z.array(z.string()),
  brandVoice: BrandVoiceSchema,
  claims: z.array(ProductClaimSchema),
  evidence: z.array(ClaimEvidenceSchema),
  unknownFacts: z.array(z.string()),
  sourceMedia: z.array(
    z.object({
      id: z.string(),
      label: z.string(),
      type: z.enum(["main", "lifestyle", "detail", "video", "reference"]),
      status: ReadinessStatusSchema,
      notes: z.string(),
    }),
  ),
  confidenceNotes: z.array(z.string()),
});
export type ProductFactCard = z.infer<typeof ProductFactCardSchema>;

export const CapabilityKeySchema = z.enum([
  "professional_seller",
  "target_marketplace_access",
  "brand_registry",
  "aplus_eligibility",
  "eu_responsible_person",
  "manufacturer_contact",
  "safety_warning_documents",
]);
export type CapabilityKey = z.infer<typeof CapabilityKeySchema>;

export const AccountCapabilitySchema = z.object({
  id: z.string(),
  workspaceId: z.string(),
  marketplace: MarketplaceSchema,
  key: CapabilityKeySchema,
  label: z.string(),
  status: ReadinessStatusSchema,
  notes: z.string(),
  blocksPublishing: z.boolean(),
});
export type AccountCapability = z.infer<typeof AccountCapabilitySchema>;

export const MarketplaceRuleSetSchema = z.object({
  id: z.string(),
  marketplace: MarketplaceSchema,
  region: z.string(),
  categoryScope: z.string(),
  ruleType: z.enum([
    "title_format",
    "image_requirement",
    "aplus_eligibility",
    "gpsr_reminder",
    "claim_safety",
    "export_gate",
  ]),
  fieldAffected: z.string(),
  severity: ComplianceStateSchema,
  effectiveDate: z.string(),
  sourceUrl: z.string(),
  userMessage: z.string(),
});
export type MarketplaceRuleSet = z.infer<typeof MarketplaceRuleSetSchema>;

export const GeneratedAssetTypeSchema = z.enum([
  "amazon_title",
  "amazon_bullets",
  "product_description",
  "backend_terms",
  "image_checklist",
  "gallery_plan",
  "aplus_outline",
  "gpsr_safety_reminder",
]);
export type GeneratedAssetType = z.infer<typeof GeneratedAssetTypeSchema>;

export const ComplianceIssueSchema = z.object({
  id: z.string(),
  state: ComplianceStateSchema,
  assetId: z.string().optional(),
  marketplace: MarketplaceSchema.optional(),
  affectedText: z.string(),
  issue: z.string(),
  whyItMatters: z.string(),
  recommendedFix: z.string(),
});
export type ComplianceIssue = z.infer<typeof ComplianceIssueSchema>;

export const GeneratedAssetSchema = z.object({
  id: z.string(),
  contentPackId: z.string(),
  assetType: GeneratedAssetTypeSchema,
  marketplace: MarketplaceSchema,
  title: z.string(),
  body: z.string(),
  promptRecipeId: z.string(),
  status: z.enum(["draft", "needs_review", "approved", "exported"]),
  complianceState: ComplianceStateSchema,
  complianceIssues: z.array(ComplianceIssueSchema),
  userEditable: z.boolean(),
});
export type GeneratedAsset = z.infer<typeof GeneratedAssetSchema>;

export const ComplianceReportSchema = z.object({
  overallResult: ComplianceStateSchema,
  issues: z.array(ComplianceIssueSchema),
  requiresUserApproval: z.boolean(),
  blockedAssetIds: z.array(z.string()),
});
export type ComplianceReport = z.infer<typeof ComplianceReportSchema>;

export const ExportBundleSchema = z.object({
  id: z.string(),
  productId: z.string(),
  contentPackId: z.string(),
  safeAssets: z.array(GeneratedAssetSchema),
  blockedAssets: z.array(GeneratedAssetSchema),
  markdown: z.string(),
  csv: z.string(),
  copyText: z.string(),
  report: ComplianceReportSchema,
});
export type ExportBundle = z.infer<typeof ExportBundleSchema>;

export const AgentTaskSchema = z.object({
  id: z.string(),
  title: z.string(),
  status: z.enum(["ready", "running", "blocked", "done"]),
  detail: z.string(),
  outputTarget: z.string(),
});
export type AgentTask = z.infer<typeof AgentTaskSchema>;
