export type Tool = {
    key: string;
    name: string;
    slug: string;
    shortDescription: string;
    category: "image";
    popular?: boolean;
    faq?: {
      question: string;
      answer: string;
    }[];
  };
  
  export const tools: Tool[] = [
    {
      key: "image-to-pdf",
      name: "Image to PDF",
      slug: "/tools/image-to-pdf",
      shortDescription:
        "Convert JPG, PNG, and WEBP images into a single PDF file online.",
      popular: true,
      category: "image",
      faq: [
        {
          question: "How do I convert images to PDF?",
          answer:
            "Upload your images, click convert, and download the PDF instantly. No signup required.",
        },
        {
          question: "Is Image to PDF conversion free?",
          answer:
            "Yes, this Image to PDF tool is completely free and works directly in your browser.",
        },
        {
          question: "Are my images uploaded to a server?",
          answer:
            "No. All image processing happens locally in your browser for full privacy.",
        },
        {
          question: "Which image formats are supported?",
          answer:
            "JPG, PNG, and WEBP image formats are supported.",
        },
        {
          question: "Can I convert multiple images into one PDF?",
          answer:
            "Yes, you can upload multiple images and merge them into a single PDF.",
        },
      ],
    },
  
    {
      key: "compress-image",
      name: "Compress Image",
      slug: "/tools/compress-image",
      shortDescription:
        "Reduce image file size without losing quality using our free image compressor.",
      popular: true,
      category: "image",
      faq: [
        {
          question: "How does image compression work?",
          answer:
            "The tool reduces file size by optimizing image data while preserving visual quality.",
        },
        {
          question: "Can I compress images without quality loss?",
          answer:
            "Yes, the compressor balances file size and quality automatically.",
        },
        {
          question: "Is image compression done online?",
          answer:
            "No. Images are processed locally in your browser for privacy.",
        },
        {
          question: "Which image formats can be compressed?",
          answer:
            "JPG, PNG, and WEBP images are supported.",
        },
        {
          question: "Is there a file size limit?",
          answer:
            "For best performance, images under 10MB are recommended.",
        },
      ],
    },
  
    {
      key: "resize-image",
      name: "Resize Image",
      slug: "/tools/resize-image",
      shortDescription:
        "Resize images online by changing width and height dimensions easily.",
      category: "image",
      faq: [
        {
          question: "How do I resize an image?",
          answer:
            "Upload your image, set the desired dimensions, and download the resized image.",
        },
        {
          question: "Can I resize images without losing quality?",
          answer:
            "Yes, resizing is done using high-quality scaling techniques.",
        },
        {
          question: "What image formats are supported for resizing?",
          answer:
            "JPG, PNG, and WEBP formats are supported.",
        },
        {
          question: "Can I resize images for social media?",
          answer:
            "Yes, you can resize images to fit social media or website requirements.",
        },
        {
          question: "Is resizing done online?",
          answer:
            "No, all resizing is performed locally in your browser.",
        },
      ],
    },
  
    {
      key: "image-converter",
      name: "Image Converter",
      slug: "/tools/image-converter",
      shortDescription:
        "Convert images between JPG, PNG, and WEBP formats instantly online.",
      popular: true,
      category: "image",
      faq: [
        {
          question: "Which image formats can I convert?",
          answer:
            "You can convert between JPG, PNG, and WEBP image formats.",
        },
        {
          question: "Is image conversion free?",
          answer:
            "Yes, this image converter is completely free to use.",
        },
        {
          question: "Does the tool upload my images?",
          answer:
            "No, all image conversion happens directly in your browser.",
        },
        {
          question: "Will image quality be preserved?",
          answer:
            "Yes, the converter maintains high image quality during conversion.",
        },
        {
          question: "Can I convert large images?",
          answer:
            "Large images are supported, but very large files may take longer to process.",
        },
      ],
    },
  
    {
      key: "crop-image",
      name: "Crop Image",
      slug: "/tools/crop-image",
      shortDescription:
        "Crop images online with preset aspect ratios like square, 4:3, and 16:9.",
      category: "image",
      faq: [
        {
          question: "How do I crop an image?",
          answer:
            "Upload an image, select the crop area, and download the cropped image.",
        },
        {
          question: "Can I crop images to a square?",
          answer:
            "Yes, you can crop images using preset aspect ratios including square.",
        },
        {
          question: "Is image cropping free?",
          answer:
            "Yes, the image cropper is completely free to use.",
        },
        {
          question: "Does cropping reduce image quality?",
          answer:
            "No, cropping only removes unwanted areas without affecting quality.",
        },
        {
          question: "Are cropped images uploaded to a server?",
          answer:
            "No, all cropping is done locally in your browser.",
        },
      ],
    },
  ];
  