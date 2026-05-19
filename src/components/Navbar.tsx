import Link from "next/link";

const categories = [
  { label: "All", href: "/" },
  { label: "Trends", href: "/?category=Trends" },
  { label: "Style", href: "/?category=Style" },
  { label: "Beauty", href: "/?category=Beauty" },
  { label: "Lifestyle", href: "/?category=Lifestyle" },
  { label: "Seasonal", href: "/?category=Seasonal" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-md border-b border-blush/60">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="font-serif text-2xl md:text-3xl tracking-tight">
            Nazia <span className="text-gold font-normal italic">Style</span>
          </Link>
          <nav className="flex items-center gap-4 md:gap-8 text-sm uppercase tracking-widest text-muted">
            <Link href="/" className="hover:text-charcoal transition-colors">
              Home
            </Link>
            <Link href="/about" className="hover:text-charcoal transition-colors">
              About
            </Link>
            <Link href="/contact" className="hover:text-charcoal transition-colors">
              Contact
            </Link>
            <Link
              href="/admin"
              className="text-gold hover:text-charcoal transition-colors"
            >
              Write
            </Link>
          </nav>
        </div>
        <nav className="flex gap-4 md:gap-6 pb-4 overflow-x-auto text-xs uppercase tracking-wider text-muted">
          {categories.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              className="whitespace-nowrap hover:text-gold transition-colors pb-1 border-b-2 border-transparent hover:border-gold"
            >
              {cat.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
