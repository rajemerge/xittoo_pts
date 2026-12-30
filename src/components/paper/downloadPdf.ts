import { toJpeg } from "html-to-image";
import { jsPDF } from "jspdf";

export async function downloadPdf(fileName: string, root: HTMLElement) {
  await document.fonts.ready;

  const pages = Array.from(root.querySelectorAll<HTMLElement>(".pg"));
  const pdf = new jsPDF({ unit: "mm", format: "a4", compress: true });

  for (const [i, page] of pages.entries()) {
    const options = {
      pixelRatio: 2.5,
      quality: 0.95,
      backgroundColor: "#ffffff",
      style: { margin: "0" },
    };

    await toJpeg(page, options); // warm-up: Safari can miss images on the first try
    const image = await toJpeg(page, options);

    // fit on one A4 sheet without stretching
    const ratio = page.offsetHeight / page.offsetWidth;
    const height = Math.min(297, 210 * ratio);
    const width = height / ratio;

    if (i > 0) pdf.addPage();
    pdf.addImage(image, "JPEG", (210 - width) / 2, 0, width, height);
  }

  pdf.save(fileName);
}
