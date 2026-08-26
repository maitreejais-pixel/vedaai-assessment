"use client";

import { useEffect, useState } from "react";
import type { PageImage } from "@/lib/types";

export default function PdfPages({
  file,
  onPages,
}: {
  file: File;
  onPages: (pages: PageImage[]) => void;
}) {
  const [status, setStatus] = useState("Reading PDF…");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

        const buffer = await file.arrayBuffer();
        const pdf = await pdfjs.getDocument({ data: buffer }).promise;
        const pages: PageImage[] = [];

        for (let i = 1; i <= pdf.numPages; i++) {
          if (cancelled) return;
          setStatus(`Rendering page ${i} of ${pdf.numPages}…`);
          const page = await pdf.getPage(i);
          const viewport = page.getViewport({ scale: 1.5 });
          const canvas = document.createElement("canvas");
          canvas.width = Math.ceil(viewport.width);
          canvas.height = Math.ceil(viewport.height);
          const ctx = canvas.getContext("2d");
          if (!ctx) throw new Error("Canvas failure");

          await page.render({ canvas, canvasContext: ctx, viewport }).promise;
          pages.push({
            page: i,
            dataUrl: canvas.toDataURL("image/jpeg", 0.8),
            width: canvas.width,
            height: canvas.height,
          });
        }
        if (!cancelled) onPages(pages);
      } catch (e) {
        setStatus(e instanceof Error ? e.message : "Could not read PDF");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [file, onPages]);

  return (
    <div
      style={{ position: "absolute", width: 1, height: 1, overflow: "hidden" }}
      aria-live="polite"
    >
      {status}
    </div>
  );
}
