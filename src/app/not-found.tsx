import type { Metadata } from "next";
import Link from "next/link";

import { StatusMessage } from "@/components/status-message";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <StatusMessage
      title="Page not found"
      description="This page doesn't exist or has moved."
    >
      <Link href="/" className="underline underline-offset-4">
        Go to the home page
      </Link>
    </StatusMessage>
  );
}
