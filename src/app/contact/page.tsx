import { site } from "@/lib/site";
import WhatsAppButton, { WhatsAppIcon } from "@/components/WhatsAppButton";

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
      <div className="max-w-xl mx-auto text-center mb-12">
        <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">
          Contact
        </p>
        <h1 className="font-serif text-4xl md:text-5xl mb-4">Get in Touch</h1>
        <p className="text-muted leading-relaxed">
          Collaborations, press inquiries, or just to say hello — I&apos;d love to
          hear from you.
        </p>
      </div>

      <div className="max-w-lg mx-auto mb-10">
        <WhatsAppButton
          className="flex items-center justify-center gap-3 w-full bg-[#25D366] text-white py-4 px-6 rounded-sm text-sm uppercase tracking-widest hover:bg-[#20bd5a] transition-colors shadow-md"
          message="Hi Nazia! I'm reaching out from your fashion blog contact page."
        >
          <WhatsAppIcon className="w-6 h-6" />
          Message on WhatsApp — {site.whatsapp.display}
        </WhatsAppButton>
        <p className="text-center text-muted text-sm mt-3">
          Fastest way to reach me — tap to open WhatsApp
        </p>
      </div>

      <form className="max-w-lg mx-auto space-y-6 bg-white border border-blush/50 p-8 md:p-10 rounded-sm">
        <p className="text-center text-xs uppercase tracking-widest text-muted -mt-2 mb-2">
          Or send a message here
        </p>
        <div>
          <label className="block text-xs uppercase tracking-widest text-muted mb-2">
            Name
          </label>
          <input
            type="text"
            placeholder="Your name"
            className="w-full border border-blush bg-cream/50 px-4 py-3 rounded-sm focus:outline-none focus:border-gold transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-muted mb-2">
            Email
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full border border-blush bg-cream/50 px-4 py-3 rounded-sm focus:outline-none focus:border-gold transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-muted mb-2">
            Message
          </label>
          <textarea
            placeholder="Tell me what's on your mind..."
            rows={5}
            className="w-full border border-blush bg-cream/50 px-4 py-3 rounded-sm focus:outline-none focus:border-gold transition-colors resize-none"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-charcoal text-cream py-3 text-sm uppercase tracking-widest hover:bg-gold transition-colors"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
