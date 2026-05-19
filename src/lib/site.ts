export const site = {
  name: "Nazia Style",
  author: "Nazia Malik",
  whatsapp: {
    display: "03217690158",
    /** Pakistan: 0321… → 92321… for wa.me */
    international: "923217690158",
    defaultMessage:
      "Hi Nazia! I visited Nazia Style and would love to connect with you.",
  },
  instagram:
    process.env.NEXT_PUBLIC_INSTAGRAM_URL ??
    "https://www.instagram.com/naziamalik",
  pinterest:
    process.env.NEXT_PUBLIC_PINTEREST_URL ??
    "https://www.pinterest.com/naziamalik",
  tiktok:
    process.env.NEXT_PUBLIC_TIKTOK_URL ??
    "https://www.tiktok.com/@naziamalik",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@naziastyle.com",
} as const;
