"use client";

import { MarkdownPreview } from "@/components/markdown-preview";
import Editor from "@monaco-editor/react";
import { useRef, useState } from "react";

interface Props {
  name: string;
  defaultValue?: string;
  height?: number;
}

export function MarkdownEditor({
  name,
  defaultValue = "",
  height = 300,
}: Props) {
  const [value, setValue] = useState(defaultValue);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleChange(v: string | undefined) {
    const next = v ?? "";
    setValue(next);
    if (inputRef.current) inputRef.current.value = next;
  }

  return (
    <div className="grid grid-cols-2 gap-2">
      <div>
        <input
          ref={inputRef}
          type="hidden"
          name={name}
          defaultValue={defaultValue}
        />
        <div className="overflow-hidden rounded-lg border border-input focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50">
          <Editor
            height={height}
            language="Markdown"
            value={value}
            onChange={handleChange}
            options={{
              minimap: { enabled: false },
              lineNumbers: "off",
              wordWrap: "on",
              scrollBeyondLastLine: false,
              renderLineHighlight: "none",
              overviewRulerLanes: 0,
              fontSize: 13,
              padding: { top: 8, bottom: 8 },
              folding: false,
            }}
          />
        </div>
      </div>
      <MarkdownPreview content={value} />
    </div>
  );
}
