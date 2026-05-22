"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  agentTasks,
  goatzyCapabilities,
  goatzyGeneratedAssets,
  goatzyProduct,
} from "@/lib/demo-data";
import { evaluateAssets } from "@/lib/domain/compliance";
import { buildExportBundle } from "@/lib/domain/exports";
import type {
  AccountCapability,
  AgentTask,
  ClaimStatus,
  ExportBundle,
  GeneratedAsset,
  ProductFactCard,
  ReadinessStatus,
} from "@/lib/domain/schemas";

type SellerStudioState = {
  product: ProductFactCard;
  capabilities: AccountCapability[];
  assets: GeneratedAsset[];
  exportBundle: ExportBundle;
  tasks: AgentTask[];
  updateAsset: (assetId: string, body: string) => void;
  updateCapability: (
    capabilityId: string,
    status: ReadinessStatus,
  ) => void;
  updateClaimStatus: (claimId: string, status: ClaimStatus) => void;
  resetDemo: () => void;
};

const DemoStoreContext = createContext<SellerStudioState | null>(null);
const storageKey = "sellerstudio-demo-v1";

type StoredState = {
  product: ProductFactCard;
  capabilities: AccountCapability[];
  assets: GeneratedAsset[];
};

const defaultState: StoredState = {
  product: goatzyProduct,
  capabilities: goatzyCapabilities,
  assets: goatzyGeneratedAssets,
};

export function DemoStoreProvider({ children }: { children: ReactNode }) {
  const [store, setStore] = useState<StoredState>(defaultState);
  const storageReady = useRef(false);
  const { product, capabilities, assets: rawAssets } = store;

  useEffect(() => {
    const saved = window.localStorage.getItem(storageKey);
    if (!saved) {
      storageReady.current = true;
      return;
    }

    try {
      const parsed = JSON.parse(saved) as StoredState;
      window.requestAnimationFrame(() => {
        setStore(parsed);
        storageReady.current = true;
      });
    } catch {
      window.localStorage.removeItem(storageKey);
      storageReady.current = true;
    }
  }, []);

  useEffect(() => {
    if (!storageReady.current) {
      return;
    }

    window.localStorage.setItem(storageKey, JSON.stringify(store));
  }, [store]);

  const assets = useMemo(
    () => evaluateAssets(rawAssets, product, capabilities),
    [rawAssets, product, capabilities],
  );

  const exportBundle = useMemo(
    () => buildExportBundle(product, assets),
    [assets, product],
  );

  const value: SellerStudioState = {
    product,
    capabilities,
    assets,
    exportBundle,
    tasks: agentTasks,
    updateAsset: (assetId, body) => {
      setStore((current) => ({
        ...current,
        assets: current.assets.map((asset) =>
          asset.id === assetId
            ? {
                ...asset,
                body,
                status: "needs_review",
              }
            : asset,
        ),
      }));
    },
    updateCapability: (capabilityId, status) => {
      setStore((current) => ({
        ...current,
        capabilities: current.capabilities.map((capability) =>
          capability.id === capabilityId ? { ...capability, status } : capability,
        ),
      }));
    },
    updateClaimStatus: (claimId, status) => {
      setStore((current) => ({
        ...current,
        product: {
          ...current.product,
          claims: current.product.claims.map((claim) =>
            claim.id === claimId ? { ...claim, status } : claim,
          ),
        },
      }));
    },
    resetDemo: () => {
      setStore(defaultState);
      window.localStorage.removeItem(storageKey);
    },
  };

  return (
    <DemoStoreContext.Provider value={value}>
      {children}
    </DemoStoreContext.Provider>
  );
}

export function useSellerStudio() {
  const context = useContext(DemoStoreContext);
  if (!context) {
    throw new Error("useSellerStudio must be used inside DemoStoreProvider");
  }

  return context;
}
