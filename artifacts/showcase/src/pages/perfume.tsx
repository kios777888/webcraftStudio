import { Link } from "wouter";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export default function Perfume() {
  const { t, lang, dir } = useLanguage();

  return (
    <div dir={dir} className="min-h-screen bg-[#080808] text-[#D4AF37] selection:bg-[#D4AF37] selection:text-[#0A0A0A]" style={{ fontFamily: lang === "ar" ? "'Cairo', sans-serif" : "var(--font-playfair)" }}>
      <header className="p-8 flex justify-between items-center fixed w-full top-0 z-50 bg-[#080808]/90 backdrop-blur-sm border-b border-[#D4AF37]/10">
        <Link href="/" className="text-xs font-sans tracking-[0.3em] uppercase hover:opacity-70 transition-opacity" data-testid="link-portfolio">
          {t("close")}
        </Link>
        <div className="text-xl tracking-[0.2em] uppercase font-light">Maison Aura</div>
        <div className="flex items-center gap-4">
          <LanguageSwitcher variant="dark" />
          <button className="text-xs font-sans tracking-[0.3em] uppercase hover:opacity-70 transition-opacity">
            {t("cart_perf")}
          </button>
        </div>
      </header>

      <main>
        <section className="h-screen flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img src="/images/perfume/hero.png" alt="Maison Aura Bottle" className="w-full h-full object-cover opacity-60 mix-blend-screen" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/50 to-transparent" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="text-center z-20"
          >
            <h1 className="text-6xl md:text-8xl lg:text-[9rem] mb-6 font-light leading-none tracking-tight">{t("hero_headline_perf")}</h1>
            <p className="font-sans text-xs tracking-[0.4em] uppercase text-[#D4AF37]/70">{t("hero_sub_perf")}</p>
          </motion.div>
        </section>

        <section className="py-32 px-8 max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-light mb-8 italic">{t("savoir_title")}</h2>
          <p className="text-lg md:text-xl text-[#D4AF37]/70 leading-relaxed font-light">
            {t("savoir_text")}
          </p>
        </section>

        <section className="py-24 px-8 border-t border-[#D4AF37]/10">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-24">
              <h2 className="font-sans tracking-[0.3em] uppercase text-sm mb-4">{t("collection_label")}</h2>
              <div className="w-px h-12 bg-[#D4AF37]/30 mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              {[
                { name: t("perf1_name"), notes: t("perf1_notes"), price: "€210" },
                { name: t("perf2_name"), notes: t("perf2_notes"), price: "€245" },
                { name: t("perf3_name"), notes: t("perf3_notes"), price: "€195" }
              ].map((perfume, i) => (
                <motion.div 
                  key={perfume.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="group cursor-pointer flex flex-col items-center text-center"
                >
                  <div className="w-full aspect-[3/4] bg-[#111111] mb-8 relative overflow-hidden border border-[#D4AF37]/10 group-hover:border-[#D4AF37]/40 transition-colors">
                    <img src="/images/perfume/bottle-1.png" alt={perfume.name} className="w-full h-full object-cover opacity-80 mix-blend-screen group-hover:scale-105 transition-transform duration-1000" />
                  </div>
                  <h3 className="text-2xl italic mb-3">{perfume.name}</h3>
                  <p className="font-sans text-xs tracking-widest text-[#D4AF37]/60 uppercase mb-4">{perfume.notes}</p>
                  <p className="font-sans text-sm">{perfume.price}</p>
                  <button className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity font-sans text-xs tracking-[0.2em] uppercase border-b border-[#D4AF37] pb-1">{t("add_to_cart")}</button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-32 px-8 border-t border-[#D4AF37]/10 bg-[#0c0c0c]">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-16 items-center">
            <div className="flex-1">
              <h2 className="text-4xl italic mb-6">{t("discovery_title")}</h2>
              <p className="text-[#D4AF37]/70 font-light leading-relaxed mb-8">
                {t("discovery_text")}
              </p>
              <button className="px-8 py-3 border border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#080808] transition-colors font-sans text-xs tracking-[0.2em] uppercase">
                {t("discovery_btn")}
              </button>
            </div>
            <div className="flex-1 w-full aspect-square bg-[#111111] border border-[#D4AF37]/10"></div>
          </div>
        </section>
      </main>

      <footer className="py-12 px-8 border-t border-[#D4AF37]/10 text-center flex flex-col items-center">
        <div className="text-2xl uppercase tracking-[0.3em] font-light mb-8">Maison Aura</div>
        <div className="flex gap-8 font-sans text-xs tracking-[0.2em] uppercase text-[#D4AF37]/60 mb-12">
          <a href="#" className="hover:text-[#D4AF37] transition-colors">{t("footer_boutiques")}</a>
          <a href="#" className="hover:text-[#D4AF37] transition-colors">{t("footer_contact_perf")}</a>
          <a href="#" className="hover:text-[#D4AF37] transition-colors">{t("footer_instagram")}</a>
        </div>
        <p className="font-sans text-[10px] tracking-widest text-[#D4AF37]/40 uppercase">© {new Date().getFullYear()} Maison Aura Paris</p>
      </footer>
    </div>
  );
}
