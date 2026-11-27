export const CONTACT_CONFIG = {
  phoneDisplay: "+92 337 2207702",
  phoneTel: "+923372207702",
  whatsappNumber: "923372207702",
  email: "nexusreferralagency@gmail.com",
  facebookUrl: "https://www.facebook.com/NexusReferralAgencyPKofficial/",
  instagramUrl:
    "https://www.instagram.com/nexusreferralagencypkofficial?obrf=bDY0bHU2eGxtZTFi",
  locationDisplay: "Karachi, Pakistan",
  advisoryHours: "Mon – Sat · 10 AM to 8 PM",

  createWhatsAppLink: (text) =>
    `https://wa.me/923372207702?text=${encodeURIComponent(text)}`,

  createMailtoLink: (subject, body) =>
    `mailto:nexusreferralagency@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`,
};

