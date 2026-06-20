"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import Editor from "@monaco-editor/react";

interface Props {
  value: any;
  onChange: (value: any) => void;
  className?: string;
}

export function JsonEditor({ value, onChange, className }: Props) {
  const [localValue, setLocalValue] = useState(() => JSON.stringify(value, null, 2));
  const [error, setError] = useState<string | null>(null);

  // Sync external changes (e.g. undo/redo) if our local parse is valid but different
  useEffect(() => {
    try {
      const parsedLocal = JSON.parse(localValue);
      if (JSON.stringify(parsedLocal) !== JSON.stringify(value)) {
        setLocalValue(JSON.stringify(value, null, 2));
        setError(null);
      }
    } catch {
      // User is typing invalid JSON, don't overwrite their progress
    }
  }, [value, localValue]);

  const handleChange = (text: string | undefined) => {
    const val = text || "";
    setLocalValue(val);
    try {
      const parsed = JSON.parse(val);
      setError(null);
      onChange(parsed);
    } catch (err: any) {
      setError(err.message || "Invalid JSON");
    }
  };

  return (
    <div className={cn("relative flex flex-col group overflow-hidden border border-neutral-200", className, error ? "border-red-400" : "")}>
      <Editor
        height="100%"
        defaultLanguage="json"
        value={localValue}
        onChange={handleChange}
        options={{
          minimap: { enabled: false },
          formatOnPaste: true,
          formatOnType: true,
          scrollBeyondLastLine: false,
          tabSize: 2,
          wordWrap: "on",
          fontSize: 12,
          lineNumbersMinChars: 3,
        }}
      />
      <div className="absolute top-2 right-6 z-10 flex items-center bg-black/5 p-1 rounded">
        {error ? (
          <div className="relative flex items-center">
            <AlertCircle className="w-4 h-4 text-red-500 cursor-help" />
            <div className="absolute right-full mr-2 top-0 hidden group-hover:block w-48 p-2 bg-neutral-900 text-white text-[9px] rounded shadow-lg z-20 whitespace-pre-wrap break-words pointer-events-none">
              {error}
            </div>
          </div>
        ) : (
          <CheckCircle2 className="w-4 h-4 text-green-600/80" />
        )}
      </div>
    </div>
  );
}
