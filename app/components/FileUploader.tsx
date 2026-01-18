"use client";

import { useRef } from "react";

type Props = {
  onFilesSelected: (files: File[]) => void;
};

export default function FileUploader({ onFilesSelected }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFiles(files: FileList | null) {
    if (!files) return;
    onFilesSelected(Array.from(files));
  }

  return (
    <div
      className="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer hover:border-blue-500 transition"
      onClick={() => inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(e) => handleFiles(e.target.files)}
      />

      <p className="text-lg font-medium">Click to upload images</p>
      <p className="text-sm text-gray-500 mt-1">
        JPG, PNG, WEBP supported
      </p>
    </div>
  );
}
