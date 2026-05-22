import {
  marketplaceLabels,
  type ExportBundle,
  type GeneratedAsset,
  type ProductFactCard,
} from "./schemas";
import { buildComplianceReport } from "./compliance";

function escapeCsv(value: string) {
  return `"${value.replace(/"/g, '""')}"`;
}

export function toMarkdown(product: ProductFactCard, assets: GeneratedAsset[]) {
  const grouped = assets.reduce<Record<string, GeneratedAsset[]>>((acc, asset) => {
    const label = marketplaceLabels[asset.marketplace];
    acc[label] = acc[label] ?? [];
    acc[label].push(asset);
    return acc;
  }, {});

  const sections = Object.entries(grouped)
    .map(([marketplace, marketplaceAssets]) => {
      const body = marketplaceAssets
        .map((asset) => `### ${asset.title}\n\n${asset.body}`)
        .join("\n\n");
      return `## ${marketplace}\n\n${body}`;
    })
    .join("\n\n");

  return `# SellerStudio Export Pack\n\nProduct: ${product.productName}\nBrand: ${product.brandName}\nSource: ${marketplaceLabels[product.sourceMarketplace]}\n\n${sections}`;
}

export function toCsv(assets: GeneratedAsset[]) {
  const rows = [
    ["marketplace", "asset_type", "title", "body", "compliance_state"],
    ...assets.map((asset) => [
      marketplaceLabels[asset.marketplace],
      asset.assetType,
      asset.title,
      asset.body,
      asset.complianceState,
    ]),
  ];

  return rows.map((row) => row.map(escapeCsv).join(",")).join("\n");
}

export function toCopyText(product: ProductFactCard, assets: GeneratedAsset[]) {
  return assets
    .map(
      (asset) =>
        `[${marketplaceLabels[asset.marketplace]}] ${asset.title}\n${asset.body}`,
    )
    .join("\n\n---\n\n")
    .concat(`\n\nExported from SellerStudio for ${product.productName}.`);
}

export function buildExportBundle(
  product: ProductFactCard,
  assets: GeneratedAsset[],
): ExportBundle {
  const safeAssets = assets.filter((asset) => asset.complianceState !== "block");
  const blockedAssets = assets.filter(
    (asset) => asset.complianceState === "block",
  );
  const report = buildComplianceReport(assets);

  return {
    id: "export-goatzy-amazon-global-v1",
    productId: product.productId,
    contentPackId: "pack-goatzy-amazon-global",
    safeAssets,
    blockedAssets,
    markdown: toMarkdown(product, safeAssets),
    csv: toCsv(safeAssets),
    copyText: toCopyText(product, safeAssets),
    report,
  };
}

export function downloadText(filename: string, content: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}
