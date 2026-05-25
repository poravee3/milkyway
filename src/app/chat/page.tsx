"use client";

import { Suspense } from "react";
import ChatContent from "./ChatContent";

export default function ChatPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-6xl mx-auto px-4 py-8 animate-pulse">
          <div className="h-[600px] bg-gray-200 rounded-xl" />
        </div>
      }
    >
      <ChatContent />
    </Suspense>
  );
}
