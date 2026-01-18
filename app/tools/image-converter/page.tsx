import type { Metadata } from "next";
import ImageConverter from "./ImageConverter";

export const metadata: Metadata = {
  title: "Image Converter – JPG to PNG, PNG to JPG, WEBP Online",
  description:
    "Convert images between JPG, PNG, and WEBP formats online. Fast, free, and works directly in your browser without uploading files.",
  keywords: [
    "image converter",
    "jpg to png",
    "png to jpg",
    "webp converter",
    "convert image online",
  ],
  alternates: {
    canonical: "/tools/image-converter",
  },
  openGraph: {
    title: "Image Converter – Free Online Image Converter",
    description:
      "Convert JPG, PNG, and WEBP images instantly. No signup, no uploads, 100% browser-based.",
    type: "website",
  },
};

export default function ImageConverterPage() {
  return <ImageConverter />;
}
