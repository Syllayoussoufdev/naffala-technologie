"use client";

import { useState } from "react";
import { RefreshCw, CheckCircle2 } from "lucide-react";

export function AdminSyncButton() {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  async function handleSync() {
    setStatus("loading");
    try {
      await fetch("/api/admin-sync", { method: "POST" });
      setStatus("done");
      setTimeout(() => setStatus("idle"), 3500);
    } catch {
      setStatus("idle");
    }
  }

  return (
    <button
      type="button"
      onClick={handleSync}
      disabled={status === "loading"}
      className="inline-flex items-center gap-2 rounded-full border-2 border-brand-accent bg-white px-5 py-2.5 text-xs font-bold text-brand-primary-dark shadow-sm transition hover:bg-orange-50 disabled:opacity-60 sm:text-sm"
    >
      {status === "done" ? (
        <>
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>Site synchronisé !</span>
        </>
      ) : (
        <>
          <RefreshCw
            className={`h-4 w-4 text-brand-accent ${
              status === "loading" ? "animate-spin" : ""
            }`}
          />
          <span>
            {status === "loading"
              ? "Synchronisation..."
              : "Synchroniser le site avec WordPress"}
          </span>
        </>
      )}
    </button>
  );
}
