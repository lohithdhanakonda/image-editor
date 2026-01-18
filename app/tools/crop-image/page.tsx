import type { Metadata } from "next";
import CropImage from "./CropImage";

export const metadata: Metadata = {
  title: "Crop Image Online – Free Image Cropper Tool",
  description:
    "Crop images online easily. Free image cropper with preset aspect ratios like square, 4:3, and 16:9. No upload required.",
  keywords: [
    "crop image",
    "image cropper",
    "crop photo online",
    "square image crop",
    "passport photo crop",
  ],
  alternates: {
    canonical: "/tools/crop-image",
  },
  openGraph: {
    title: "Crop Image Online – Free Image Cropper",
    description:
      "Crop photos online with preset ratios. Fast, secure, and works directly in your browser.",
    type: "website",
  },
};

export default function CropImagePage() {
  return <CropImage />;
}
