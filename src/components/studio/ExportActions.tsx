"use client";

import React, { useEffect, useState } from "react";
import { sendGAEvent } from "@next/third-parties/google";
import { track } from "@vercel/analytics";
import { Download, Loader2, Printer } from "lucide-react";
import { DICTIONARIES, Locale } from "@/lib/i18n";
import { PAPER_DIMENSIONS, PaperSize } from "@/lib/templates/types";

interface ExportActionsProps {
  locale: Locale;
  slug: string;
  paper: PaperSize;
  onExportStateChange: (exporting: boolean) => void;
}

export function ExportActions({
  locale,
  slug,
  paper,
  onExportStateChange,
}: ExportActionsProps) {
  const dict = DICTIONARIES[locale];
  const [isDownloading, setIsDownloading] = useState(false);

  const trackExport = (eventName: "download_pdf" | "print_sheet") => {
    try {
      track(eventName, { template: slug, paper, locale });
      if (typeof window !== "undefined" && process.env.NEXT_PUBLIC_GA_ID) {
        sendGAEvent("event", eventName, {
          template_slug: slug,
          paper_size: paper,
          locale,
        });
      }
    } catch {
      // Never block user export actions if analytics is blocked
    }
  };

  const syncPrintPageStyle = (targetPaper: PaperSize) => {
    const dim = PAPER_DIMENSIONS[targetPaper];
    let styleTag = document.getElementById("paperflow-print-page") as HTMLStyleElement | null;
    if (!styleTag) {
      styleTag = document.createElement("style");
      styleTag.id = "paperflow-print-page";
      document.head.appendChild(styleTag);
    }
    styleTag.textContent = `@page { size: ${dim.cssPage}; margin: 0; }`;
  };

  useEffect(() => {
    syncPrintPageStyle(paper);
  }, [paper]);

  const handlePrint = () => {
    trackExport("print_sheet");
    syncPrintPageStyle(paper);
    window.print();
  };

  const handleDownloadPdf = async () => {
    const sheetEl = document.getElementById("printable-sheet");
    if (!sheetEl || isDownloading) return;

    try {
      setIsDownloading(true);
      onExportStateChange(true);

      // Allow DOM to flush clean placeholder-hidden state
      await new Promise((resolve) => requestAnimationFrame(() => resolve(true)));
      await new Promise((resolve) => setTimeout(resolve, 60));

      const [{ domToPng }, { jsPDF }] = await Promise.all([
        import("modern-screenshot"),
        import("jspdf"),
      ]);

      const dim = PAPER_DIMENSIONS[paper];
      const dataUrl = await domToPng(sheetEl, {
        scale: 3,
        width: dim.widthPx,
        height: dim.heightPx,
        backgroundColor: "#ffffff",
      });

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: paper === "a4" ? "a4" : "letter",
        compress: true,
      });

      pdf.addImage(dataUrl, "PNG", 0, 0, dim.widthMm, dim.heightMm, undefined, "FAST");
      pdf.save(`paperflow-${slug}-${paper}.pdf`);
      trackExport("download_pdf");
    } catch (error) {
      console.error("PDF generation failed, falling back to print:", error);
      handlePrint();
    } finally {
      onExportStateChange(false);
      setIsDownloading(false);
    }
  };

  return (
    <div className="flex items-center gap-2.5">
      <button
        type="button"
        onClick={handlePrint}
        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-stone-300 bg-white text-xs sm:text-sm font-medium text-stone-800 hover:bg-stone-50 hover:border-stone-400 transition-colors cursor-pointer"
      >
        <Printer className="w-4 h-4" />
        <span>{dict.studio.printSheet}</span>
      </button>

      <button
        type="button"
        onClick={handleDownloadPdf}
        disabled={isDownloading}
        className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-stone-900 text-xs sm:text-sm font-medium text-white hover:bg-stone-800 disabled:opacity-60 transition-all shadow-xs cursor-pointer"
      >
        {isDownloading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Download className="w-4 h-4" />
        )}
        <span>
          {isDownloading ? dict.studio.downloadingPdf : dict.studio.downloadPdf}
        </span>
      </button>
    </div>
  );
}
