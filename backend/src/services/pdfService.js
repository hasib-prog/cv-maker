import puppeteer from "puppeteer";

const renderList = (items = []) => {
  return items.map((item) => `<li>${item}</li>`).join("");
};

const renderSections = (cv) => {
  return `
    <section>
      <h2>Profile</h2>
      <p>${cv.personalInfo?.summary || ""}</p>
    </section>
    <section>
      <h2>Skills</h2>
      <p>${(cv.skills || []).join(" • ")}</p>
    </section>
    <section>
      <h2>Education</h2>
      ${(cv.education || [])
        .map(
          (item) => `
            <div class="block">
              <h3>${item.degree || ""} - ${item.institution || ""}</h3>
              <p>${item.startDate || ""} - ${item.endDate || ""}</p>
              <p>${item.details || ""}</p>
            </div>
          `
        )
        .join("")}
    </section>
    <section>
      <h2>Projects</h2>
      ${(cv.projects || [])
        .map(
          (item) => `
            <div class="block">
              <h3>${item.title || ""}</h3>
              <p>${item.description || ""}</p>
              <ul>${renderList(item.bullets || [])}</ul>
            </div>
          `
        )
        .join("")}
    </section>
    <section>
      <h2>Experience</h2>
      ${(cv.experience || [])
        .map(
          (item) => `
            <div class="block">
              <h3>${item.role || ""} - ${item.company || ""}</h3>
              <p>${item.startDate || ""} - ${item.endDate || ""}</p>
              <ul>${renderList(item.bullets || [])}</ul>
            </div>
          `
        )
        .join("")}
    </section>
  `;
};

export const generateCVPdfBuffer = async (cv) => {
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });

  try {
    const page = await browser.newPage();
    const html = `
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; color: #111827; padding: 32px; }
            header { border-bottom: 2px solid #0f766e; margin-bottom: 24px; padding-bottom: 12px; }
            h1 { margin: 0; font-size: 28px; }
            h2 { color: #0f766e; font-size: 16px; margin-top: 20px; }
            h3 { margin-bottom: 4px; font-size: 15px; }
            p, li { font-size: 13px; line-height: 1.6; }
            ul { padding-left: 20px; }
            .contact { margin-top: 8px; font-size: 13px; color: #4b5563; }
            .block { margin-bottom: 14px; }
          </style>
        </head>
        <body>
          <header>
            <h1>${cv.personalInfo?.fullName || cv.title}</h1>
            <div class="contact">
              ${[
                cv.personalInfo?.email,
                cv.personalInfo?.phone,
                cv.personalInfo?.location,
                cv.personalInfo?.linkedin,
                cv.personalInfo?.portfolio
              ]
                .filter(Boolean)
                .join(" | ")}
            </div>
          </header>
          ${renderSections(cv)}
        </body>
      </html>
    `;

    await page.setContent(html, { waitUntil: "networkidle0" });
    return await page.pdf({ format: "A4", printBackground: true });
  } finally {
    await browser.close();
  }
};
