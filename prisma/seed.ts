import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const posts = [
  {
    title: "Spring 2026: Soft Pastels & Flowing Silhouettes",
    slug: "spring-2026-soft-pastels",
    category: "Trends",
    excerpt:
      "This season is all about blush pinks, sage greens, and effortless dresses that move with you.",
    imageUrl:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80",
    content: `Spring 2026 invites us to embrace softness without losing structure. Think tailored blazers over slip dresses, and delicate gold jewelry against washed linen.

**Key pieces to invest in:**
- A midi slip dress in champagne or dusty rose
- Wide-leg trousers in sage or cream
- A lightweight trench in oat or stone

Layer textures—silk with cotton, knit with leather—to keep looks interesting. Accessories stay minimal: one statement earring or a slim leather belt defines the silhouette without overwhelming it.`,
  },
  {
    title: "5 Wardrobe Essentials Every Woman Needs",
    slug: "5-wardrobe-essentials",
    category: "Style",
    excerpt:
      "Build a capsule wardrobe that works from coffee runs to evening dinners.",
    imageUrl:
      "https://images.unsplash.com/photo-1483985988353-763728e8195d?w=800&q=80",
    content: `A thoughtful wardrobe starts with pieces that mix and match effortlessly.

1. **The perfect white shirt** — crisp, slightly oversized, works tucked or loose.
2. **High-waist denim** — straight or wide leg, dark wash for versatility.
3. **Black ankle boots** — leather, comfortable heel, year-round staple.
4. **Structured blazer** — navy or black, sharp shoulders optional.
5. **Silk or satin camisole** — layers under blazers or shines alone with jeans.

Quality over quantity: fewer pieces you love beat a closet full of maybes.`,
  },
  {
    title: "The Art of Layering: Fall Looks That Turn Heads",
    slug: "art-of-layering-fall",
    category: "Seasonal",
    excerpt:
      "Master proportion and texture for cozy, editorial-worthy autumn outfits.",
    imageUrl:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
    content: `Layering is where fashion becomes personal. Start with a thin base—turtleneck or fitted tee—add a shirt or vest, then outerwear.

**Pro tips:**
- Stick to a cohesive color story (camel, cream, chocolate, black).
- Vary lengths: long coat over shorter knit, cropped jacket over maxi skirt.
- One bold texture per look—faux fur scarf OR chunky knit, not both fighting for attention.

Finish with boots that echo your palette and a bag that holds the line of your silhouette.`,
  },
  {
    title: "Minimal Makeup for Maximum Glow",
    slug: "minimal-makeup-maximum-glow",
    category: "Beauty",
    excerpt:
      "Skin-first beauty routines that complement your style, not compete with it.",
    imageUrl:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80",
    content: `Fashion and beauty should speak the same language. A dewy base, brushed brows, and a tint on cheeks and lips create polish in under ten minutes.

**The edit:**
- Hydrating primer + light coverage or skin tint
- Cream blush swept high on cheekbones
- Brown mascara, optional lip balm in rose or nude

Match your lip tone to your outfit's warmth—cool pinks with silver jewelry, peachy nudes with gold.`,
  },
  {
    title: "Sustainable Fashion: Shop Smarter, Dress Better",
    slug: "sustainable-fashion-shop-smarter",
    category: "Lifestyle",
    excerpt:
      "How to build a conscious closet without sacrificing style or budget.",
    imageUrl:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    content: `Sustainability and style coexist when you buy with intention. Repair what you own, thrift for statement pieces, and research brands that publish supply-chain transparency.

**Practical swaps:**
- Rent occasion wear instead of one-night purchases
- Choose natural fibers when possible
- Care for garments properly—cold wash, air dry, store folded or on padded hangers

Your wardrobe is a long-term relationship; curate it like one.`,
  },
  {
    title: "Street Style Inspiration from Paris Fashion Week",
    slug: "paris-street-style-inspiration",
    category: "Trends",
    excerpt:
      "Oversized coats, quiet luxury, and unexpected pops of red dominated the sidewalks.",
    imageUrl:
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80",
    content: `Paris street style remains the benchmark for effortless chic. This season: full-length wool coats belted at the waist, vintage denim, and kitten heels replacing chunky sneakers for day.

**Takeaways for your closet:**
- Invest in one incredible coat—it carries every outfit
- Mix high and low: designer bag, high-street knit
- Red accessories—scarf, lip, or bag—as the single focal point

Photograph your outfits, note what feels authentic, and repeat those formulas.`,
  },
];

async function main() {
  for (const post of posts) {
    await prisma.blog.upsert({
      where: { slug: post.slug },
      update: post,
      create: post,
    });
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
