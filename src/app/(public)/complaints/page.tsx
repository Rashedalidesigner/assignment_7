
import { Suspense } from "react";
import ComplaintsPageClient from "./ComplaintsPageClient";

export default function ComplaintsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-100 items-center justify-center">
          Loading...
        </div>
      }
    >
      <ComplaintsPageClient />
    </Suspense>
  );
}
