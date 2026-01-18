"use client";

import { useState } from "react";
import imageCompression from "browser-image-compression";
import FileUploader from "@/app/components/FileUploader";
import ToolLayout from "@/app/components/ToolLayout";

export default function CompressImage() {
  const [output, setOutput] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  async function compress(files: File[]) {
    const image = files[0];
    if (!image) return;

    try {
      setLoading(true);

      const compressed = await imageCompression(image, {
        maxSizeMB: 0.5,
        useWebWorker: true,
      });

      setOutput(compressed);
    } finally {
      setLoading(false);
    }
  }

  return (
    <ToolLayout
      toolKey="compress-image"
      title="Compress Image"
      description="Reduce image file size online without losing quality. Supports JPG, PNG, and WEBP formats."
    >
      {/* Upload */}
      <FileUploader onFilesSelected={compress} />

      {/* Action / Download */}
      {output && (
        <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:items-center">
          <a
            href={URL.createObjectURL(output)}
            download="compressed-image.jpg"
            className="
              w-full sm:w-auto
              rounded-lg
              bg-black
              px-6
              py-3
              text-center
              text-white
              transition
              hover:bg-zinc-800
              disabled:opacity-50
            "
          >
            Download Compressed Image
          </a>

          <span className="text-xs text-zinc-500">
            Tip: Smaller images load faster on websites
          </span>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <p className="mt-4 text-sm text-zinc-500">
          Compressing image…
        </p>
      )}
    </ToolLayout>
  );
}
