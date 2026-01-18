"use client";

import { useState } from "react";
import FileUploader from "@/app/components/FileUploader";
import ToolLayout from "@/app/components/ToolLayout";

type Format = "image/jpeg" | "image/png" | "image/webp";

export default function ImageConverter() {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [output, setOutput] = useState<string | null>(null);
  const [format, setFormat] = useState<Format>("image/png");
  const [loading, setLoading] = useState(false);

  function handleFiles(files: File[]) {
    const file = files[0];
    if (!file) return;

    const img = new Image();
    img.src = URL.createObjectURL(file);
    img.onload = () => setImage(img);
  }

  function convert() {
    if (!image) return;

    try {
      setLoading(true);

      const canvas = document.createElement("canvas");
      canvas.width = image.width;
      canvas.height = image.height;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // JPG does not support transparency
      if (format === "image/jpeg") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      ctx.drawImage(image, 0, 0);

      const result = canvas.toDataURL(format, 0.92);
      setOutput(result);
    } finally {
      setLoading(false);
    }
  }

  function getFileName() {
    if (format === "image/jpeg") return "converted-image.jpg";
    if (format === "image/webp") return "converted-image.webp";
    return "converted-image.png";
  }

  return (
    <ToolLayout
      toolKey="image-converter"
      title="Image Converter"
      description="Convert images between JPG, PNG, and WEBP formats online. Fast, free, and privacy-friendly."
    >
      {/* Upload */}
      <FileUploader onFilesSelected={handleFiles} />

      {/* Format Selector */}
      <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-3">
        <label className="text-sm font-medium">
          Convert to:
        </label>
        <select
          value={format}
          onChange={(e) => setFormat(e.target.value as Format)}
          className="
            w-full sm:w-auto
            rounded-md
            border
            px-3
            py-2
            text-sm
          "
        >
          <option value="image/png">PNG</option>
          <option value="image/jpeg">JPG</option>
          <option value="image/webp">WEBP</option>
        </select>
      </div>

      {/* Action */}
      <button
        onClick={convert}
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
        {loading ? "Converting…" : "Convert Image"}
      </button>

      {/* Result */}
      {output && (
        <div className="mt-6">
          <a
            href={output}
            download={getFileName()}
            className="text-blue-600 hover:underline"
          >
            Download Converted Image
          </a>
        </div>
      )}
    </ToolLayout>
  );
}
