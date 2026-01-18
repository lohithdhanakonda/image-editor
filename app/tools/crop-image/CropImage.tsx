"use client";

import { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import FileUploader from "@/app/components/FileUploader";
import ToolLayout from "@/app/components/ToolLayout";

type Area = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export default function CropImage() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [aspect, setAspect] = useState<number | undefined>(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function onFilesSelected(files: File[]) {
    const file = files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => setImageSrc(reader.result as string);
    reader.readAsDataURL(file);
  }

  const onCropComplete = useCallback(
    (_: Area, croppedPixels: Area) => {
      setCroppedAreaPixels(croppedPixels);
    },
    []
  );

  async function cropImage() {
    if (!imageSrc || !croppedAreaPixels) return;

    try {
      setLoading(true);

      const image = new Image();
      image.src = imageSrc;
      await new Promise((res) => (image.onload = res));

      const canvas = document.createElement("canvas");
      canvas.width = croppedAreaPixels.width;
      canvas.height = croppedAreaPixels.height;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.drawImage(
        image,
        croppedAreaPixels.x,
        croppedAreaPixels.y,
        croppedAreaPixels.width,
        croppedAreaPixels.height,
        0,
        0,
        croppedAreaPixels.width,
        croppedAreaPixels.height
      );

      setResult(canvas.toDataURL("image/jpeg", 0.95));
    } finally {
      setLoading(false);
    }
  }

  return (
    <ToolLayout
      toolKey="crop-image"
      title="Crop Image"
      description="Crop images online with preset aspect ratios like square, 4:3, and 16:9. Fast, free, and privacy-friendly."
    >
      {/* Upload */}
      <FileUploader onFilesSelected={onFilesSelected} />

      {imageSrc && (
        <>
          {/* Aspect Ratio Controls */}
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              { label: "1:1", value: 1 },
              { label: "4:3", value: 4 / 3 },
              { label: "16:9", value: 16 / 9 },
              { label: "Free", value: undefined },
            ].map((r) => (
              <button
                key={r.label}
                onClick={() => setAspect(r.value)}
                className="
                  rounded-md
                  border
                  px-3
                  py-1.5
                  text-sm
                  transition
                  hover:bg-zinc-100
                  dark:hover:bg-zinc-900
                "
              >
                {r.label}
              </button>
            ))}
          </div>

          {/* Cropper */}
          <div className="relative mt-4 h-[280px] sm:h-[400px] w-full rounded-lg bg-black">
            <Cropper
              image={imageSrc}
              crop={crop}
              zoom={zoom}
              aspect={aspect}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={onCropComplete}
            />
          </div>

          {/* Zoom */}
          <div className="mt-4">
            <label className="mb-1 block text-sm font-medium">
              Zoom
            </label>
            <input
              type="range"
              min={1}
              max={3}
              step={0.1}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="w-full"
            />
          </div>

          {/* Action */}
          <button
            onClick={cropImage}
            disabled={loading}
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
            {loading ? "Cropping…" : "Crop Image"}
          </button>
        </>
      )}

      {/* Result */}
      {result && (
        <div className="mt-6">
          <a
            href={result}
            download="cropped-image.jpg"
            className="text-blue-600 hover:underline"
          >
            Download Cropped Image
          </a>
        </div>
      )}
    </ToolLayout>
  );
}
