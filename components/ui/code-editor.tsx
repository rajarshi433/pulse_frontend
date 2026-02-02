"use client";

import { useEffect, useRef } from "react";
import Prism from "prismjs";

import "prismjs/components/prism-javascript";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-json";
import "prismjs/components/prism-sql";
import "prismjs/components/prism-bash";

type Props = {
  value?: string;
  onChange?: (v: string) => void;
  language?: string;
  placeholder?: string;
  className?: string;
};

export function CodeEditor({
  value = "",
  onChange,
  language = "javascript",
  placeholder,
  className = "",
}: Props) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const codeRef = useRef<HTMLElement>(null);

  // Highlight on the client whenever value or language changes
  useEffect(() => {
    if (codeRef.current) {
      Prism.highlightElement(codeRef.current);
    }
  }, [value, language]);

  return (
    <div
      className={`relative rounded-xl border bg-muted/40 font-mono text-sm overflow-hidden ${className}`}
    >
      {/* highlighted code layer */}
      <pre className="pointer-events-none m-0 p-4 overflow-auto">
        <code ref={codeRef} className={`language-${language}`}>
          {value}
        </code>
      </pre>

      {/* textarea input layer */}
      <textarea
        ref={textareaRef}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange?.(e.target.value)}
        className="
          absolute inset-0
          w-full h-full
          resize-none
          bg-transparent
          text-transparent
          caret-black dark:caret-white
          p-4
          outline-none
        "
        spellCheck={false}
      />
    </div>
  );
}