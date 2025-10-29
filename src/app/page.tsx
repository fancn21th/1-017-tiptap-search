"use client";

import { useEffect, useState } from "react";
import Tiptap from "./Tiptap";
import { mdContent, extractions } from "./content";
import { mdMark } from "./utils/md-mark";

export default function Home() {
  const [content, setContent] = useState<string | null>(null);

  useEffect(() => {
    mdMark(mdContent, extractions).then((res) => setContent(res.toString()));
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="w-full max-w-3xl rounded-lg bg-white p-6 shadow-lg dark:bg-zinc-900">
        {content && (
          <Tiptap
            plainText={`
            ${mdContent}

            ${JSON.stringify(extractions, null, 2)}
          `}
            mdContent={content}
          />
        )}
      </div>
    </div>
  );
}
