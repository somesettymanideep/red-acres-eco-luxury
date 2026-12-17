import { createFileRoute } from "@tanstack/react-router";
import {
  ShieldCheck,
  Leaf,
  MapPin,
  Landmark,
  Play,
  ArrowRight,
  Instagram,
  Facebook,
  Youtube,
  Twitter,
  Mail,
  Phone,
  ChevronRight,
  Sparkles,
  ShoppingCart,
  Star,
} from "lucide-react";

import { Header } from "@/components/site/Header";
import { Counter } from "@/components/site/Counter";
import { Particles } from "@/components/site/Particles";
import { Reveal } from "@/components/site/Reveal";
import { FloatingActions } from "@/components/site/FloatingActions";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";

import logo from "@/assets/red-acres-logo.jpeg";
import heroImg from "@/assets/hero-farmland.jpg";
import aboutImg from "@/assets/sunlit-redwood-plantation.png.asset.json";
import ctaImg from "@/assets/cta-bg.jpg";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/project-4.jpg";
import p5 from "@/assets/project-5.jpg";
import p6 from "@/assets/project-6.jpg";
import pPodili from "@/assets/project-podili.jpg";
import pBatch from "@/assets/project-batchalakurapadu.jpg";
import pVelu from "@/assets/project-velugonda.jpg";
import pVinu from "@/assets/project-vinukonda.jpg";
import pPeda from "@/assets/project-pedakonduru.jpg";
import prSoap from "@/assets/product-soap.jpg";
import prTea from "@/assets/product-tea.jpg";
import prMala from "@/assets/product-japamala.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Red Acres — Red Sandalwood Farmland Ventures" },
      {
        name: "description",
        content:
          "Premium red sandalwood farmland investments. Government-approved, sustainable, and profitable green ventures across India.",
      },
      { property: "og:title", content: "Red Acres — Red Sandalwood Farmland Ventures" },
      { property: "og:description", content: "Invest in nature's most valuable legacy with premium red sandalwood farmland." },
      { property: "og:image", content: heroImg },
    ],
  }),
  component: Home,
});

const projects = [
  { name: "Podili", district: "Prakasam, Andhra Pradesh", desc: "Phase 02 plantation with thriving young red sandalwood groves.", img: pPodili },
  { name: "Batchalakurapadu", district: "Prakasam, Andhra Pradesh", desc: "Phase 03 plantation set against scenic hills with rich red soil.", img: pBatch },
  { name: "Velugonda", district: "Prakasam, Andhra Pradesh", desc: "Phase 04 — 111 Acres Venture with thriving sandalwood rows.", img: pVelu },
  { name: "Vinukonda", district: "Palnadu, Andhra Pradesh", desc: "Phase 05 — 340 Acres Venture, our largest expansive estate.", img: pVinu },
  { name: "Pedakonduru", district: "Nellore, Andhra Pradesh", desc: "Phase 06 — 115 Acres Venture with mature red sandalwood groves.", img: pPeda },
];

const products = [
  {
    name: "Red Sandal Soap",
    desc: "Handcrafted bar with pure red sandalwood powder for radiant, soothed skin.",
    img: prSoap,
    price: 349,
    mrp: 499,
    rating: 4.8,
    reviews: 214,
    badge: "Bestseller",
  },
  {
    name: "Red Sandal Tea",
    desc: "Aromatic herbal infusion that calms the senses and supports natural wellness.",
    img: prTea,
    price: 599,
    mrp: 799,
    rating: 4.7,
    reviews: 132,
    badge: "New",
  },
  {
    name: "Red Sandal Japamala",
    desc: "108 hand-strung sacred beads from heartwood, finished with a silken tassel.",
    img: prMala,
    price: 1299,
    mrp: 1799,
    rating: 4.9,
    reviews: 87,
    badge: "Sacred",
  },
];

