import { Link } from "wouter";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export default function Clothing() {
  const { t, lang, dir } = useLanguage();

  return (
    <div dir={dir} className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-sans" style={{ fontFamily: lang === "ar" ? "'Cairo', sans-serif" : "var(--font-syne)" }}>
      <header className="fixed w-full top-0 z-50 p-6 mix-blend-difference">
        <div className="flex justify-between items-center">
          <div className="text-3xl font-bold tracking-tighter">RVRB</div>
          <nav className="hidden md:flex gap-8 text-sm font-bold tracking-widest uppercase">
            <a href="#new" className="hover:underline underline-offset-8">{t("nav_new")}</a>
            <a href="#dna" className="hover:underline underline-offset-8">{t("nav_dna")}</a>
            <a href="#collection" className="hover:underline underline-offset-8">{t("nav_collection")}</a>
          </nav>
          <div className="flex gap-6 items-center">
            <LanguageSwitcher variant="dark" />
            <button className="text-sm font-bold tracking-widest uppercase hover:underline underline-offset-8">{t("cart")}</button>
            <Link href="/" className="text-sm border border-white px-4 py-2 uppercase font-bold tracking-widest hover:bg-white hover:text-black transition-colors" data-testid="link-portfolio">
              {t("exit")}
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="h-[100dvh] flex items-end p-6 md:p-12 relative overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img src="/images/clothing/hero.png" alt="RVRB Editorial" className="w-full h-full object-cover opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          </div>
          <div className="w-full z-10 relative">
            <motion.h1 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-[15vw] leading-[0.85] font-bold tracking-tighter uppercase"
            >
              {t("hero_headline")}
            </motion.h1>
            <div className="mt-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-t border-white/20 pt-8 text-sm uppercase tracking-widest font-bold">
              <p className="max-w-md text-white/70">{t("hero_desc")}</p>
              <button className="bg-white text-black px-8 py-4 hover:bg-white/90 transition-colors">{t("shop_btn")}</button>
            </div>
          </div>
        </section>

        <section id="new" className="py-24 px-6 md:px-12 bg-zinc-950">
          <div className="flex justify-between items-end mb-16">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase">{t("drop_title")}</h2>
            <button className="text-sm uppercase tracking-widest font-bold border-b border-white pb-1">{t("view_all")}</button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {[
              { id: 1, name: t("prod1"), price: "$145", img: "/images/clothing/product-1.png" },
              { id: 2, name: t("prod2"), price: "$185" },
              { id: 3, name: t("prod3"), price: "$65" },
              { id: 4, name: t("prod4"), price: "$120" },
              { id: 5, name: t("prod5"), price: "$45" },
              { id: 6, name: t("prod6"), price: "$280" }
            ].map((product) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="aspect-[3/4] bg-zinc-900 mb-6 overflow-hidden relative">
                  {product.img && <img src={product.img} alt={product.name} className="w-full h-full object-cover" />}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white text-black px-6 py-3 font-bold uppercase tracking-widest text-xs">{t("quick_add")}</span>
                  </div>
                </div>
                <div className="flex justify-between items-start font-bold uppercase text-sm tracking-wide">
                  <h3 className="max-w-[70%]">{product.name}</h3>
                  <span>{product.price}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="dna" className="py-32 px-6 md:px-12 bg-black">
          <div className="max-w-5xl mx-auto text-center">
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl lg:text-8xl font-bold tracking-tighter uppercase mb-12"
            >
              {t("dna_headline")}
            </motion.h2>
            <p className="text-xl md:text-3xl leading-snug text-white/60 font-medium">
              {t("dna_text")}
            </p>
          </div>
        </section>

        <section className="py-24 px-6 md:px-12 border-t border-white/10 flex flex-col md:flex-row gap-12 items-center justify-between">
          <div className="max-w-xl">
            <h2 className="text-5xl font-bold tracking-tighter uppercase mb-6">{t("community_title")}</h2>
            <p className="text-white/60 mb-8 font-medium">{t("community_text")}</p>
            <form className="flex w-full" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder={t("email_placeholder")} className="bg-transparent border border-white/30 px-6 py-4 outline-none focus:border-white transition-colors w-full uppercase tracking-widest text-sm font-bold" />
              <button className="bg-white text-black px-8 font-bold uppercase tracking-widest text-sm whitespace-nowrap hover:bg-zinc-200 transition-colors">{t("signup_btn")}</button>
            </form>
          </div>
          <div className="flex gap-6 text-3xl font-bold uppercase tracking-tighter">
            <a href="#" className="hover:text-white/50 transition-colors">IG</a>
            <a href="#" className="hover:text-white/50 transition-colors">TT</a>
            <a href="#" className="hover:text-white/50 transition-colors">X</a>
          </div>
        </section>
      </main>
      
      <footer className="py-8 px-6 md:px-12 text-center md:text-left border-t border-white/10 text-xs font-bold uppercase tracking-widest text-white/40 flex flex-col md:flex-row justify-between">
        <p>© {new Date().getFullYear()} {t("footer_rights")}</p>
        <div className="flex gap-6 mt-4 md:mt-0 justify-center">
          <a href="#" className="hover:text-white transition-colors">{t("terms")}</a>
          <a href="#" className="hover:text-white transition-colors">{t("privacy")}</a>
          <a href="#" className="hover:text-white transition-colors">{t("returns")}</a>
        </div>
      </footer>
    </div>
  );
}
