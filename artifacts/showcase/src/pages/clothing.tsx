import { Link } from "wouter";
import { motion } from "framer-motion";

export default function Clothing() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-sans" style={{ fontFamily: "var(--font-syne)" }}>
      <header className="fixed w-full top-0 z-50 p-6 mix-blend-difference">
        <div className="flex justify-between items-center">
          <div className="text-3xl font-bold tracking-tighter">RVRB</div>
          <nav className="hidden md:flex gap-8 text-sm font-bold tracking-widest uppercase">
            <a href="#new" className="hover:underline underline-offset-8">New</a>
            <a href="#dna" className="hover:underline underline-offset-8">DNA</a>
            <a href="#collection" className="hover:underline underline-offset-8">Collection</a>
          </nav>
          <div className="flex gap-6 items-center">
            <button className="text-sm font-bold tracking-widest uppercase hover:underline underline-offset-8">Cart [0]</button>
            <Link href="/" className="text-sm border border-white px-4 py-2 uppercase font-bold tracking-widest hover:bg-white hover:text-black transition-colors" data-testid="link-portfolio">
              Exit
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
              New Noise
            </motion.h1>
            <div className="mt-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-t border-white/20 pt-8 text-sm uppercase tracking-widest font-bold">
              <p className="max-w-md text-white/70">Engineered for the concrete jungle. High-performance streetwear built for those who refuse to stay quiet.</p>
              <button className="bg-white text-black px-8 py-4 hover:bg-white/90 transition-colors">Shop Collection 004</button>
            </div>
          </div>
        </section>

        <section id="new" className="py-24 px-6 md:px-12 bg-zinc-950">
          <div className="flex justify-between items-end mb-16">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase">Drop 004</h2>
            <button className="text-sm uppercase tracking-widest font-bold border-b border-white pb-1">View All</button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {[
              { id: 1, name: "Oversized Heavyweight Hoodie", price: "$145", img: "/images/clothing/product-1.png" },
              { id: 2, name: "Tactical Cargo Pants", price: "$185" },
              { id: 3, name: "Distressed Graphic Tee", price: "$65" },
              { id: 4, name: "Nylon Utility Vest", price: "$120" },
              { id: 5, name: "Signature Beanie", price: "$45" },
              { id: 6, name: "Puffer Jacket V2", price: "$280" }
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
                    <span className="bg-white text-black px-6 py-3 font-bold uppercase tracking-widest text-xs">Quick Add</span>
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
              Not another mall brand.
            </motion.h2>
            <p className="text-xl md:text-3xl leading-snug text-white/60 font-medium">
              RVRB was born in the underground. We design for the restless, the creatives, and the rule-breakers. Every piece is cut, sewn, and finished with obsessive attention to detail. No compromises.
            </p>
          </div>
        </section>

        <section className="py-24 px-6 md:px-12 border-t border-white/10 flex flex-col md:flex-row gap-12 items-center justify-between">
          <div className="max-w-xl">
            <h2 className="text-5xl font-bold tracking-tighter uppercase mb-6">Join the Noise</h2>
            <p className="text-white/60 mb-8 font-medium">Get early access to limited drops, exclusive events, and community perks. We don't spam.</p>
            <form className="flex w-full" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="ENTER YOUR EMAIL" className="bg-transparent border border-white/30 px-6 py-4 outline-none focus:border-white transition-colors w-full uppercase tracking-widest text-sm font-bold" />
              <button className="bg-white text-black px-8 font-bold uppercase tracking-widest text-sm whitespace-nowrap hover:bg-zinc-200 transition-colors">Sign Up</button>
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
        <p>© {new Date().getFullYear()} RVRB Worldwide. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0 justify-center">
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Returns</a>
        </div>
      </footer>
    </div>
  );
}