import type { Locale } from "@/lib/locale";

export const categoryKeys = [
  "Trends",
  "Style",
  "Beauty",
  "Lifestyle",
  "Seasonal",
] as const;

export type CategoryKey = (typeof categoryKeys)[number];

const en = {
  nav: {
    home: "Home",
    about: "About",
    contact: "Contact",
    write: "Write",
    all: "All",
  },
  categories: {
    Trends: "Trends",
    Style: "Style",
    Beauty: "Beauty",
    Lifestyle: "Lifestyle",
    Seasonal: "Seasonal",
  } satisfies Record<CategoryKey, string>,
  hero: {
    tagline: "Fashion · Beauty · Lifestyle",
    title: "Where Style Meets Story",
    subtitle:
      "Curated trends, wardrobe wisdom, and beauty rituals from Nazia Malik — your guide to dressing with confidence and intention.",
  },
  home: {
    latest: "Latest Stories",
    posts: "posts",
    post: "post",
    viewAll: "View All",
    noPosts: "No posts yet",
    noPostsHint: "Be the first to share your fashion story.",
    writePost: "Write a Post",
    featured: "Featured",
    readArticle: "Read Article →",
  },
  blog: {
    by: "By",
    allPosts: "← All Posts",
  },
  about: {
    label: "About",
    title: "Hi, I'm Nazia Malik",
    p1: "Welcome to Nazia Style — a space where fashion meets authenticity. I believe getting dressed should feel like self-expression, not performance.",
    p2: "From runway trends to everyday capsule wardrobes, I share what I wear, what I love, and how to build a closet that works for your real life — not just your Instagram feed.",
    p3: "When I'm not writing, you'll find me hunting vintage finds, testing clean beauty products, or planning the next seasonal lookbook.",
    cta: "Say Hello",
  },
  contact: {
    label: "Contact",
    title: "Get in Touch",
    subtitle:
      "Collaborations, press inquiries, or just to say hello — I'd love to hear from you.",
    name: "Name",
    email: "Email",
    message: "Message",
    namePlaceholder: "Your name",
    emailPlaceholder: "you@example.com",
    messagePlaceholder: "Tell me what's on your mind...",
    send: "Send Message",
    followInstagram: "Follow on Instagram",
  },
  footer: {
    tagline:
      "Fashion, beauty, and lifestyle inspiration for the modern woman who dresses with intention.",
    explore: "Explore",
    latestPosts: "Latest Posts",
    aboutNazia: "About Nazia",
    getInTouch: "Get in Touch",
    connect: "Connect",
    rights: "All rights reserved.",
  },
  admin: {
    label: "Admin",
    title: "Write & Manage Posts",
    published: "Published Posts",
    noPosts: "No posts yet. Create your first one!",
    view: "View",
    delete: "Delete",
    logout: "Log out",
    loginTitle: "Admin Login",
    loginSubtitle: "Enter your password to manage blog posts.",
    password: "Password",
    signIn: "Sign In",
    signingIn: "Signing in...",
    invalidPassword: "Invalid password",
    newPost: "New Post",
    titleEn: "Title (English)",
    titleUr: "Title (Urdu)",
    excerptEn: "Excerpt (English)",
    excerptUr: "Excerpt (Urdu)",
    contentEn: "Content (English)",
    contentUr: "Content (Urdu)",
    category: "Category",
    imageUrl: "Image URL",
    publish: "Publish Post",
    publishing: "Publishing...",
    unauthorized: "Unauthorized. Please log in again.",
  },
  lang: {
    en: "EN",
    ur: "اردو",
  },
};

