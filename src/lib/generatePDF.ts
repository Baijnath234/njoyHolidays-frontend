import jsPDF from "jspdf";
import type { ItineraryDay, Trip as PackageTrip } from "@/data/trips";
import type { Trip as LegacyTrip } from "@/types";
import logoAsset from "../../public/asset/images/NjoyHolidays_logo.png";

export type PdfInputTrip = PackageTrip | LegacyTrip;

const formatInr = (amount: number) =>
  `INR ${Math.round(Number(amount) || 0).toLocaleString("en-IN")}`;

const loadLogoDataUrl = async (): Promise<string | null> => {
  if (typeof window === "undefined") return null;
  const src =
    typeof logoAsset === "string"
      ? logoAsset
      : (logoAsset as { src?: string })?.src;
  if (!src) return null;

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth || 498;
        canvas.height = img.naturalHeight || 124;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.drawImage(img, 0, 0);
        resolve(canvas.toDataURL("image/png"));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
};

const isPackageTrip = (trip: PdfInputTrip): trip is PackageTrip =>
  "itinerary" in trip || "highlights" in trip;

export const generateTripPDF = async (trip: PdfInputTrip) => {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  const footerLimit = pageHeight - 18;

  const logoDataUrl = await loadLogoDataUrl();

  // Normalize data from either PackageTrip or LegacyTrip
  const isRich = isPackageTrip(trip);
  const title = trip.title || `${trip.locationLabel || "Custom"} Tour Package`;
  const destination = isRich
    ? trip.locationLabel || trip.location
    : trip.destination || trip.locationLabel;
  const duration = isRich
    ? trip.duration || `${trip.nights ?? 0} Nights / ${trip.days ?? 1} Days`
    : `${trip.nights ?? 0} Nights / ${trip.days ?? 1} Days`;
  const price = isRich
    ? Number(trip.price) || 0
    : trip.rooms?.reduce((s, r) => s + (Number(r.rate) || 0), 0) || 0;
  const originalPrice = isRich ? Number(trip.originalPrice) || 0 : 0;
  const unit = isRich ? trip.unit || "person" : "package";
  const region = isRich ? trip.region || "Custom" : "Custom";
  const category = isRich ? trip.category || "Holiday" : "Tailored";
  const hotelTier = isRich
    ? `${trip.hotelStars || 4}-Star Hotels`
    : trip.hotelType || "Curated Stays";
  const meals = isRich
    ? trip.mealsIncluded || "Daily Breakfast"
    : trip.mealPlan || "As per plan";
  const shortDescription = isRich ? trip.shortDescription || "" : "";
  const highlights = isRich ? trip.highlights || [] : [];
  const inclusions = isRich ? trip.inclusions || [] : [];
  const exclusions = isRich ? trip.exclusions || [] : [];
  const itinerary: ItineraryDay[] = isRich
    ? trip.itinerary || []
    : (trip.rooms || []).map((room, idx) => ({
        day: idx + 1,
        title: `Day ${idx + 1} Stay & Transfers`,
        description: `Accommodation in ${room.roomType || "Deluxe Room"} for ${
          room.pax || 2
        } pax.`,
        hotelName: trip.hotelType || "Hotel",
        roomType: room.roomType,
        mealPlan: room.meal || trip.mealPlan,
        transport: trip.transport,
      }));

  const quoteNumber = `QT-${new Date()
    .toISOString()
    .slice(0, 10)
    .replace(/-/g, "")}-${Math.floor(100 + Math.random() * 900)}`;
  const generatedDate = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  let y = 0;

  // --- Branded Top Banner (Page 1) ---
  doc.setFillColor(9, 15, 29); // #090f1d
  doc.rect(0, 0, pageWidth, 34, "F");
  doc.setFillColor(2, 132, 199); // #0284c7 accent strip
  doc.rect(0, 34, pageWidth, 2, "F");

  if (logoDataUrl) {
    doc.addImage(logoDataUrl, "PNG", margin, 6, 44, 11);
  } else {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.setTextColor(255, 255, 255);
    doc.text("NJOY HOLIDAYZ", margin, 15);
  }

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184);
  doc.text(
    "Curated Tours  •  Flights  •  Hotels  •  Visa Assistance",
    margin,
    25,
  );

  // Right Quote Metadata
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(56, 189, 248);
  doc.text("TOUR ITINERARY & QUOTATION", pageWidth - margin, 13, {
    align: "right",
  });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(226, 232, 240);
  doc.text(`Ref: ${quoteNumber}  |  Date: ${generatedDate}`, pageWidth - margin, 20, {
    align: "right",
  });
  doc.text(
    "+91 9334222448  |  holidayznjoy@gmail.com",
    pageWidth - margin,
    26,
    { align: "right" },
  );

  y = 44;

  const drawContinuationHeader = () => {
    doc.setFillColor(248, 250, 252);
    doc.rect(0, 0, pageWidth, 14, "F");
    doc.setDrawColor(226, 232, 240);
    doc.line(0, 14, pageWidth, 14);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(15, 23, 42);
    doc.text(`NJOY HOLIDAYZ — ${title}`, margin, 9);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(100, 116, 139);
    doc.text(quoteNumber, pageWidth - margin, 9, { align: "right" });
    y = 22;
  };

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > footerLimit) {
      doc.addPage();
      drawContinuationHeader();
    }
  };

  // --- Package Title & Overview ---
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(2, 132, 199);
  doc.text(
    `${region.toUpperCase()}  •  ${category.toUpperCase()}`,
    margin,
    y,
  );
  y += 6;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.setTextColor(15, 23, 42);
  const titleLines = doc.splitTextToSize(title, contentWidth);
  doc.text(titleLines, margin, y);
  y += titleLines.length * 7 + 1;

  if (shortDescription) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(71, 85, 105);
    const descLines = doc.splitTextToSize(shortDescription, contentWidth);
    doc.text(descLines, margin, y);
    y += descLines.length * 4.6 + 4;
  } else {
    y += 2;
  }

  // --- 4-Column Quick Spec Summary Card ---
  const summaryHeight = 22;
  ensureSpace(summaryHeight + 6);
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, contentWidth, summaryHeight, 3, 3, "FD");

  const colW = contentWidth / 4;
  const specCols = [
    { label: "DESTINATION", val: destination || "Custom" },
    { label: "DURATION", val: duration },
    { label: "STAY & MEALS", val: `${hotelTier} • ${meals}` },
    {
      label: "PACKAGE RATE",
      val: price > 0 ? `${formatInr(price)} / ${unit}` : "On Request",
      highlight: true,
    },
  ];

  specCols.forEach((col, i) => {
    const x = margin + colW * i + 4;
    if (i > 0) {
      doc.setDrawColor(226, 232, 240);
      doc.line(margin + colW * i, y + 4, margin + colW * i, y + summaryHeight - 4);
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7);
    doc.setTextColor(100, 116, 139);
    doc.text(col.label, x, y + 7);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    if (col.highlight) {
      doc.setTextColor(2, 132, 199);
    } else {
      doc.setTextColor(15, 23, 42);
    }
    const valLines = doc.splitTextToSize(col.val, colW - 7);
    doc.text(valLines.slice(0, 2), x, y + 13);
  });

  y += summaryHeight + 8;

  // --- Section Heading Helper ---
  const drawSectionHeading = (heading: string) => {
    ensureSpace(12);
    doc.setFillColor(2, 132, 199);
    doc.rect(margin, y - 3.5, 2.2, 5.5, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11.5);
    doc.setTextColor(15, 23, 42);
    doc.text(heading, margin + 5, y + 0.5);
    y += 7;
  };

  // --- Tour Highlights ---
  if (highlights.length > 0) {
    drawSectionHeading("Tour Highlights");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(51, 65, 85);

    highlights.forEach((item) => {
      const lines = doc.splitTextToSize(item, contentWidth - 8);
      ensureSpace(lines.length * 4.5 + 2);
      doc.setFillColor(2, 132, 199);
      doc.circle(margin + 2, y - 1.2, 1, "F");
      doc.text(lines, margin + 6, y);
      y += lines.length * 4.5 + 1.8;
    });
    y += 4;
  }

  // --- Day-by-Day Itinerary ---
  if (itinerary.length > 0) {
    drawSectionHeading(`Day-by-Day Itinerary (${itinerary.length} Days)`);

    itinerary.forEach((day, idx) => {
      const dayTitle = day.title || `Day ${day.day || idx + 1}`;
      const desc = day.description || "Curated sightseeing and leisure activities.";
      const descLines = doc.splitTextToSize(desc, contentWidth - 10);

      const metaParts = [
        day.hotelName ? `Stay: ${day.hotelName}` : "",
        day.roomType ? `Room: ${day.roomType}` : "",
        day.mealPlan ? `Meals: ${day.mealPlan}` : "",
        day.transport ? `Transport: ${day.transport}` : "",
      ].filter(Boolean);
      const metaText = metaParts.join("   |   ");
      const metaLines = metaText
        ? doc.splitTextToSize(metaText, contentWidth - 10)
        : [];

      const cardHeight =
        12 +
        descLines.length * 4.5 +
        (metaLines.length > 0 ? metaLines.length * 4 + 4 : 2);

      ensureSpace(cardHeight + 4);

      // Card container
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(226, 232, 240);
      doc.roundedRect(margin, y, contentWidth, cardHeight, 2.5, 2.5, "FD");

      // Day Pill
      doc.setFillColor(2, 132, 199);
      doc.roundedRect(margin + 4, y + 3.5, 17, 6, 1.5, 1.5, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);
      doc.setTextColor(255, 255, 255);
      doc.text(`DAY ${day.day || idx + 1}`, margin + 12.5, y + 7.5, {
        align: "center",
      });

      // Day Title
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10.5);
      doc.setTextColor(15, 23, 42);
      const dayTitleLines = doc.splitTextToSize(dayTitle, contentWidth - 28);
      doc.text(dayTitleLines[0], margin + 24, y + 7.8);

      // Description
      let innerY = y + 13.5;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(71, 85, 105);
      doc.text(descLines, margin + 4, innerY);
      innerY += descLines.length * 4.5;

      // Meta strip
      if (metaLines.length > 0) {
        doc.setDrawColor(241, 245, 249);
        doc.line(margin + 4, innerY + 1, margin + contentWidth - 4, innerY + 1);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(7.5);
        doc.setTextColor(100, 116, 139);
        doc.text(metaLines, margin + 4, innerY + 5);
      }

      y += cardHeight + 4;
    });

    y += 3;
  }

  // --- Inclusions & Exclusions Side by Side ---
  if (inclusions.length > 0 || exclusions.length > 0) {
    const colWidth = (contentWidth - 6) / 2;
    const incLinesList = inclusions.map((item) =>
      doc.splitTextToSize(`+  ${item}`, colWidth - 8),
    );
    const excLinesList = exclusions.map((item) =>
      doc.splitTextToSize(`-  ${item}`, colWidth - 8),
    );

    const incH =
      14 +
      incLinesList.reduce((sum, lines) => sum + lines.length * 4.2 + 1.5, 0);
    const excH =
      14 +
      excLinesList.reduce((sum, lines) => sum + lines.length * 4.2 + 1.5, 0);
    const boxH = Math.max(incH, excH, 26);

    ensureSpace(boxH + 6);

    // Inclusions box
    doc.setFillColor(240, 253, 244); // emerald-50
    doc.setDrawColor(187, 247, 208);
    doc.roundedRect(margin, y, colWidth, boxH, 2.5, 2.5, "FD");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(21, 128, 61);
    doc.text("WHAT'S INCLUDED", margin + 4, y + 7);

    let incY = y + 13;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(30, 41, 59);
    incLinesList.forEach((lines) => {
      doc.text(lines, margin + 4, incY);
      incY += lines.length * 4.2 + 1.5;
    });

    // Exclusions box
    const rightX = margin + colWidth + 6;
    doc.setFillColor(255, 241, 242); // rose-50
    doc.setDrawColor(254, 205, 211);
    doc.roundedRect(rightX, y, colWidth, boxH, 2.5, 2.5, "FD");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(190, 18, 60);
    doc.text("WHAT'S EXCLUDED", rightX + 4, y + 7);

    let excY = y + 13;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(30, 41, 59);
    excLinesList.forEach((lines) => {
      doc.text(lines, rightX + 4, excY);
      excY += lines.length * 4.2 + 1.5;
    });

    y += boxH + 8;
  }

  // --- Quotation & Terms Footer Box ---
  const quoteBoxH = 26;
  ensureSpace(quoteBoxH + 4);
  doc.setFillColor(9, 15, 29);
  doc.roundedRect(margin, y, contentWidth, quoteBoxH, 3, 3, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(56, 189, 248);
  doc.text("PRICE SUMMARY & BOOKING DESK", margin + 5, y + 7.5);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(255, 255, 255);
  const priceLabel =
    price > 0
      ? `${formatInr(price)} / ${unit}${
          originalPrice > price ? `  (Standard: ${formatInr(originalPrice)})` : ""
        }`
      : "Custom Quote on Request";
  doc.text(priceLabel, margin + 5, y + 14.5);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(203, 213, 225);
  doc.text(
    "Taxes & flight fares (if not listed in inclusions) apply as per actuals at confirmation.",
    margin + 5,
    y + 20.5,
  );

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(255, 255, 255);
  doc.text("Call / WhatsApp: +91 9334222448", pageWidth - margin - 5, y + 11, {
    align: "right",
  });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184);
  doc.text(
    "8 J.J Road, Upper Bazar, Ranchi, Jharkhand",
    pageWidth - margin - 5,
    y + 17,
    { align: "right" },
  );

  // --- Add Page Numbers & Footer to All Pages ---
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, pageHeight - 12, pageWidth - margin, pageHeight - 12);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(
      "Njoy Holidayz  •  www.njoyholidayz.com  •  holidayznjoy@gmail.com",
      margin,
      pageHeight - 7.5,
    );
    doc.text(`Page ${p} of ${totalPages}`, pageWidth - margin, pageHeight - 7.5, {
      align: "right",
    });
  }

  const safeFile =
    (trip.slug || title)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") || "njoy-itinerary";
  doc.save(`${safeFile}-itinerary.pdf`);
};
