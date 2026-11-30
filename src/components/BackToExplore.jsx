"use client";

import { useRouter } from "next/navigation";

/** Returns to the directory, preferring history so filter/sort query state is kept. */
export default function BackToExplore() {
  const router = useRouter();

  return (
    <button
      type="button"
      className="back-link"
      onClick={() => {
        if (typeof window !== "undefined" && window.history.length > 1) {
          router.back();
          return;
        }
        router.push("/");
      }}
    >
      ← Explore venues
    </button>
  );
}
