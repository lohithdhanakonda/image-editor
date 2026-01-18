"use client";

type Props = {
  images: File[];
  onRemove: (index: number) => void;
};

export default function ImagePreviewGrid({ images, onRemove }: Props) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6">
      {images.map((file, index) => {
        const url = URL.createObjectURL(file);

        return (
          <div
            key={index}
            className="relative border rounded-lg overflow-hidden"
          >
            <img
              src={url}
              alt="preview"
              className="h-32 w-full object-cover"
            />

            <button
              onClick={() => onRemove(index)}
              className="absolute top-1 right-1 bg-black/60 text-white text-xs px-2 py-1 rounded"
            >
              ✕
            </button>
          </div>
        );
      })}
    </div>
  );
}
