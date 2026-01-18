import type { Metadata } from "next";
import ResizeImage from "./ResizeImage";

export const metadata: Metadata = {
  title: "Resize Image Online – Change Image Dimensions Free",
  description:
    "Resize images online by width and height. Change image dimensions instantly without quality loss. Supports JPG, PNG, and WEBP.",
  keywords: [
    "resize image",
    "image resizer",
    "change image size",
    "resize image online",
    "resize jpg png webp",
  ],
  alternates: {
    canonical: "/tools/resize-image",
  },
  openGraph: {
    title: "Resize Image Online – Free Image Resizer",
    description:
      "Resize images online by setting custom width and height. No signup, no uploads. Fast and free.",
    type: "website",
  },
};

export default function ResizeImagePage() {
  return <ResizeImage />;
}
