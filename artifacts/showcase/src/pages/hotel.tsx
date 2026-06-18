import { Link } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hotel() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div className="min-h-screen bg-[#fcfbf9] text-[#2c2a28]" style={{ fontFamily: "var(--font-playfair)" }}>
      <header className="fixed w-full top-0 z-50 py-6 px-8 flex justify-between items-center bg-[#fcfbf9]/90 backdrop-blur-md border-b border-[#2c2a28]/10">
        <Link href="/" className="text-xs tracking-[0.2em] uppercase font-sans hover:opacity-60 transition-opacity" data-testid="link-portfolio">
          ← Back to Portfolio
        </Link>
        <div className="text-2xl italic tracking-wider">The Grand Meridian</div>
        <button className="px-6 py-2 border border-[#2c2a28] text-xs tracking-[0.1em] uppercase font-sans hover:bg-[#2c2a28] hover:text-white transition-colors" data-testid="button-book">
          Book Now
        </button>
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
              A Haven <br/><span className="italic font-light">by the Sea</span>
            </h1>
            <p className="mt-8 font-sans text-sm tracking-[0.3em] uppercase">Est. 1924 • Coastal Europe</p>
          </motion.div>
        </section>

        <section className="py-32 px-8 max-w-4xl mx-auto text-center">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-2xl md:text-4xl leading-relaxed font-light"
          >
            Where time slows down. Discover a sanctuary of unhurried luxury, nestled between historic cobblestones and the azure coast. We invite you to experience hospitality as an art form.
          </motion.p>
        </section>

        <section className="py-24 px-8 bg-[#f5f3ef]">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-5xl mb-16 text-center italic">Rooms & Suites</h2>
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
                <h3 className="text-2xl mb-2">The Ocean Suite</h3>
                <p className="text-[#2c2a28]/70 font-sans text-sm leading-relaxed mb-4">Panoramic views of the Mediterranean, marble bath, and private terrace.</p>
                <span className="font-sans text-xs tracking-widest uppercase border-b border-[#2c2a28]">Discover</span>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-sm mb-6 bg-[#e8e4db]"></div>
                <h3 className="text-2xl mb-2">The Heritage Room</h3>
                <p className="text-[#2c2a28]/70 font-sans text-sm leading-relaxed mb-4">Original 1920s moldings, rich textiles, and views of the historic courtyard.</p>
                <span className="font-sans text-xs tracking-widest uppercase border-b border-[#2c2a28]">Discover</span>
              </motion.div>
            </div>
          </div>
        </section>
        
        <section className="py-32 px-8">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl mb-8 italic">Amenities</h2>
              <ul className="space-y-8 font-sans text-sm tracking-wide">
                <li className="flex flex-col gap-2">
                  <span className="text-lg font-serif">The Meridian Spa</span>
                  <span className="text-[#2c2a28]/70 leading-relaxed">Ancient wellness traditions reimagined in a modern sanctuary of stone and water.</span>
                </li>
                <li className="flex flex-col gap-2">
                  <span className="text-lg font-serif">Courtyard Dining</span>
                  <span className="text-[#2c2a28]/70 leading-relaxed">Locally sourced ingredients served under century-old olive trees.</span>
                </li>
                <li className="flex flex-col gap-2">
                  <span className="text-lg font-serif">Private Concierge</span>
                  <span className="text-[#2c2a28]/70 leading-relaxed">Curated local experiences, from private yacht charters to secret vineyard tours.</span>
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
            "A revelation. The Grand Meridian doesn't just offer a place to sleep, but a place to dream. Impeccable service and breathtaking design."
          </h2>
          <p className="font-sans text-xs tracking-[0.2em] uppercase">— The European Times</p>
        </section>
      </main>

      <footer className="bg-[#1a1918] text-[#fcfbf9] py-20 px-8 font-sans text-sm">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h3 className="font-serif text-3xl italic mb-6">The Grand Meridian</h3>
            <p className="text-white/60 max-w-sm">A luxury destination on the European coast, offering unparalleled elegance and serenity.</p>
          </div>
          <div>
            <h4 className="tracking-widest uppercase mb-6 text-xs text-white/40">Contact</h4>
            <ul className="space-y-4 text-white/80">
              <li>123 Coastal Promenade</li>
              <li>Riviera, Europe 45000</li>
              <li>+1 (555) 123-4567</li>
              <li>reservations@grandmeridian.com</li>
            </ul>
          </div>
          <div>
            <h4 className="tracking-widest uppercase mb-6 text-xs text-white/40">Connect</h4>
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