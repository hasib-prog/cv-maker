import CV from "../models/CV.js";
import { catchAsync } from "../utils/catchAsync.js";
import { generateCVPdfBuffer } from "../services/pdfService.js";

export const exportCVPdf = catchAsync(async (req, res) => {
  const cv = await CV.findOne({ _id: req.params.id, user: req.user._id });

  if (!cv) {
    res.status(404);
    throw new Error("CV not found.");
  }

  const pdfBuffer = await generateCVPdfBuffer(cv);

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename="${cv.title.replace(/\s+/g, "-").toLowerCase() || "career-cv"}.pdf"`
  );

  res.send(pdfBuffer);
});
