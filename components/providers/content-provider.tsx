"use client";

import { useEffect } from "react";
import { useContentStore } from "@/lib/store";

/**
 * Rehydrates the persisted content store on the client *after* mount.
 * Server + first client render both use the static seed content, so there is
 * no hydration mismatch and SEO/Lighthouse see fully rendered content.
 * Any edits saved in the CMS (localStorage) are applied progressively.
 */
export function ContentProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    useContentStore.persist.rehydrate();
    useContentStore.getState().markHydrated();
  }, []);
  return <>{children}</>;
}
