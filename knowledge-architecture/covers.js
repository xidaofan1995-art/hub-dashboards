/* ==========================================================================
   14 域专属精绘 SVG 立体书封 / 标准手册封面生成器
   零外链图床、零内联 style=、严格对齐五组深稳编辑语义色
   ========================================================================== */

window.KA_COVERS = (function () {
  "use strict";

  const PALETTES = {
    cobalt: {
      spine: "#143799",
      coverTop: "#1D4ED8",
      coverBot: "#173EA8",
      band: "#DBEAFE",
      inkLight: "#EFF6FF",
      accent: "#93C5FD",
      motifStroke: "#BFDBFE",
      paper: "#F8FAFC"
    },
    teal: {
      spine: "#0A544E",
      coverTop: "#0F766E",
      coverBot: "#0B5E58",
      band: "#CCFBF1",
      inkLight: "#F0FDFA",
      accent: "#5EEAD4",
      motifStroke: "#99F6E4",
      paper: "#F8FAFC"
    },
    amber: {
      spine: "#6D3F0C",
      coverTop: "#9A5B13",
      coverBot: "#7C480E",
      band: "#FEF3C7",
      inkLight: "#FFFBEB",
      accent: "#FCD34D",
      motifStroke: "#FDE68A",
      paper: "#FAF8F5"
    },
    indigo: {
      spine: "#312899",
      coverTop: "#4338CA",
      coverBot: "#352CA3",
      band: "#E0E7FF",
      inkLight: "#EEF2FF",
      accent: "#A5B4FC",
      motifStroke: "#C7D2FE",
      paper: "#F8FAFC"
    },
    slate: {
      spine: "#1E293B",
      coverTop: "#334155",
      coverBot: "#243042",
      band: "#E2E8F0",
      inkLight: "#F8FAFC",
      accent: "#94A3B8",
      motifStroke: "#CBD5E1",
      paper: "#F8FAFC"
    }
  };

  function escapeXml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderMotif(motif, stroke, accent) {
    switch (motif) {
      case "stagegate":
        return (
          '<g fill="none" stroke="' + stroke + '" stroke-width="1.4" opacity="0.88">' +
          '<rect x="34" y="64" width="16" height="24" rx="2"/>' +
          '<rect x="57" y="64" width="16" height="24" rx="2"/>' +
          '<rect x="80" y="64" width="16" height="24" rx="2"/>' +
          '<line x1="50" y1="76" x2="57" y2="76"/>' +
          '<line x1="73" y1="76" x2="80" y2="76"/>' +
          '<circle cx="53.5" cy="76" r="2.6" fill="' + accent + '" stroke="none"/>' +
          '<circle cx="76.5" cy="76" r="2.6" fill="' + accent + '" stroke="none"/>' +
          '<path d="M36 94 H96" stroke-dasharray="3 2" opacity="0.6"/>' +
          "</g>"
        );
      case "pmbok":
        return (
          '<g fill="none" stroke="' + stroke + '" stroke-width="1.4" opacity="0.9">' +
          '<circle cx="65" cy="77" r="16" stroke-dasharray="5 3"/>' +
          '<polygon points="65,64 78,86 52,86" fill="' + accent + '" fill-opacity="0.18"/>' +
          '<circle cx="65" cy="64" r="2.4" fill="' + accent + '" stroke="none"/>' +
          '<circle cx="78" cy="86" r="2.4" fill="' + accent + '" stroke="none"/>' +
          '<circle cx="52" cy="86" r="2.4" fill="' + accent + '" stroke="none"/>' +
          "</g>"
        );
      case "vmodel":
        return (
          '<g fill="none" stroke="' + stroke + '" stroke-width="1.5" opacity="0.9">' +
          '<polyline points="36,64 65,91 94,64"/>' +
          '<line x1="44" y1="71" x2="86" y2="71" stroke-dasharray="2.5 2.5" opacity="0.7"/>' +
          '<line x1="52" y1="79" x2="78" y2="79" stroke-dasharray="2.5 2.5" opacity="0.7"/>' +
          '<circle cx="36" cy="64" r="2.6" fill="' + accent + '" stroke="none"/>' +
          '<circle cx="65" cy="91" r="2.8" fill="' + accent + '" stroke="none"/>' +
          '<circle cx="94" cy="64" r="2.6" fill="' + accent + '" stroke="none"/>' +
          "</g>"
        );
      case "agentic":
        return (
          '<g fill="none" stroke="' + stroke + '" stroke-width="1.4" opacity="0.92">' +
          '<circle cx="65" cy="77" r="7" fill="' + accent + '" fill-opacity="0.22"/>' +
          '<circle cx="42" cy="67" r="4"/>' +
          '<circle cx="88" cy="67" r="4"/>' +
          '<circle cx="42" cy="88" r="4"/>' +
          '<circle cx="88" cy="88" r="4"/>' +
          '<line x1="46" y1="69" x2="59" y2="74"/>' +
          '<line x1="84" y1="69" x2="71" y2="74"/>' +
          '<line x1="46" y1="86" x2="59" y2="80"/>' +
          '<line x1="84" y1="86" x2="71" y2="80"/>' +
          "</g>"
        );
      case "bpmn":
        return (
          '<g fill="none" stroke="' + stroke + '" stroke-width="1.4" opacity="0.9">' +
          '<circle cx="38" cy="77" r="5"/>' +
          '<polygon points="60,67 70,77 60,87 50,77" fill="' + accent + '" fill-opacity="0.18"/>' +
          '<rect x="78" y="70" width="16" height="14" rx="3"/>' +
          '<line x1="43" y1="77" x2="50" y2="77"/>' +
          '<line x1="70" y1="77" x2="78" y2="77"/>' +
          '<path d="M60 67 V61 H86 V70" stroke-dasharray="2.5 2" opacity="0.7"/>' +
          "</g>"
        );
      case "ux":
        return (
          '<g fill="none" stroke="' + stroke + '" stroke-width="1.4" opacity="0.9">' +
          '<rect x="41" y="62" width="48" height="30" rx="4"/>' +
          '<rect x="46" y="67" width="22" height="11" rx="1.5" fill="' + accent + '" fill-opacity="0.22"/>' +
          '<line x1="72" y1="69" x2="84" y2="69"/>' +
          '<line x1="72" y1="74" x2="82" y2="74"/>' +
          '<line x1="46" y1="84" x2="84" y2="84" opacity="0.65"/>' +
          '<circle cx="93" cy="77" r="2.2" fill="' + accent + '" stroke="none"/>' +
          "</g>"
        );
      case "apqp":
        return (
          '<g fill="none" stroke="' + stroke + '" stroke-width="1.4" opacity="0.9">' +
          '<rect x="38" y="63" width="54" height="28" rx="3"/>' +
          '<polyline points="43,83 53,73 61,79 73,68 86,75" stroke="' + accent + '" stroke-width="1.8"/>' +
          '<line x1="42" y1="69" x2="88" y2="69" stroke-dasharray="2 2" opacity="0.55"/>' +
          '<circle cx="73" cy="68" r="2.4" fill="' + accent + '" stroke="none"/>' +
          "</g>"
        );
      case "supplychain":
        return (
          '<g fill="none" stroke="' + stroke + '" stroke-width="1.4" opacity="0.9">' +
          '<rect x="35" y="71" width="13" height="13" rx="2"/>' +
          '<rect x="58" y="64" width="14" height="14" rx="2" fill="' + accent + '" fill-opacity="0.2"/>' +
          '<rect x="58" y="81" width="14" height="11" rx="2"/>' +
          '<rect x="82" y="71" width="13" height="13" rx="2"/>' +
          '<line x1="48" y1="75" x2="58" y2="71"/>' +
          '<line x1="48" y1="80" x2="58" y2="86"/>' +
          '<line x1="72" y1="71" x2="82" y2="75"/>' +
          '<line x1="72" y1="86" x2="82" y2="80"/>' +
          "</g>"
        );
      case "trade":
        return (
          '<g fill="none" stroke="' + stroke + '" stroke-width="1.4" opacity="0.9">' +
          '<circle cx="65" cy="77" r="15"/>' +
          '<ellipse cx="65" cy="77" rx="7" ry="15"/>' +
          '<line x1="50" y1="77" x2="80" y2="77"/>' +
          '<path d="M36 86 Q65 60 94 68" stroke="' + accent + '" stroke-width="1.6"/>' +
          '<circle cx="94" cy="68" r="2.5" fill="' + accent + '" stroke="none"/>' +
          "</g>"
        );
      case "growth":
        return (
          '<g fill="none" stroke="' + stroke + '" stroke-width="1.5" opacity="0.92">' +
          '<line x1="38" y1="90" x2="92" y2="90"/>' +
          '<line x1="38" y1="90" x2="38" y2="63"/>' +
          '<path d="M41 87 Q58 84 68 75 T89 64" stroke="' + accent + '" stroke-width="1.9"/>' +
          '<polygon points="89,64 83,64 88,70" fill="' + accent + '" stroke="none"/>' +
          "</g>"
        );
      case "research":
        return (
          '<g fill="none" stroke="' + stroke + '" stroke-width="1.4" opacity="0.9">' +
          '<circle cx="61" cy="75" r="12" fill="' + accent + '" fill-opacity="0.14"/>' +
          '<line x1="70" y1="84" x2="83" y2="93" stroke-width="2.2" stroke-linecap="round"/>' +
          '<circle cx="61" cy="75" r="5" stroke-dasharray="2 2"/>' +
          '<circle cx="61" cy="75" r="1.8" fill="' + accent + '" stroke="none"/>' +
          "</g>"
        );
      case "ibcs":
        return (
          '<g fill="none" stroke="' + stroke + '" stroke-width="1.4" opacity="0.92">' +
          '<line x1="38" y1="90" x2="92" y2="90"/>' +
          '<rect x="43" y="75" width="9" height="15" fill="' + stroke + '" fill-opacity="0.35"/>' +
          '<rect x="57" y="67" width="9" height="23" fill="' + stroke + '" fill-opacity="0.8"/>' +
          '<rect x="71" y="71" width="9" height="19" stroke-dasharray="2 1.5"/>' +
          '<rect x="82" y="63" width="6" height="8" fill="' + accent + '" stroke="none"/>' +
          "</g>"
        );
      case "finance":
        return (
          '<g fill="none" stroke="' + stroke + '" stroke-width="1.4" opacity="0.92">' +
          '<polygon points="65,61 86,70 65,79 44,70" fill="' + accent + '" fill-opacity="0.22"/>' +
          '<polyline points="44,77 65,86 86,77"/>' +
          '<polyline points="44,84 65,93 86,84"/>' +
          "</g>"
        );
      case "compliance":
      default:
        return (
          '<g fill="none" stroke="' + stroke + '" stroke-width="1.5" opacity="0.92">' +
          '<path d="M65 61 L83 68 V79 C83 87 75 92 65 95 C55 92 47 87 47 79 V68 Z" fill="' + accent + '" fill-opacity="0.18"/>' +
          '<polyline points="58,78 63,83 73,72" stroke="' + accent + '" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>' +
          "</g>"
        );
    }
  }

  function renderBookSvg(domain, sizeVariant) {
    const p = PALETTES[domain.semantic] || PALETTES.cobalt;
    const gradId = "ka-grad-" + domain.id + "-" + (sizeVariant || "card");
    const spineId = "ka-spine-" + domain.id + "-" + (sizeVariant || "card");
    const tierCode = escapeXml(domain.tier + " · " + domain.shortCode);
    const title = escapeXml(domain.coverTitle);
    const sub = escapeXml(domain.coverSub);
    const badge = escapeXml(domain.coverBadge);
    const titleSize = domain.coverTitle.length > 12 ? "10.2" : domain.coverTitle.length > 10 ? "11.2" : "12.5";
    const cls = sizeVariant === "modal" ? "book-svg book-svg-modal" : "book-svg";

    return (
      '<svg class="' + cls + '" viewBox="0 0 120 154" role="img" aria-label="' + escapeXml(domain.name + " · " + domain.coverTitle) + '">' +
      "<defs>" +
      '<linearGradient id="' + gradId + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="' + p.coverTop + '"/>' +
      '<stop offset="100%" stop-color="' + p.coverBot + '"/>' +
      "</linearGradient>" +
      '<linearGradient id="' + spineId + '" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0%" stop-color="' + p.spine + '"/>' +
      '<stop offset="68%" stop-color="' + p.coverTop + '"/>' +
      '<stop offset="100%" stop-color="' + p.spine + '"/>' +
      "</linearGradient>" +
      "</defs>" +
      /* Drop shadow base */
      '<rect x="14" y="138" width="96" height="10" rx="5" fill="#0F172A" opacity="0.14"/>' +
      /* Page edges stack on right */
      '<path d="M104 11 H109 C111 11 112 12.5 112 14.5 V138.5 C112 140.5 111 142 109 142 H104 Z" fill="' + p.paper + '" stroke="#CBD5E1" stroke-width="0.9"/>' +
      '<line x1="107" y1="15" x2="107" y2="138" stroke="#CBD5E1" stroke-width="0.7"/>' +
      '<line x1="109.5" y1="15" x2="109.5" y2="138" stroke="#E2E8F0" stroke-width="0.7"/>' +
      /* Main hardcover body */
      '<rect x="10" y="8" width="96" height="136" rx="5" fill="url(#' + gradId + ')"/>' +
      /* Book spine */
      '<path d="M10 13 C10 10.2 12.2 8 15 8 H24 V144 H15 C12.2 144 10 141.8 10 139 Z" fill="url(#' + spineId + ')"/>' +
      '<line x1="24.5" y1="8" x2="24.5" y2="144" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="1"/>' +
      '<line x1="12" y1="24" x2="22" y2="24" stroke="' + p.accent + '" stroke-opacity="0.45" stroke-width="1"/>' +
      '<line x1="12" y1="128" x2="22" y2="128" stroke="' + p.accent + '" stroke-opacity="0.45" stroke-width="1"/>' +
      /* Subtle editorial frame */
      '<rect x="29" y="14" width="71" height="124" rx="2.5" fill="none" stroke="#FFFFFF" stroke-opacity="0.18" stroke-width="0.9"/>' +
      /* Top tier & code bar */
      '<rect x="33" y="19" width="38" height="13" rx="6.5" fill="#FFFFFF" fill-opacity="0.14"/>' +
      '<text x="52" y="28" text-anchor="middle" font-size="7.2" font-weight="700" letter-spacing="0.5" fill="' + p.inkLight + '">' + tierCode + "</text>" +
      /* Authoritative imprint title */
      '<text x="64.5" y="48" text-anchor="middle" font-size="' + titleSize + '" font-weight="800" fill="#FFFFFF">' + title + "</text>" +
      '<line x1="38" y1="54" x2="91" y2="54" stroke="' + p.accent + '" stroke-opacity="0.48" stroke-width="0.9"/>' +
      /* Domain unique wireframe motif */
      renderMotif(domain.motif, p.motifStroke, p.accent) +
      /* Subtitle & bottom edition strip */
      '<text x="64.5" y="109" text-anchor="middle" font-size="6.2" font-weight="600" letter-spacing="0.4" fill="' + p.band + '">' + sub + "</text>" +
      '<rect x="36" y="117" width="57" height="14" rx="3" fill="#0F172A" fill-opacity="0.24"/>' +
      '<text x="64.5" y="126.5" text-anchor="middle" font-size="6.4" font-weight="700" letter-spacing="0.5" fill="' + p.inkLight + '">' + badge + "</text>" +
      "</svg>"
    );
  }

  return {
    renderBookSvg: renderBookSvg
  };
})();
