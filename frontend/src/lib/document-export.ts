export interface ExportDocument {
  title: string;
  content: string;
  type: string;
}

function getFileName(title: string) {
  const safeTitle = title
    .trim()
    .replace(/[<>:"/\\|?*]/g, "")
    .split("")
    .filter((char) => char.charCodeAt(0) >= 32)
    .join("")
    .replace(/\s+/g, "_");

  return safeTitle || "AURA_Material";
}

function getPlainText(content: string) {
  const document = new DOMParser().parseFromString(
    content,
    "text/html"
  );

  document
    .querySelectorAll("script, style")
    .forEach((element) => element.remove());

  document
    .querySelectorAll("br")
    .forEach((element) => {
      element.replaceWith("\n");
    });

  document
    .querySelectorAll("p, div, h1, h2, h3, li")
    .forEach((element) => {
      element.append("\n");
    });

  return (document.body.textContent || "").trim();
}

export async function exportToDOCX(
  material: ExportDocument
) {
  const {
    Document,
    Packer,
    Paragraph,
    TextRun,
    HeadingLevel,
    AlignmentType,
  } = await import("docx");

  const { saveAs } = await import("file-saver");

  const plainText = getPlainText(material.content);

  const paragraphs = plainText
    .split(/\r?\n/)
    .map(
      (line) =>
        new Paragraph({
          children: [
            new TextRun({
              text: line,
              font: "Arial",
              size: 24,
            }),
          ],
          spacing: {
            after: 120,
          },
        })
    );

  const document = new Document({
    creator: "AURA",
    title: material.title,
    description: material.type,

    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 1440,
              right: 1440,
              bottom: 1440,
              left: 1440,
            },
          },
        },

        children: [
          new Paragraph({
            text: material.title,
            heading: HeadingLevel.TITLE,
            alignment: AlignmentType.CENTER,
            spacing: {
              after: 240,
            },
          }),

          new Paragraph({
            children: [
              new TextRun({
                text: material.type,
                italics: true,
                color: "64748B",
              }),
            ],
            alignment: AlignmentType.CENTER,
            spacing: {
              after: 400,
            },
          }),

          ...paragraphs,
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(document);

  saveAs(
    blob,
    `${getFileName(material.title)}.docx`
  );
}

export async function exportToPDF(
  material: ExportDocument
) {
  const { jsPDF } = await import("jspdf");

  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  const margin = 20;
  const contentWidth = pageWidth - margin * 2;

  let y = 25;

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(18);
  pdf.setTextColor(30, 41, 59);

  const titleLines = pdf.splitTextToSize(
    material.title,
    contentWidth
  );

  for (const line of titleLines) {
    if (y > pageHeight - margin) {
      pdf.addPage();
      y = margin;
    }

    pdf.text(line, pageWidth / 2, y, {
      align: "center",
    });

    y += 8;
  }

  y += 3;

  if (y > pageHeight - margin - 10) {
    pdf.addPage();
    y = margin;
  }

  pdf.setFont("helvetica", "italic");
  pdf.setFontSize(11);
  pdf.setTextColor(100, 116, 139);

  pdf.text(material.type, pageWidth / 2, y, {
    align: "center",
  });

  y += 10;

  pdf.setDrawColor(226, 232, 240);

  pdf.line(
    margin,
    y,
    pageWidth - margin,
    y
  );

  y += 10;

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(11);
  pdf.setTextColor(30, 41, 59);

  const plainText = getPlainText(material.content);

  const lines = plainText.split(/\r?\n/);

  for (const line of lines) {
    if (!line.trim()) {
      y += 4;
      continue;
    }

    const wrappedLines = pdf.splitTextToSize(
      line,
      contentWidth
    );

    for (const wrappedLine of wrappedLines) {
      if (y > pageHeight - margin) {
        pdf.addPage();
        y = margin;
      }

      pdf.text(wrappedLine, margin, y);

      y += 6;
    }

    y += 2;
  }

  const totalPages = pdf.getNumberOfPages();

  for (let page = 1; page <= totalPages; page++) {
    pdf.setPage(page);

    pdf.setFontSize(9);
    pdf.setTextColor(148, 163, 184);

    pdf.text(
      `Page ${page} of ${totalPages}`,
      pageWidth / 2,
      pageHeight - 10,
      { align: "center" }
    );
  }

  pdf.save(
    `${getFileName(material.title)}.pdf`
  );
}