"use client";

import { useState } from "react";
import FileUploader from "@/app/components/FileUploader";
import ToolLayout from "@/app/components/ToolLayout";

export default function ResizeImage() {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Resize settings (simple MVP)
  const TARGET_WIDTH = 800;

  function handleFiles(files: File[]) {
    const file = files[0];
    if (!file) return;

    const img = new Image();
    img.src = URL.createObjectURL(file);
    img.onload = () => setImage(img);
  }

  function resize() {
    if (!image) return;

    try {
      setLoading(true);

      const canvas = document.createElement("canvas");
      canvas.width = TARGET_WIDTH;
      canvas.height = (image.height * TARGET_WIDTH) / image.width;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);

      setResult(canvas.toDataURL("image/jpeg", 0.9));
    } finally {
      setLoading(false);
    }
  }

  return (
    <ToolLayout
      toolKey="resize-image"
      title="Resize Image"
      description="Resize images online by changing width and height dimensions. Fast, free, and privacy-friendly."
    >
      {/* Upload */}
      <FileUploader onFilesSelected={handleFiles} />

      {/* Action */}
      <button
        onClick={resize}
        disabled={!image || loading}
        className="
          mt-6
          w-full sm:w-auto
          rounded-lg
          bg-black
          px-6
          py-3
          text-white
          transition
          hover:bg-zinc-800
          disabled:opacity-50
        "
      >
        {loading ? "Resizing…" : "Resize Image"}
      </button>

      {/* Result */}
      {result && (
        <div className="mt-6">
          <a
            href={result}
            download="resized-image.jpg"
            className="text-blue-600 hover:underline"
          >
            Download Resized Image
          </a>

          <p className="mt-2 text-xs text-zinc-500">
            Image resized to width {TARGET_WIDTH}px while maintaining aspect ratio.
          </p>
        </div>
      )}
    </ToolLayout>
  );
}
