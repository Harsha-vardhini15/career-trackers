"use client";

import React from "react";
import { StoreProvider } from "@/lib/store-context";

export function StoreProviderWrapper({ children }: { children: React.ReactNode }) {
  return <StoreProvider>{children}</StoreProvider>;
}