function Home() {
  return (
    <main id="home" className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Header />
      <Hero />
      <About />
      <Projects />
      <CTASection />
      <Products />
      <Videos />
      <InstagramSection />
      <Footer />
      <FloatingActions whatsappNumber="919999999999" />
    </main>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  return (
    <section className="relative isolate min-h-[100svh] w-full overflow-hidden pt-28">
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <img
          src={heroImg}
          alt="Sunrise over a lush red sandalwood plantation"
          className="h-full w-full object-cover animate-ken-burns"
          width={1920}
          height={1080}
        />
        {/* Brand gradient overlays */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,oklch(0.97_0.018_85/0.55)_0%,oklch(0.97_0.018_85/0.15)_35%,oklch(0.32_0.11_28/0.55)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,oklch(0.78_0.11_80/0.35),transparent_55%),radial-gradient(ellipse_at_bottom_right,oklch(0.38_0.09_148/0.4),transparent_55%)]" />
      </div>

      <Particles count={20} />

      <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 pt-12 lg:pt-20">
        <div className="max-w-3xl">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-sandalwood-deep">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              Govt. Approved · Sustainable · Premium
            </span>
          </Reveal>

          <Reveal delay={120}>
            <h1 className="mt-6 font-display text-5xl font-light leading-[1.02] text-balance text-sandalwood-deep sm:text-6xl lg:text-7xl">
              Invest in <em className="font-medium italic text-gradient-sunrise animate-shimmer">Nature's</em>
              <br />
              Most Valuable Legacy
            </h1>
          </Reveal>

          <Reveal delay={220}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-earth/90">
              Own a slice of India's most prized red sandalwood farmland. Sustainable, secure, and
              cultivated with generations of care — your green investment, growing quietly into a
              lasting legacy.
            </p>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[image:var(--gradient-sunrise)] px-7 py-3.5 text-sm font-semibold text-cream shadow-glow transition-transform hover:-translate-y-0.5"
              >
                <span className="absolute inset-0 -translate-x-full bg-[image:var(--gradient-leaf)] transition-transform duration-500 group-hover:translate-x-0" />
                <span className="relative">Explore Projects</span>
                <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#videos"
                className="group inline-flex items-center gap-3 rounded-full glass px-6 py-3 text-sm font-semibold text-sandalwood-deep transition-all hover:shadow-soft"
              >
                <span className="relative grid h-9 w-9 place-items-center rounded-full bg-sandalwood text-cream animate-pulse-glow">
                  <Play className="h-4 w-4 translate-x-[1px] fill-cream" />
                </span>
                Watch Video
              </a>
            </div>
          </Reveal>
        </div>

        {/* Floating stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: "Acres Developed", to: 1250, suffix: "+" },
            { label: "Happy Investors", to: 3400, suffix: "+" },
            { label: "Years of Trust", to: 18, suffix: "" },
          ].map((s, i) => (
            <Reveal key={s.label} delay={400 + i * 120}>
              <div className="gradient-border group relative flex items-center justify-between rounded-2xl glass px-6 py-5 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-elevated">
                <div>
                  <div className="font-display text-4xl font-medium text-sandalwood-deep">
                    <Counter to={s.to} suffix={s.suffix} />
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-[0.18em] text-earth/80">{s.label}</div>
                </div>
                <Leaf className="h-7 w-7 text-leaf-deep transition-transform duration-500 group-hover:rotate-12" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- ABOUT ---------------- */
function About() {
  const features = [
    { icon: Landmark, title: "Government Approved", desc: "Fully compliant titles and approvals." },
    { icon: ShieldCheck, title: "Secure Investment", desc: "Transparent ownership, registered deeds." },
    { icon: Leaf, title: "Sustainable Farming", desc: "Organic practices, zero-pesticide groves." },
    { icon: MapPin, title: "Premium Locations", desc: "Hand-picked plots in high-growth corridors." },
  ];

  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        <Reveal>
          <div className="relative">
            <div className="gradient-border overflow-hidden rounded-[2rem] shadow-elevated">
              <img
                src={aboutImg.url}
                alt="Sunlit plantation rows beside rich red sandalwood logs"
                width={1086}
                height={1448}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition-transform duration-[1.2s] hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-8 -right-4 hidden w-56 rounded-2xl glass p-5 shadow-soft sm:block">
              <div className="font-display text-3xl text-sandalwood-deep">
                <Counter to={100} suffix="%" />
              </div>
              <div className="mt-1 text-xs uppercase tracking-[0.18em] text-earth/80">
                Organic & Sustainable
              </div>
            </div>
            <div className="absolute -top-6 -left-4 hidden h-24 w-24 rounded-full bg-[image:var(--gradient-sunrise)] opacity-80 blur-2xl sm:block" />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-sandalwood">
              About Red Acres
            </span>
            <h2 className="mt-4 font-display text-4xl font-light text-sandalwood-deep sm:text-5xl">
              Where heritage soil meets <em className="italic text-leaf-deep">honest growth.</em>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-earth/90">
              Red Acres curates premium red sandalwood farmland across India's most fertile
              corridors. We pair time-honored cultivation with modern agronomy and ironclad legal
              structuring — so your investment grows quietly, beautifully, and for generations.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 100}>
                <div className="group rounded-2xl bg-card p-5 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-elevated">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[image:var(--gradient-sunrise)] text-cream transition-transform duration-500 group-hover:rotate-6">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg text-sandalwood-deep">{f.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- PROJECTS ---------------- */
function Projects() {
  return (
    <section id="projects" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-sandalwood">
              Our Projects
            </span>
            <h2 className="mt-4 font-display text-4xl font-light text-sandalwood-deep sm:text-5xl">
              Hand-picked acres, ready to <em className="italic text-leaf-deep">flourish.</em>
            </h2>
            <p className="mt-5 text-earth/80">
              Six signature ventures across India's richest red-soil belts — each chosen for
              climate, security, and long-term growth potential.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={i * 80}>
              <article className="group gradient-border relative flex h-full flex-col overflow-hidden rounded-3xl bg-card shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-elevated">
                <div className="relative overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.name}
                    width={1024}
                    height={768}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-2xl font-medium text-sandalwood-deep">
                      {p.name}
                    </h3>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-sandalwood/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-sandalwood-deep">
                      <MapPin className="h-3 w-3 text-gold" />
                      {p.district.split(",")[1]?.trim() ?? "India"}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-earth/80">{p.district}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                  <div className="mt-6 flex gap-3">
                    <button className="group/btn inline-flex items-center gap-2 rounded-full bg-sandalwood px-4 py-2 text-xs font-semibold text-cream transition-all hover:bg-sandalwood-deep">
                      <Play className="h-3.5 w-3.5 fill-cream" />
                      Watch Video
                    </button>
                    <button className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold text-sandalwood-deep transition-all hover:border-sandalwood hover:text-sandalwood">
                      <MapPin className="h-3.5 w-3.5" />
                      Location
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CTA ---------------- */
function CTASection() {
  return (
    <section className="relative isolate overflow-hidden py-32">
      <div className="absolute inset-0 -z-10">
        <img src={ctaImg} alt="" aria-hidden width={1920} height={1080} loading="lazy" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute -left-32 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full bg-[image:var(--gradient-sunrise)] opacity-30 blur-3xl animate-pulse-glow" />
        <div className="absolute -right-32 bottom-0 h-[24rem] w-[24rem] rounded-full bg-leaf opacity-25 blur-3xl" />
      </div>

      <div className="mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full glass-dark px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-cream/90">
            <Leaf className="h-3.5 w-3.5 text-gold" />
            Limited Plots Available
          </span>
          <h2 className="mt-6 font-display text-4xl font-light leading-tight text-cream sm:text-6xl">
            Start Your Green Investment <em className="italic text-gradient-sunrise animate-shimmer">Journey</em> Today
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base text-cream/80">
            Walk the soil. Meet our agronomists. See the growth that's been quietly compounding for decades.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-sunrise)] px-7 py-3.5 text-sm font-semibold text-cream shadow-glow transition-transform hover:-translate-y-0.5"
            >
              Book Site Visit
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full glass-dark px-6 py-3.5 text-sm font-semibold text-cream transition-all hover:bg-cream/10"
            >
              Contact Us
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- PRODUCTS ---------------- */
function Products() {
  return (
    <section id="products" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-sandalwood">Our Products</span>
            <h2 className="mt-4 font-display text-4xl font-light text-sandalwood-deep sm:text-5xl">
              Crafted from the <em className="italic text-leaf-deep">grove</em>, kept for generations.
            </h2>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => {
            const off = Math.round(((p.mrp - p.price) / p.mrp) * 100);
            return (
              <Reveal key={p.name} delay={i * 80}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-card shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-elevated">
                  <div className="relative overflow-hidden bg-secondary">
                    <img
                      src={p.img}
                      alt={p.name}
                      width={1024}
                      height={1024}
                      loading="lazy"
                      className="aspect-square w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-[image:var(--gradient-sunrise)] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cream shadow-soft">
                      {p.badge}
                    </span>
                    <span className="absolute right-4 top-4 rounded-full bg-leaf-deep px-2.5 py-1 text-[11px] font-bold text-cream shadow-soft">
                      -{off}%
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-1.5 text-xs text-earth/80">
                      <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                      <span className="font-semibold text-sandalwood-deep">{p.rating}</span>
                      <span className="text-muted-foreground">({p.reviews})</span>
                    </div>
                    <h3 className="mt-2 font-display text-xl text-sandalwood-deep">{p.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="font-display text-2xl font-medium text-sandalwood-deep">
                        ₹{p.price.toLocaleString("en-IN")}
                      </span>
                      <span className="text-sm text-muted-foreground line-through">
                        ₹{p.mrp.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="mt-5 flex flex-1 items-end gap-3">
                      <button className="group/btn inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[image:var(--gradient-sunrise)] px-4 py-2.5 text-sm font-semibold text-cream shadow-glow transition-transform hover:-translate-y-0.5">
                        <ShoppingCart className="h-4 w-4" />
                        Add to Cart
                      </button>
                      <button
                        aria-label="Buy Now"
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-border bg-background px-4 py-2.5 text-sm font-semibold text-sandalwood-deep transition-all hover:border-sandalwood hover:text-sandalwood"
                      >
                        Buy
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- VIDEOS ---------------- */
function Videos() {
  const thumbs = [p2, p4, p5, p3];
  return (
    <section id="videos" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-sandalwood">Videos</span>
            <h2 className="mt-4 font-display text-4xl font-light text-sandalwood-deep sm:text-5xl">
              Explore Our Ventures Through <em className="italic text-leaf-deep">Videos</em>
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <div className="group relative overflow-hidden rounded-3xl shadow-elevated gradient-border">
              <img
                src={p2}
                alt="Featured project film"
                width={1024}
                height={768}
                loading="lazy"
                className="aspect-video w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sandalwood-deep/80 via-sandalwood-deep/10 to-transparent" />
              <button className="absolute inset-0 grid place-items-center" aria-label="Play featured video">
                <span className="relative grid h-20 w-20 place-items-center rounded-full bg-cream/95 text-sandalwood shadow-glow animate-pulse-glow transition-transform group-hover:scale-110">
                  <Play className="h-8 w-8 translate-x-[2px] fill-sandalwood" />
                </span>
              </button>
              <div className="absolute bottom-6 left-6 right-6 text-cream">
                <div className="text-xs uppercase tracking-[0.22em] text-gold">Featured Film</div>
                <h3 className="mt-1 font-display text-2xl">Inside the Chittoor Highlands</h3>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
            {thumbs.map((t, i) => (
              <Reveal key={i} delay={i * 100}>
                <button className="group relative block w-full overflow-hidden rounded-2xl shadow-soft transition-all hover:-translate-y-1 hover:shadow-elevated">
                  <img
                    src={t}
                    alt=""
                    width={1024}
                    height={768}
                    loading="lazy"
                    className="aspect-video w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sandalwood-deep/75 to-transparent" />
                  <span className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full glass-dark text-cream transition-transform group-hover:scale-110">
                    <Play className="h-4 w-4 translate-x-[1px] fill-cream" />
                  </span>
                  <span className="absolute bottom-3 left-3 text-sm font-medium text-cream">
                    Tour {i + 1} · Drone walkthrough
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- INSTAGRAM ---------------- */
function InstagramSection() {
  const tiles = [p1, prSoap, p3, prMala, p5, prTea, p4, prSoap, p6];
  return (
    <section id="gallery" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-sandalwood">@redacres</span>
            <h2 className="mt-4 font-display text-4xl font-light text-sandalwood-deep sm:text-5xl">
              Follow Our <em className="italic text-leaf-deep">Journey</em>
            </h2>
          </div>
        </Reveal>

        <Reveal>
          <Carousel
            opts={{ align: "start", loop: true }}
            className="mt-12"
          >
            <CarouselContent className="-ml-4">
              {tiles.map((t, i) => (
                <CarouselItem
                  key={i}
                  className="pl-4 basis-[78%] sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5"
                >
                  <a
                    href="#"
                    className="group relative block aspect-square overflow-hidden rounded-2xl shadow-soft"
                  >
                    <img
                      src={t}
                      alt="Instagram post"
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                    />
                    <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-sandalwood/80 to-leaf-deep/70 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      <Instagram className="h-7 w-7 text-cream transition-transform duration-500 group-hover:scale-125" />
                    </div>
                  </a>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2 sm:-left-4 bg-cream/90 text-sandalwood-deep border-gold/40 hover:bg-cream" />
            <CarouselNext className="right-2 sm:-right-4 bg-cream/90 text-sandalwood-deep border-gold/40 hover:bg-cream" />
          </Carousel>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- FOOTER ---------------- */
function Footer() {
  return (
    <footer id="contact" className="relative mt-12 overflow-hidden bg-[image:var(--gradient-bark)] text-cream">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
      <div className="absolute -top-1 inset-x-0 h-24 bg-[radial-gradient(ellipse_at_top,oklch(0.78_0.11_80/0.35),transparent_70%)]" />

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-12 w-12 overflow-hidden rounded-full ring-1 ring-gold/40">
              <img src={logo} alt="Red Acres logo" className="h-full w-full object-cover" />
            </span>
            <div>
              <div className="font-display text-xl">red acres<span className="text-gold">.com</span></div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-cream/70">Red Sandalwood Farmland</div>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/75">
            Premium farmland ventures in red sandalwood, cultivated sustainably and structured for
            generational wealth across India.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Youtube, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 text-cream/85 transition-all hover:-translate-y-0.5 hover:border-gold hover:text-gold"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <FooterCol title="Quick Links" links={["Home", "About", "Projects", "Products", "Videos"]} />
        <FooterCol
          title="Projects"
          links={projects.slice(0, 5).map((p) => p.name)}
        />

        <div className="lg:col-span-3">
          <h4 className="font-display text-lg text-cream">Stay in the grove</h4>
          <p className="mt-2 text-sm text-cream/70">Quarterly insights on sandalwood markets & launches.</p>
          <form className="mt-5 flex overflow-hidden rounded-full border border-cream/15 bg-cream/5 p-1 backdrop-blur" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              required
              placeholder="you@example.com"
              className="flex-1 bg-transparent px-4 py-2 text-sm text-cream placeholder:text-cream/50 focus:outline-none"
            />
            <button className="rounded-full bg-[image:var(--gradient-sunrise)] px-4 py-2 text-xs font-semibold text-cream transition-transform hover:-translate-y-0.5">
              Subscribe
            </button>
          </form>
          <ul className="mt-7 space-y-2 text-sm text-cream/80">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-gold" /> hello@redacers.com
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-gold" /> +91 98765 43210
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 text-gold" /> Hyderabad · Bengaluru · Chennai
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-cream/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Red Acres. All rights reserved.</p>
          <p className="flex items-center gap-2">
            Crafted with <Leaf className="h-3.5 w-3.5 text-leaf" /> for a greener tomorrow.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div className="lg:col-span-2">
      <h4 className="font-display text-lg text-cream">{title}</h4>
      <ul className="mt-4 space-y-2 text-sm">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="group inline-flex items-center gap-1 text-cream/75 transition-colors hover:text-gold">
              <span className="h-px w-3 bg-gold/60 transition-all group-hover:w-5" />
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
