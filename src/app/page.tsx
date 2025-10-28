"use client";

import Tiptap from "./Tiptap";
import { mdContent } from "./content";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="w-full max-w-3xl rounded-lg bg-white p-6 shadow-lg dark:bg-zinc-900">
        <Tiptap mdContent={mdContent} />
      </div>
    </div>
  );
}
