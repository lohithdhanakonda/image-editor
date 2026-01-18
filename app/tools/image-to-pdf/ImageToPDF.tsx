"use client";

import { useState } from "react";
import { jsPDF } from "jspdf";
import FileUploader from "@/app/components/FileUploader";
import ImagePreviewGrid from "@/app/components/ImagePreviewGrid";
import ToolLayout from "@/app/components/ToolLayout";

export default function ImageToPdf() {
  const [images, setImages] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);

  function addFiles(files: File[]) {
    setImages((prev) => [...prev, ...files]);
  }

  function removeImage(index: number) {
    setImages((prev) => prev.filter((_, i) => i !== index));
  }

  async function convertToPdf() {
    if (images.length === 0) return;

    try {
      setLoading(true);

      const pdf = new jsPDF();

      for (let i = 0; i < images.length; i++) {
        const file = images[i];
        const imgData = await readFileAsDataURL(file);

        const img = new Image();
        img.src = imgData;
        await new Promise((res) => (img.onload = res));

        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = (img.height * pageWidth) / img.width;

        if (i !== 0) pdf.addPage();
        pdf.addImage(img, "JPEG", 0, 0, pageWidth, pageHeight);
      }

      pdf.save("images-to-pdf.pdf");
    } finally {
      setLoading(false);
    }
  }

  function readFileAsDataURL(file: File): Promise<string> {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.readAsDataURL(file);
    });
  }

  return (
    <ToolLayout
      toolKey="image-to-pdf"
      title="Image to PDF Converter"
      description="Convert JPG, PNG, and WEBP images into a single PDF file online. Fast, free, and privacy-friendly."
    >
      {/* Upload */}
      <FileUploader onFilesSelected={addFiles} />

      {images.length > 0 && (
        <>
          {/* Preview */}
          <div className="mt-6">
            <ImagePreviewGrid images={images} onRemove={removeImage} />
          </div>

          {/* Action */}
          <button
            onClick={convertToPdf}
            disabled={loading}
            className="
              mt-6
              w-full sm:w-auto
              rounded-lg
              bg-black
              px-6
              py-3
              text-white
              text-sm sm:text-base
              transition
              hover:bg-zinc-800
              disabled:opacity-50
            "
          >
            {loading ? "Converting…" : "Convert to PDF"}
          </button>
        </>
      )}
    </ToolLayout>
  );
}
