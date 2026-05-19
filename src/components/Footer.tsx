import Link from "next/link";
import { site } from "@/lib/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/WhatsAppButton";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <p className="font-serif text-2xl mb-4">
              Nazia <span className="text-gold italic">Style</span>
            </p>
            <p className="text-cream/70 text-sm leading-relaxed max-w-xs">
              Fashion, beauty, and lifestyle inspiration for the modern woman who
              dresses with intention.
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-gold mb-4">
              Explore
            </p>
            <ul className="space-y-2 text-sm text-cream/70">
              <li>
                <Link href="/" className="hover:text-cream transition-colors">
                  Latest Posts
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-cream transition-colors">
                  About Nazia
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-cream transition-colors">
                  Get in Touch
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-gold mb-4">
              Connect
            </p>
            <div className="flex flex-col gap-3 text-sm text-cream/70">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#25D366] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                WhatsApp — {site.whatsapp.display}
              </a>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors"
              >
                Instagram
              </a>
              <a href={site.pinterest} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                Pinterest
              </a>
              <a href={site.tiktok} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                TikTok
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-cream/10 mt-12 pt-8 text-center text-sm text-cream/50">
          © {new Date().getFullYear()} Nazia Malik. All rights reserved.
        </div>
      </div>
    </footer>
  );
}


