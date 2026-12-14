"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** Redirect `/about` to the structured Profile & Resume view */
export default function AboutRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/resume");
  }, [router]);

  return (
    <div className="flex min-h-[30vh] items-center justify-center font-mono text-[11px] uppercase tracking-[0.2em] text-stone-500">
      …
    </div>
  );
}
