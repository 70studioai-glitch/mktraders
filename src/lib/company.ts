export const COMPANY = {
  brandName: "MK Traders",
  fullBrandName: "MK Traders E-Waste",
  legalName: "M K Traders",
  tagline: "Responsible E-Waste Recycling. Recovering Resources for a Better Future.",
  phoneDisplay: "+91 7208390966",
  phoneHref: "tel:+917208390966",
  whatsappNumber: "917208390966",
  whatsappBaseUrl: "https://wa.me/917208390966",
  address: {
    line1: "Village: Valivali, Survey No: 80/2",
    line2: "Dist. Thane, Maharashtra, India",
    full: "Village Valivali, Survey No. 80/2, Dist. Thane, Maharashtra, India",
    district: "Thane",
    state: "Maharashtra",
    country: "India",
  },
  maps: {
    embedUrl:
      "https://maps.google.com/maps?q=Village%20Valivali%20Survey%20No%2080%2F2%20Thane%20Maharashtra&t=&z=13&ie=UTF8&iwloc=&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Village+Valivali+Survey+No+80%2F2+Dist.+Thane+Maharashtra",
  },
  compliance: {
    mpcb: {
      authority: "Maharashtra Pollution Control Board (MPCB)",
      regionalOffice: "Navi Mumbai / Sub-Regional Officer, Navi Mumbai II",
      consentOrderNo: "Format1.0/RO-HQ/UAN No.MPCB-CONSENT-0000293127/CO/2610001899",
      uanNo: "MPCB-CONSENT-0000293127",
      industryId: "283432",
      category: "RED/S.S.I (R15)",
      issueDate: "23/10/2026",
      validUpto: "30/09/2031",
      cteRef: "UAN No. 0000285262 / CE / 2606000481 dated 05/06/2026",
      ewasteCapacity: "400 MT/A",
      ewasteScope:
        "ITEW 1 to 27, CEEW 1 to 19, LSEEW 1 to 34, EETW 1 to 8, TLSEW 1 to 6, MDW 1 to 10, & LIW 1 & 2",
      cableCapacity: "1000 MT/A",
      cableScope:
        "Peeling of Insulated Copper Wire Scrap, Copper with PVC Sheathing, Druid Jelly-Filled Copper Cable, and Aluminium Cable",
      plasticCapacity: "50 MT/A",
      zldSystem: "1.00 CMD Effluent Treatment Plant (ETP) — 100% recycled for Zero Liquid Discharge",
      airPollutionControl: "Cyclone Scrubber (Stack S-1, 10.00 m height) with OCEMS online monitoring",
      hazardousDisposal: "Authorized CHWTSDF disposal for process residue & manifest tracking",
      pdfPath: "/certificates/mpcb-consent-to-operate.pdf",
      pdfFilename: "MK-Traders-MPCB-Consent-to-Operate.pdf",
    },
    cpcbEprStatus: "Completed",
    cpcbEprNote:
      "MPCB Consent to Operate and CPCB Extended Producer Responsibility (EPR) registration are completed in accordance with the E-Waste (Management) Rules, 2022.",
  },
  businessHours: "Monday – Saturday: 9:30 AM – 6:30 PM IST",
  serviceRegion: "Thane, Navi Mumbai, Mumbai Metropolitan Region, Pune & Pan-India Corporate Pickups",
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    "Hello MK Traders, we would like to enquire about corporate e-waste recycling / pickup.";
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `${COMPANY.whatsappBaseUrl}?text=${text}`;
}

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "E-Waste", href: "/e-waste-recycling" },
  { label: "ITAD", href: "/it-asset-disposal" },
  { label: "Copper & Cable", href: "/copper-cable-recycling" },
  { label: "Industries", href: "/industries" },
  { label: "Compliance", href: "/compliance" },
  { label: "Contact", href: "/contact" },
] as const;
