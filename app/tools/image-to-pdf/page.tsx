import type { Metadata } from "next";
import ImageToPdf from "./ImageToPDF";

export const metadata: Metadata = {
  title: "Image to PDF Converter – Free Online Tool",
  description:
    "Convert JPG, PNG, and WEBP images to PDF online for free. Fast, secure, and works directly in your browser without uploading files.",
  keywords: [
    "image to pdf",
    "jpg to pdf",
    "png to pdf",
    "convert image to pdf online",
    "free image to pdf converter",
  ],
  alternates: {
    canonical: "/tools/image-to-pdf",
  },
  openGraph: {
    title: "Image to PDF Converter – Free Online Tool",
    description:
      "Convert images to a single PDF file instantly. No signup, no uploads, 100% browser-based.",
    type: "website",
  },
};

export default function ImageToPdfPage() {
  return (
    <div className="px-3 sm:px-6">
      <ImageToPdf />
    </div>
  );
}
