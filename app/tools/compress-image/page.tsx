import type { Metadata } from "next";
import CompressImage from "./CompressImage";

export const metadata: Metadata = {
  title: "Compress Image – Reduce Image Size Online",
  description:
    "Compress JPG, PNG, and WEBP images online. Reduce file size without losing quality. Free and fast.",
};

export default function Page() {
  return <CompressImage />;
}
