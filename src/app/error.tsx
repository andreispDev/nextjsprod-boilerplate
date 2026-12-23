"use client";

import { useEffect } from "react";

import { StatusMessage } from "@/components/status-message";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    // Forward to your browser error tracker here.
    console.error(error);
  }, [error]);

  return (
    <StatusMessage
      title="Something went wrong"
      description="This page couldn't be loaded. Try again in a moment."
    >
      <button
        type="button"
        onClick={() => retry()}
        className="cursor-pointer underline underline-offset-4"
      >
        Try again
      </button>
    </StatusMessage>
  );
}
