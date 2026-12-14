import React from "react";
import { useApp } from "@/context/AppContext";

export default function Toast() {
  const { toast } = useApp();
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-[90] flex justify-center px-4 md:bottom-8">
      {toast && (
        <div key={toast.id} className="glass rounded-full px-6 py-3 text-sm font-medium text-foreground shadow-md" data-testid="copy-toast">
          {toast.message}
        </div>
      )}
    </div>
  );
}
