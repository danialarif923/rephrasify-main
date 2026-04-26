import { jsPDF } from "jspdf";
import "jspdf-autotable";
import html2canvas from "html2canvas";

export const generatePDF = async (results) => {
  const doc = new jsPDF("p", "pt", "a4");
  const pageWidth = doc.internal.pageSize.getWidth();

  // Title
  doc.setFontSize(22);
  doc.setTextColor(40, 55, 71);
  const titleText = "Plagiarism Detection Report";
  doc.text(titleText, (pageWidth - doc.getTextWidth(titleText)) / 2, 50);

  // Divider
  doc.setDrawColor(150);
  doc.setLineWidth(0.5);
  doc.line(40, 60, pageWidth - 40, 60);

  // Summary scores
  doc.setFontSize(14);
  doc.setTextColor(60, 60, 60);
  const plagiarismText = `Plagiarism Score: ${results[0].percentage}%`;
  const uniqueText = `Unique Content: ${100 - results[0].percentage}%`;
  doc.text(plagiarismText, (pageWidth - doc.getTextWidth(plagiarismText)) / 2, 100);
  doc.text(uniqueText, (pageWidth - doc.getTextWidth(uniqueText)) / 2, 120);

  // Details Table
  doc.autoTable({
    startY: 150,
    head: [["#", "Sentence", "Match %", "Status", "Source"]],
    body: results[0].sentence.map((s, i) => [
      i + 1,
      s.sentence.length > 120 ? s.sentence.substring(0, 120) + "..." : s.sentence,
      `${s.matchPercentage}%`,
      s.isPlagiarized ? "Plagiarized" : "Unique",
      s.sourceUrl ? s.sourceUrl.substring(0, 40) + "..." : "-",
    ]),
    theme: "grid",
    headStyles: { fillColor: [22, 160, 133], fontSize: 9, halign: "center" },
    styles: {
      fontSize: 8,
      cellPadding: 5,
      valign: "middle",
      overflow: "linebreak",
    },
    columnStyles: {
      0: { cellWidth: 25, halign: "center" },
      1: { cellWidth: 230 },
      2: { cellWidth: 50, halign: "center" },
      3: { cellWidth: 60, halign: "center" },
      4: { cellWidth: 120 },
    },
    margin: { left: 40, right: 40 },
    // Color-code rows based on plagiarism status
    didParseCell: (data) => {
      if (data.section === "body") {
        const rowData = results[0].sentence[data.row.index];
        if (rowData && rowData.isPlagiarized) {
          data.cell.styles.fillColor = [254, 226, 226]; // light red
          if (data.column.index === 3) {
            data.cell.styles.textColor = [220, 38, 38]; // red text for status
            data.cell.styles.fontStyle = "bold";
          }
        } else {
          if (data.column.index === 3) {
            data.cell.styles.textColor = [22, 163, 74]; // green text for status
            data.cell.styles.fontStyle = "bold";
          }
        }
      }
    },
  });

  // Capture Pie Chart only (no phantom bar chart)
  const pieChartElement = document.querySelector("#pieChart");
  if (pieChartElement) {
    try {
      const pieCanvas = await html2canvas(pieChartElement, { backgroundColor: "#ffffff" });
      const pieImgData = pieCanvas.toDataURL("image/png");

      const chartYPos = doc.lastAutoTable.finalY + 30;
      const chartSize = 200;
      const pieXPos = (pageWidth - chartSize) / 2;

      // Check if we need a new page
      if (chartYPos + chartSize + 40 > doc.internal.pageSize.getHeight()) {
        doc.addPage();
        doc.addImage(pieImgData, "PNG", pieXPos, 40, chartSize, chartSize);
        doc.setFontSize(11);
        doc.setTextColor(80, 80, 80);
        doc.text("Plagiarism Distribution", (pageWidth - doc.getTextWidth("Plagiarism Distribution")) / 2, chartSize + 60);
      } else {
        doc.addImage(pieImgData, "PNG", pieXPos, chartYPos, chartSize, chartSize);
        doc.setFontSize(11);
        doc.setTextColor(80, 80, 80);
        doc.text("Plagiarism Distribution", (pageWidth - doc.getTextWidth("Plagiarism Distribution")) / 2, chartYPos + chartSize + 20);
      }
    } catch (error) {
      console.error("Error capturing pie chart for PDF:", error);
    }
  }

  // Footer
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text(
      `Generated on ${new Date().toLocaleDateString()} | Page ${i} of ${pageCount}`,
      pageWidth / 2,
      doc.internal.pageSize.getHeight() - 20,
      { align: "center" }
    );
  }

  doc.save("plagiarism_report.pdf");
};
