import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
      <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div className="relative aspect-3/4 max-w-md mx-auto md:mx-0 rounded-sm overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80"
            alt="Nazia Malik"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 400px"
          />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">
            About
          </p>
          <h1 className="font-serif text-4xl md:text-5xl mb-6 leading-tight">
            Hi, I&apos;m Nazia Malik
          </h1>
          <div className="space-y-4 text-muted leading-relaxed">
            <p>
              Welcome to Nazia Style — a space where fashion meets authenticity.
              I believe getting dressed should feel like self-expression, not
              performance.
            </p>
            <p>
              From runway trends to everyday capsule wardrobes, I share what I
              wear, what I love, and how to build a closet that works for your
              real life — not just your Instagram feed.
            </p>
            <p>
              When I&apos;m not writing, you&apos;ll find me hunting vintage
              finds, testing clean beauty products, or planning the next seasonal
              lookbook.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-block mt-10 bg-charcoal text-cream px-8 py-3 text-sm uppercase tracking-widest hover:bg-gold transition-colors"
          >
            Say Hello
          </Link>
        </div>
      </div>
    </div>
  );
}
