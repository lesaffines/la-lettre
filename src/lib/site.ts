export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
);

export const links = {
  instagram:
    "https://www.instagram.com/lesaffines?igsh=ZHllNjBoNWl3djl2&utm_source=qr",
  discord: "https://discord.gg/sy9Fp4S5P",
  mailchimpReferral: "http://eepurl.com/zH8xh0YlUb",
};

// Mailchimp audience for La Lettre (from the original embedded form).
export const mailchimp = {
  host: "https://hotmail.us4.list-manage.com",
  u: "92d787affa5bdee9a212cd205",
  id: "d87b1f624a",
  fid: "00a975eaf0",
};

export const nav = [
  { href: "/#principe", label: "The idea" },
  { href: "/la-selection", label: "La Sélection" },
  { href: "/#ages", label: "Three ages" },
  { href: "/#journal", label: "The journal" },
  { href: "/#questions", label: "Questions" },
] as const;
