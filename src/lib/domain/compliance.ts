import {
  type AccountCapability,
  type ComplianceIssue,
  type ComplianceReport,
  type GeneratedAsset,
  type ProductFactCard,
} from "./schemas";

const normalize = (value: string) => value.toLowerCase().replace(/\s+/g, " ");

function includesLoose(haystack: string, needle: string) {
  return normalize(haystack).includes(normalize(needle));
}

function makeIssue(
  seed: Omit<ComplianceIssue, "id">,
  index: number,
): ComplianceIssue {
  return {
    id: `${seed.assetId ?? "pack"}-${seed.state}-${index}`,
    ...seed,
  };
}

export function evaluateAsset(
  asset: GeneratedAsset,
  product: ProductFactCard,
  capabilities: AccountCapability[],
): GeneratedAsset {
  const issues: ComplianceIssue[] = [];
  const body = `${asset.title} ${asset.body}`;

  product.claims
    .filter((claim) => claim.status === "prohibited")
    .forEach((claim, index) => {
      if (includesLoose(body, claim.text)) {
        issues.push(
          makeIssue(
            {
              state: "block",
              assetId: asset.id,
              marketplace: asset.marketplace,
              affectedText: claim.text,
              issue: "This uses a prohibited claim.",
              whyItMatters:
                "SellerStudio blocks claims marked do-not-use before export.",
              recommendedFix:
                "Remove the claim or replace it with a factual, supported benefit.",
            },
            index,
          ),
        );
      }
    });

  product.claims
    .filter((claim) => claim.status === "needs_proof")
    .forEach((claim, index) => {
      if (includesLoose(body, claim.text)) {
        issues.push(
          makeIssue(
            {
              state: "block",
              assetId: asset.id,
              marketplace: asset.marketplace,
              affectedText: claim.text,
              issue: "This claim needs proof before export.",
              whyItMatters:
                "Exact capacities, certifications, safety language, and performance claims need approved evidence.",
              recommendedFix:
                "Omit the exact claim or attach approved proof in the claim evidence screen.",
            },
            index + 20,
          ),
        );
      }
    });

  if (asset.assetType === "amazon_title" && asset.body.length > 200) {
    issues.push(
      makeIssue(
        {
          state: "block",
          assetId: asset.id,
          marketplace: asset.marketplace,
          affectedText: asset.body.slice(0, 80),
          issue: "Amazon title is over the v1 200-character limit.",
          whyItMatters:
            "The rule registry treats current Amazon title limits as export gates.",
          recommendedFix:
            "Shorten the title before exporting this marketplace pack.",
        },
        50,
      ),
    );
  }

  if (
    asset.assetType === "aplus_outline" &&
    capabilities.some(
      (capability) =>
        capability.key === "aplus_eligibility" &&
        capability.status !== "confirmed",
    )
  ) {
    issues.push(
      makeIssue(
        {
          state: "warn",
          assetId: asset.id,
          marketplace: asset.marketplace,
          affectedText: "A+ outline",
          issue: "A+ eligibility is not confirmed.",
          whyItMatters:
            "The outline can be prepared, but publishing depends on account eligibility.",
          recommendedFix:
            "Confirm Brand Registry or A+ access before sending this to implementation.",
        },
        60,
      ),
    );
  }

  if (
    asset.marketplace === "amazon_uk_eu" &&
    asset.assetType === "gpsr_safety_reminder"
  ) {
    const missingEuReadiness = capabilities.some(
      (capability) =>
        capability.marketplace === "amazon_uk_eu" &&
        [
          "eu_responsible_person",
          "manufacturer_contact",
          "safety_warning_documents",
        ].includes(capability.key) &&
        capability.status !== "confirmed",
    );

    if (missingEuReadiness) {
      issues.push(
        makeIssue(
          {
            state: "warn",
            assetId: asset.id,
            marketplace: asset.marketplace,
            affectedText: "EU safety reminder",
            issue: "EU readiness fields are not fully confirmed.",
            whyItMatters:
              "This is a preflight reminder only, not legal advice.",
            recommendedFix:
              "Confirm Responsible Person, manufacturer contact, and warning/safety documents before launch.",
          },
          70,
        ),
      );
    }
  }

  const complianceState = issues.some((issue) => issue.state === "block")
    ? "block"
    : issues.some((issue) => issue.state === "warn")
      ? "warn"
      : "pass";

  return {
    ...asset,
    complianceState,
    complianceIssues: issues,
  };
}

export function evaluateAssets(
  assets: GeneratedAsset[],
  product: ProductFactCard,
  capabilities: AccountCapability[],
) {
  return assets.map((asset) => evaluateAsset(asset, product, capabilities));
}

export function buildComplianceReport(assets: GeneratedAsset[]): ComplianceReport {
  const issues = assets.flatMap((asset) => asset.complianceIssues);
  const blockedAssetIds = assets
    .filter((asset) => asset.complianceState === "block")
    .map((asset) => asset.id);

  return {
    overallResult: blockedAssetIds.length
      ? "block"
      : issues.some((issue) => issue.state === "warn")
        ? "warn"
        : "pass",
    issues,
    requiresUserApproval: issues.some((issue) => issue.state === "warn"),
    blockedAssetIds,
  };
}
