import { Link } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Portfolio() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground overflow-x-hidden">
      <header className="fixed w-full top-0 bg-background/80 backdrop-blur-xl border-b border-border z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-bricolage font-bold tracking-tight text-primary">WebCraft Studio</div>
          <nav className="hidden md:flex gap-8">
            <a href="#work" className="text-sm font-medium hover:text-primary/70 transition-colors" data-testid="nav-work">Selected Work</a>
            <a href="#gallery" className="text-sm font-medium hover:text-primary/70 transition-colors" data-testid="nav-gallery">Design Gallery</a>
            <a href="#about" className="text-sm font-medium hover:text-primary/70 transition-colors" data-testid="nav-about">Why Us</a>
          </nav>
          <a href="#contact" className="px-6 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:opacity-90 transition-opacity" data-testid="button-start">
            Start a Project
          </a>
        </div>
      </header>

      <main>
        <section className="pt-32 pb-24 md:pt-48 md:pb-32 px-6 relative">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100 via-background to-background dark:from-blue-900/20" />
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h1 className="text-5xl md:text-7xl lg:text-[6rem] font-bricolage font-bold tracking-tighter max-w-5xl leading-[1.1]">
                We build websites that make your business <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">unignorable.</span>
              </h1>
              <p className="mt-8 text-xl md:text-2xl text-muted-foreground max-w-2xl font-light leading-relaxed">
                Stop losing customers to ugly templates. We craft premium, bespoke digital experiences for ambitious local businesses.
              </p>
              <div className="mt-12 flex flex-wrap gap-4">
                <a href="#work" className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium hover:scale-105 transition-transform" data-testid="hero-button-work">
                  View Our Work
                </a>
                <a href="#contact" className="px-8 py-4 bg-secondary text-secondary-foreground rounded-full font-medium hover:bg-secondary/80 transition-colors" data-testid="hero-button-contact">
                  Get a Quote
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="work" className="py-24 md:py-32 px-6 bg-zinc-50 dark:bg-zinc-900/50">
          <div className="max-w-7xl mx-auto">
            <div className="mb-16 md:mb-24">
              <h2 className="text-4xl md:text-5xl font-bricolage font-bold tracking-tight mb-4">Featured Projects</h2>
              <p className="text-lg text-muted-foreground max-w-xl">Fully custom, high-converting websites designed specifically for your industry's needs.</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              {[
                { title: "The Grand Meridian", niche: "Luxury Hotel", link: "/hotel", img: "/images/hotel/hero.png", color: "bg-stone-200" },
                { title: "RVRB", niche: "Streetwear Brand", link: "/clothing", img: "/images/clothing/hero.png", color: "bg-zinc-950" },
                { title: "Ember & Salt", niche: "Fine Dining", link: "/restaurant", img: "/images/restaurant/hero.png", color: "bg-[#2A231C]" },
                { title: "Maison Aura", niche: "Niche Perfumery", link: "/perfume", img: "/images/perfume/hero.png", color: "bg-[#080808]" }
              ].map((project, i) => (
                <motion.div 
                  key={project.link}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className="group relative"
                >
                  <div className={`aspect-[4/3] rounded-3xl overflow-hidden ${project.color} relative shadow-xl`}>
                    {project.img && (
                      <img src={project.img} alt={project.title} className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 p-8 w-full">
                      <p className="text-white/80 text-sm font-medium uppercase tracking-wider mb-2">{project.niche}</p>
                      <h3 className="text-3xl font-bold text-white mb-4">{project.title}</h3>
                      <Link href={project.link} className="inline-flex items-center gap-2 text-white font-medium hover:gap-4 transition-all" data-testid={`link-${project.niche.replace(/\s+/g, '-').toLowerCase()}`}>
                        View Live Site <span className="text-xl">→</span>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="py-24 md:py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16 md:mb-24">
              <h2 className="text-4xl md:text-5xl font-bricolage font-bold tracking-tight mb-4">Why Choose WebCraft Studio?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">We don't just build websites; we build business assets that generate ROI.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: "Bespoke Design", desc: "No generic templates. Your brand gets a 100% custom visual identity that stands out from local competitors.", icon: "✨" },
                { title: "Lightning Fast", desc: "Built on modern technology stacks that load instantly, keeping users engaged and improving your Google rankings.", icon: "⚡" },
                { title: "Conversion Focused", desc: "Every button, form, and layout decision is engineered to turn casual visitors into paying customers.", icon: "📈" }
              ].map((feature, i) => (
                <motion.div 
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 rounded-3xl bg-card border border-border shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="text-4xl mb-6">{feature.icon}</div>
                  <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="gallery" className="py-24 md:py-32 px-6 bg-zinc-950 text-white">
          <div className="max-w-7xl mx-auto">
            <div className="mb-16 md:mb-24 text-center">
              <h2 className="text-4xl md:text-5xl font-bricolage font-bold tracking-tight mb-4 text-white">Versatility Across Industries</h2>
              <p className="text-lg text-zinc-400 max-w-2xl mx-auto">We adapt our design language to match your specific market and audience.</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {[
                { name: "Fitness & Gym", img: "/images/portfolio/gym.png" },
                { name: "Hair Salon", img: "/images/portfolio/salon.png" },
                { name: "Real Estate", img: "/images/portfolio/real-estate.png" },
                { name: "Dental Clinic", img: "/images/portfolio/dentist.png" },
              ].map((item, i) => (
                <motion.div 
                  key={item.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-zinc-900"
                >
                  {item.img && <img src={item.img} alt={item.name} className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" />}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6">
                    <p className="text-white font-medium">{item.name}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="py-24 md:py-32 px-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-50/50 dark:bg-blue-900/10 -z-10 rounded-bl-[100px]" />
          <div className="max-w-4xl mx-auto bg-card rounded-[40px] shadow-2xl border border-border p-8 md:p-16 relative z-10">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bricolage font-bold tracking-tight mb-4">Let's Build Something Great</h2>
              <p className="text-muted-foreground">Fill this out and we'll get back to you within 24 hours.</p>
            </div>
            
            <form action="https://formspree.io/f/REPLACE_WITH_ID" method="POST" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">Your Name</label>
                  <input type="text" id="name" name="name" required className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow" placeholder="John Doe" data-testid="input-name" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">Email Address</label>
                  <input type="email" id="email" name="email" required className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow" placeholder="john@example.com" data-testid="input-email" />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="business" className="text-sm font-medium">Business Name</label>
                  <input type="text" id="business" name="business" className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow" placeholder="Acme Corp" data-testid="input-business" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="type" className="text-sm font-medium">Business Type</label>
                  <select id="type" name="type" className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow" data-testid="select-type">
                    <option value="">Select an industry...</option>
                    <option value="hospitality">Hospitality / Hotel</option>
                    <option value="retail">Retail / E-commerce</option>
                    <option value="restaurant">Restaurant / Food</option>
                    <option value="services">Professional Services</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="budget" className="text-sm font-medium">Estimated Budget</label>
                <select id="budget" name="budget" className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow" data-testid="select-budget">
                  <option value="">Select a range...</option>
                  <option value="2k-5k">$2,000 - $5,000</option>
                  <option value="5k-10k">$5,000 - $10,000</option>
                  <option value="10k+">$10,000+</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">Project Details</label>
                <textarea id="message" name="message" rows={4} required className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow resize-none" placeholder="Tell us about your goals..." data-testid="input-message"></textarea>
              </div>
              
              <button type="submit" className="w-full py-4 bg-primary text-primary-foreground font-bold rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2" data-testid="button-submit">
                Submit Inquiry
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 border-t border-border bg-zinc-50 dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-xl font-bricolage font-bold text-primary">WebCraft Studio</div>
          <div className="text-sm text-muted-foreground">© {new Date().getFullYear()} WebCraft Studio. Crafting the web, pixel by pixel.</div>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">in</a>
            <a href="#" className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">tw</a>
            <a href="#" className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">ig</a>
          </div>
        </div>
      </footer>
    </div>
  );
}