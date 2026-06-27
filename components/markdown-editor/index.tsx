"use client";

import { MarkdownPreview } from "@/components/markdown-preview";
import Editor from "@monaco-editor/react";
import { useState } from "react";

interface Props {
  name: string;
  defaultValue?: string;
  height?: number | string;
}

export function MarkdownEditor({
  name,
  defaultValue = "",
  height = "100%",
}: Props) {
  const [value, setValue] = useState(defaultValue);

  function handleChange(v: string | undefined) {
    const next = v ?? "";
    setValue(next);
  }

  return (
    <div className="grid grid-cols-2 gap-2">
      <div>
        <input type="hidden" name={name} value={value} />
        <div className="h-full min-h-64 rounded-lg border border-input focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50">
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
