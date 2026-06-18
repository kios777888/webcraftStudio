import { Link } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/lib/i18n";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export default function Hotel() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const { t, lang, dir } = useLanguage();

  return (
    <div dir={dir} className="min-h-screen bg-[#fcfbf9] text-[#2c2a28]" style={{ fontFamily: lang === "ar" ? "'Cairo', sans-serif" : "var(--font-playfair)" }}>
      <header className="fixed w-full top-0 z-50 py-6 px-8 flex justify-between items-center bg-[#fcfbf9]/90 backdrop-blur-md border-b border-[#2c2a28]/10">
        <Link href="/" className="text-xs tracking-[0.2em] uppercase font-sans hover:opacity-60 transition-opacity" data-testid="link-portfolio">
          {t("back")}
        </Link>
        <div className="text-2xl italic tracking-wider">The Grand Meridian</div>
        <div className="flex items-center gap-4">
          <LanguageSwitcher variant="light" />
          <button className="px-6 py-2 border border-[#2c2a28] text-xs tracking-[0.1em] uppercase font-sans hover:bg-[#2c2a28] hover:text-white transition-colors" data-testid="button-book">
            {t("book")}
          </button>
        </div>
      </header>

      <main>
        <section className="h-[100dvh] relative flex items-center justify-center overflow-hidden pt-20">
          <motion.div style={{ y }} className="absolute inset-0 w-full h-full">
            <div className="absolute inset-0 bg-black/30 z-10" />
            <img src="/images/hotel/hero.png" alt="Hotel Lobby" className="w-full h-full object-cover" />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-center z-20 text-white"
          >
            <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-medium leading-none">
              {t("hero_line1")} <br/><span className="italic font-light">{t("hero_line2")}</span>
            </h1>
            <p className="mt-8 font-sans text-sm tracking-[0.3em] uppercase">{t("hotel_hero_sub")}</p>
          </motion.div>
        </section>

        <section className="py-32 px-8 max-w-4xl mx-auto text-center">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-2xl md:text-4xl leading-relaxed font-light"
          >
            {t("about_text")}
          </motion.p>
        </section>

        <section className="py-24 px-8 bg-[#f5f3ef]">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-5xl mb-16 text-center italic">{t("rooms_title")}</h2>
            <div className="grid md:grid-cols-2 gap-12">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-sm mb-6">
                  <img src="/images/hotel/room-1.png" alt="Ocean Suite" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <h3 className="text-2xl mb-2">{t("room1_name")}</h3>
                <p className="text-[#2c2a28]/70 font-sans text-sm leading-relaxed mb-4">{t("room1_desc")}</p>
                <span className="font-sans text-xs tracking-widest uppercase border-b border-[#2c2a28]">{t("discover")}</span>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-sm mb-6 bg-[#e8e4db]"></div>
                <h3 className="text-2xl mb-2">{t("room2_name")}</h3>
                <p className="text-[#2c2a28]/70 font-sans text-sm leading-relaxed mb-4">{t("room2_desc")}</p>
                <span className="font-sans text-xs tracking-widest uppercase border-b border-[#2c2a28]">{t("discover")}</span>
              </motion.div>
            </div>
          </div>
        </section>
        
        <section className="py-32 px-8">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl mb-8 italic">{t("amenities_title")}</h2>
              <ul className="space-y-8 font-sans text-sm tracking-wide">
                <li className="flex flex-col gap-2">
                  <span className="text-lg font-serif">{t("spa_name")}</span>
                  <span className="text-[#2c2a28]/70 leading-relaxed">{t("spa_desc")}</span>
                </li>
                <li className="flex flex-col gap-2">
                  <span className="text-lg font-serif">{t("dining_name")}</span>
                  <span className="text-[#2c2a28]/70 leading-relaxed">{t("dining_desc")}</span>
                </li>
                <li className="flex flex-col gap-2">
                  <span className="text-lg font-serif">{t("concierge_name")}</span>
                  <span className="text-[#2c2a28]/70 leading-relaxed">{t("concierge_desc")}</span>
                </li>
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[3/4] bg-[#e8e4db] rounded-sm mt-12"></div>
              <div className="aspect-[3/4] bg-[#f5f3ef] rounded-sm"></div>
            </div>
          </div>
        </section>

        <section className="py-32 px-8 bg-[#2c2a28] text-[#fcfbf9] text-center">
          <h2 className="text-3xl md:text-4xl italic mb-12 max-w-3xl mx-auto">
            {t("quote")}
          </h2>
          <p className="font-sans text-xs tracking-[0.2em] uppercase">{t("quote_attr")}</p>
        </section>
      </main>

      <footer className="bg-[#1a1918] text-[#fcfbf9] py-20 px-8 font-sans text-sm">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h3 className="font-serif text-3xl italic mb-6">The Grand Meridian</h3>
            <p className="text-white/60 max-w-sm">{t("footer_tagline")}</p>
          </div>
          <div>
            <h4 className="tracking-widest uppercase mb-6 text-xs text-white/40">{t("footer_contact_title")}</h4>
            <ul className="space-y-4 text-white/80">
              <li>{t("footer_addr1")}</li>
              <li>{t("footer_addr2")}</li>
              <li>+1 (555) 123-4567</li>
              <li>reservations@grandmeridian.com</li>
            </ul>
          </div>
          <div>
            <h4 className="tracking-widest uppercase mb-6 text-xs text-white/40">{t("footer_connect_title")}</h4>
            <ul className="space-y-4 text-white/80">
              <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Facebook</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
