export type ProductId = "paperbloom" | "bloomconnect";
export type Screenshot = { src: string; caption: string; category: string; beforeSrc?: string };
export type Tutorial = { title: string; id: string };
export type Trial =
  | { kind: "online"; url: string; username?: string; password?: string; days?: number }
  | { kind: "installer"; url: string; days?: number }
  | { kind: "enquiry"; days?: number };

export type Product = {
  id: ProductId;
  name: string;
  desktopName: string;
  subtitle: string;
  description: string;
  version: string;
  releaseDate?: string;
  fileSize?: string;
  downloadUrl: string;
  verifiedDownload: boolean;
  checksum?: string;
  releaseNotes: string[];
  releaseNotesUrl?: string;
  screenshots: Screenshot[];
  tutorials: Tutorial[];
  trial?: Trial;
  systemRequirements: string[];
  features: string[];
  accent: "purple" | "green";
};

export const youtubeUrl = (id: string) => "https://youtu.be/" + id;

export function installerUrl(product: Product): string {
  if (!product.verifiedDownload) return "";
  try {
    const url = new URL(product.downloadUrl);
    return url.protocol === "https:" && url.pathname.toLowerCase().endsWith(".exe") ? url.href : "";
  } catch {
    return "";
  }
}

export const products: Product[] = [
  {
    id: "paperbloom", name: "PaperBloom", desktopName: "PaperBloom",
    subtitle: "Design, documents & print studio",
    description: "Create school labels, professional documents and learning materials from one Windows workspace.",
    version: "1.0.20", verifiedDownload: true, releaseDate: "17 December 2026", fileSize: "296.1 MB", checksum: "8c8a2422fc9a1d9fdc96c271565bcdd439e15c48ac69f76bdeb33fe09b9fdc40",
    downloadUrl: "https://github.com/kavishka2002/Strcle---Copy/releases/download/v1.0.20/LittlePaper-Setup-1.0.20.exe",
    releaseNotes: [
      "Adds a subject card designer, ready-to-print subject sets, and nine blank and fillable sticker designs.",
      "Adds live previews, Undo, photo placement controls, and PDF exports for single stickers and A4 sheets.",
      "Adds editable English letters and forms and keeps entered details when switching between Sinhala and English.",
    ],
    releaseNotesUrl: "https://github.com/kavishka2002/Strcle---Copy/releases/tag/v1.0.20", accent: "purple",
    screenshots: [
      { src: "/images/paperbloom/stickers-01.webp", caption: "School Name Sticker Studio", category: "Stickers" },
      { src: "/images/paperbloom/stickers-02.webp", caption: "Subject label templates", category: "Stickers" },
      { src: "/images/paperbloom/stickers-03.webp", caption: "Custom school name labels", category: "Stickers" },
      { src: "/images/paperbloom/templates-04.webp", caption: "Illustrated school cover designs", category: "Book covers" },
      { src: "/images/paperbloom/templates-05.webp", caption: "School book cover templates", category: "Book covers" },
      { src: "/images/paperbloom/print-studio.webp", caption: "Print-ready sticker sheet in Custom Print Studio", category: "Printing" },
    ],
    tutorials: [{ title: "PaperBloom software walkthrough", id: "Zna-nLNNZY8" }],
    trial: { kind: "online", url: "https://strcle-copy.vercel.app/", username: "T123", password: "1234" },
    systemRequirements: ["Windows 10 or Windows 11", "64-bit processor", "4 GB RAM recommended", "At least 1 GB available storage", "Printer recommended for print features"],
    features: [
      "School Name Sticker Studio", "100+ Sticker Templates", "Custom Label Designer", "School Book Cover Designer",
      "Professional CV Builder", "Affidavits and Document Library", "Transfer Papers", "Kids Learning and Worksheet Maker",
      "Sinhala and English Worksheets", "Sinhala, Tamil and English Letters and Numbers", "1,000+ Colouring Pictures",
      "Educational Images by Grade and Lesson", "Grade 6–9 Educational Papers", "O/L Past Papers", "PDF Merge, Split and Compress",
      "PDF Page Management", "Photo Printing", "Custom Print Studio", "Save and Reuse Designs", "Offline Features",
    ],
  },
  {
    id: "bloomconnect", name: "PaperBloom WhatsApp to Print", desktopName: "BloomConnect",
    subtitle: "WhatsApp printing & order management",
    description: "Print customer files directly from WhatsApp and manage jobs, settings and billing from one workspace.",
    version: "0.4.28", verifiedDownload: true, releaseDate: "3 December 2026", fileSize: "132.3 MB", checksum: "9b1211ba7379af812841caa7c57d62feb7e70959b6ac4a795b82f8efb4d21346",
    downloadUrl: "https://github.com/kavishka2002/Paeper_Bloom_printer/releases/download/v0.4.28/BloomConnect-Setup-0.4.28.exe",
    releaseNotes: [], releaseNotesUrl: "https://github.com/kavishka2002/Paeper_Bloom_printer/compare/v0.4.27...v0.4.28", accent: "green",
    screenshots: [{ src: "/images/bloomconnect/print-studio.webp", caption: "Photo previews, print settings and job management", category: "Printing" }],
    tutorials: [{ title: "BloomConnect walkthrough · Part 1", id: "g67QRG8k3XQ" }, { title: "BloomConnect walkthrough · Part 2", id: "O2Ty3hPC8ps" }],
    trial: { kind: "enquiry" },
    systemRequirements: ["Windows 10 or Windows 11", "64-bit processor", "4 GB RAM recommended", "Stable internet connection for WhatsApp Web", "Printer recommended for print features"],
    features: [
      "WhatsApp Web Connection", "Customer Document Inbox", "PDF and Photo Preview", "Automatic Page Counting", "Colour and Black & White Printing",
      "Photo Printing", "Booklet Printing", "Custom Print Settings", "Printer Selection", "Automatic Price Calculation", "Print Queue Management",
      "Job Numbers", "Customer Order Management", "Bill Generation", "Order Ready Notifications", "Photo Enhancement and Resizing",
      "Passport Photo Layouts", "Photo and Word to PDF", "PDF Merge and Split",
    ],
  },
];

export function getProduct(id: string) {
  return products.find((product) => product.id === id);
}

export function productName(id: ProductId) {
  return getProduct(id)?.desktopName ?? id;
}

