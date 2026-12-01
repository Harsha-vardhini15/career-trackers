"use client";

import React from "react";
import { AppShell } from "@/components/layout/shell";
import { PatternCluesExplorer } from "@/components/pattern-clues/PatternCluesExplorer";

export default function PatternCluesPage() {
  return (
    <AppShell>
      <PatternCluesExplorer />
    </AppShell>
  );
}