const ur = {
  nav: {
    home: "ہوم",
    about: "ہمارے بارے میں",
    contact: "رابطہ",
    write: "لکھیں",
    all: "سب",
  },
  categories: {
    Trends: "رجحان",
    Style: "انداز",
    Beauty: "خوبصورتی",
    Lifestyle: "طرزِ زندگی",
    Seasonal: "موسمی",
  } satisfies Record<CategoryKey, string>,
  hero: {
    tagline: "فیشن · بیوٹی · لائف اسٹائل",
    title: "جہاں سٹائل کہانی سے ملتا ہے",
    subtitle:
      "نازیا ملک کی طرف سے منتخب رجحانات، وردروب کی سمجھ، اور بیوٹی — اعتماد اور سوچ کے ساتھ لباس پہننے کی رہنمائی۔",
  },
  home: {
    latest: "تازہ ترین کہانیاں",
    posts: "پوسٹس",
    post: "پوسٹ",
    viewAll: "سب دیکھیں",
    noPosts: "ابھی کوئی پوسٹ نہیں",
    noPostsHint: "اپنی فیشن کہانی سب سے پہلے شیئر کریں۔",
    writePost: "پوسٹ لکھیں",
    featured: "نمایاں",
    readArticle: "مضمون پڑھیں ←",
  },
  blog: {
    by: "از",
    allPosts: "← تمام پوسٹس",
  },
  about: {
    label: "ہمارے بارے میں",
    title: "سلام، میں نازیا ملک ہوں",
    p1: "نازیا سٹائل میں خوش آمدید — جہاں فیشن اصلیت سے ملتی ہے۔ میرا ماننا ہے کہ لباس پہننا خود اظہار جیسا محسوس ہونا چاہیے، دباؤ نہیں۔",
    p2: "رَن وے کے رجحانات سے روزمرہ کی کیپسول وردروب تک، میں وہ شیئر کرتی ہوں جو پہنتی ہوں، جو پسند ہے، اور ایسا کلوزٹ بنانے کا طریقہ جو آپ کی حقیقی زندگی کے لیے ہو۔",
    p3: "لکھنے کے علاوہ آپ مجھے پرانی چیزیں تلاش کرتے، کلین بیوٹی آزماتے، یا اگلے سیزن کے لک بک کی منصوبہ بندی کرتے پائیں گی۔",
    cta: "ہیلو کہیں",
  },
  contact: {
    label: "رابطہ",
    title: "رابطے میں رہیں",
    subtitle:
      "تعاون، پریس، یا صرف سلام — آپ کا پیغام سننا اچھا لگے گا۔",
    name: "نام",
    email: "ای میل",
    message: "پیغام",
    namePlaceholder: "آپ کا نام",
    emailPlaceholder: "you@example.com",
    messagePlaceholder: "اپنا پیغام لکھیں...",
    send: "پیغام بھیجیں",
    followInstagram: "انسٹاگرام پر فالو کریں",
  },
  footer: {
    tagline:
      "جدید عورت کے لیے فیشن، بیوٹی اور لائف اسٹائل — سوچ سمجھ کر لباس پہننے کی تحریک۔",
    explore: "دریافت کریں",
    latestPosts: "تازہ پوسٹس",
    aboutNazia: "نازیا کے بارے میں",
    getInTouch: "رابطہ کریں",
    connect: "جڑیں",
    rights: "تمام حقوق محفوظ ہیں۔",
  },
  admin: {
    label: "ایڈمن",
    title: "پوسٹس لکھیں اور منظم کریں",
    published: "شائع شدہ پوسٹس",
    noPosts: "ابھی کوئی پوسٹ نہیں۔ پہلی بنائیں!",
    view: "دیکھیں",
    delete: "حذف",
    logout: "لاگ آؤٹ",
    loginTitle: "ایڈمن لاگ ان",
    loginSubtitle: "بلاگ پوسٹس منظم کرنے کے لیے پاس ورڈ درج کریں۔",
    password: "پاس ورڈ",
    signIn: "سائن ان",
    signingIn: "سائن ان ہو رہا ہے...",
    invalidPassword: "غلط پاس ورڈ",
    newPost: "نئی پوسٹ",
    titleEn: "عنوان (انگریزی)",
    titleUr: "عنوان (اردو)",
    excerptEn: "خلاصہ (انگریزی)",
    excerptUr: "خلاصہ (اردو)",
    contentEn: "مواد (انگریزی)",
    contentUr: "مواد (اردو)",
    category: "زمرہ",
    imageUrl: "تصویر URL",
    publish: "شائع کریں",
    publishing: "شائع ہو رہا ہے...",
    unauthorized: "غیر مجاز۔ دوبارہ لاگ ان کریں۔",
  },
  lang: {
    en: "EN",
    ur: "اردو",
  },
};

export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = { en, ur };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function tCategory(locale: Locale, key: string): string {
  const dict = getDictionary(locale);
  if (key in dict.categories) {
    return dict.categories[key as CategoryKey];
  }
  return key;
}
