import { Link } from "wouter";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export default function Restaurant() {
  const { t, lang, dir } = useLanguage();

  return (
    <div dir={dir} className="min-h-screen bg-[#2A231C] text-[#E8DCC4] selection:bg-[#D4A373] selection:text-[#2A231C]" style={{ fontFamily: lang === "ar" ? "'Cairo', sans-serif" : "var(--font-serif)" }}>
      <header className="fixed w-full top-0 z-50 p-8 flex justify-between items-center bg-[#2A231C]/80 backdrop-blur-md border-b border-[#E8DCC4]/10">
        <Link href="/" className="text-xs font-sans tracking-[0.2em] uppercase hover:text-[#D4A373] transition-colors" data-testid="link-portfolio">
          {t("back_rest")}
        </Link>
        <div className="flex items-center gap-4">
          <LanguageSwitcher variant="dark" />
          <button className="text-xs font-sans tracking-[0.2em] uppercase border border-[#D4A373] text-[#D4A373] px-6 py-2 hover:bg-[#D4A373] hover:text-[#2A231C] transition-colors">
            {t("reservations")}
          </button>
        </div>
      </header>

      <main>
        <section className="h-[100dvh] flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img src="/images/restaurant/hero.png" alt="Restaurant Interior" className="w-full h-full object-cover opacity-30" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2A231C] via-transparent to-[#2A231C]/50" />
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="z-10 relative mt-16"
          >
            <p className="text-[#D4A373] font-sans tracking-[0.3em] uppercase text-xs mb-8">{t("tagline")}</p>
            <h1 className="text-6xl md:text-8xl lg:text-9xl mb-8 font-light tracking-tight">Ember & Salt</h1>
            <p className="max-w-2xl mx-auto text-lg md:text-2xl text-[#E8DCC4]/80 font-light leading-relaxed italic">
              {t("hero_sub_rest")}
            </p>
          </motion.div>
        </section>

        <section className="py-32 px-8 max-w-4xl mx-auto text-center">
          <p className="text-2xl md:text-4xl leading-loose font-light">
            {t("about_text_rest")}
          </p>
        </section>

        <section className="py-24 px-8 bg-[#211B15]">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl italic mb-4">{t("menu_title")}</h2>
              <p className="font-sans tracking-[0.2em] uppercase text-xs text-[#D4A373]">{t("menu_subtitle")}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-16">
              <div>
                <img src="/images/restaurant/dish-1.png" alt="Wood fired dish" className="w-full aspect-square object-cover mb-8 rounded-sm" />
              </div>
              <div className="flex flex-col justify-center space-y-12">
                <div>
                  <h3 className="font-sans tracking-[0.2em] uppercase text-sm mb-6 text-[#D4A373] border-b border-[#E8DCC4]/10 pb-4">{t("cat_first")}</h3>
                  <ul className="space-y-6">
                    <li className="flex justify-between items-baseline gap-4">
                      <div className="flex-1">
                        <h4 className="text-xl mb-1">{t("dish1_name")}</h4>
                        <p className="text-[#E8DCC4]/60 text-sm font-sans">{t("dish1_desc")}</p>
                      </div>
                      <span className="font-sans text-sm">18</span>
                    </li>
                    <li className="flex justify-between items-baseline gap-4">
                      <div className="flex-1">
                        <h4 className="text-xl mb-1">{t("dish2_name")}</h4>
                        <p className="text-[#E8DCC4]/60 text-sm font-sans">{t("dish2_desc")}</p>
                      </div>
                      <span className="font-sans text-sm">24</span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-sans tracking-[0.2em] uppercase text-sm mb-6 text-[#D4A373] border-b border-[#E8DCC4]/10 pb-4">{t("cat_mains")}</h3>
                  <ul className="space-y-6">
                    <li className="flex justify-between items-baseline gap-4">
                      <div className="flex-1">
                        <h4 className="text-xl mb-1">{t("dish3_name")}</h4>
                        <p className="text-[#E8DCC4]/60 text-sm font-sans">{t("dish3_desc")}</p>
                      </div>
                      <span className="font-sans text-sm">42</span>
                    </li>
                    <li className="flex justify-between items-baseline gap-4">
                      <div className="flex-1">
                        <h4 className="text-xl mb-1">{t("dish4_name")}</h4>
                        <p className="text-[#E8DCC4]/60 text-sm font-sans">{t("dish4_desc")}</p>
                      </div>
                      <span className="font-sans text-sm">68</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-32 px-8 text-center max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl italic mb-8">{t("cta_title")}</h2>
          <p className="text-[#E8DCC4]/80 mb-10 font-light leading-relaxed">
            {t("cta_text")}
          </p>
          <button className="bg-[#D4A373] text-[#2A231C] px-10 py-4 font-sans tracking-[0.2em] uppercase text-sm hover:bg-[#E8DCC4] transition-colors">
            {t("cta_btn")}
          </button>
        </section>
      </main>

      <footer className="py-16 px-8 border-t border-[#E8DCC4]/10 font-sans">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left text-sm">
          <div>
            <h4 className="tracking-[0.2em] uppercase text-[#D4A373] mb-6">{t("footer_location")}</h4>
            <p className="text-[#E8DCC4]/70 leading-loose">
              1420 Hearthstone Ave<br/>
              Portland, OR 97209
            </p>
          </div>
          <div>
            <h4 className="tracking-[0.2em] uppercase text-[#D4A373] mb-6">{t("footer_hours")}</h4>
            <p className="text-[#E8DCC4]/70 leading-loose whitespace-pre-wrap">
              {t("hours_text")}
            </p>
          </div>
          <div>
            <h4 className="tracking-[0.2em] uppercase text-[#D4A373] mb-6">{t("footer_contact")}</h4>
            <p className="text-[#E8DCC4]/70 leading-loose">
              hello@emberandsalt.com<br/>
              (555) 987-6543
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
