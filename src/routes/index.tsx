import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Flower2,
  Gift,
  Heart,
  Sparkles,
  Truck,
  ShieldCheck,
  Star,
  ShoppingBag,
  ArrowRight,
  Ribbon,
  HandHeart,
  PackageCheck,
} from "lucide-react";

import heroBouquet from "@/assets/hero-bouquet.jpg";
import catHairband from "@/assets/cat-hairband.jpg";
import catChocolate from "@/assets/cat-chocolate.jpg";
import catBridal from "@/assets/cat-bridal.jpg";
import catHamper from "@/assets/cat-hamper.jpg";
import catCard from "@/assets/cat-card.jpg";
import catResin from "@/assets/cat-resin.jpg";
import story from "@/assets/story.jpg";

import { useStore } from "@/lib/store";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DKN — Handmade Boutique Crafts, Bouquets & Gifts" },
      {
        name: "description",
        content:
          "Shop DKN premium handmade bouquets, hair accessories, personalized gifts and wedding florals. Made with love, delivered beautifully.",
      },
      { property: "og:title", content: "DKN — Handmade Boutique Crafts" },
      {
        property: "og:description",
        content: "DKN elegant handmade bouquets, hair accessories & personalized gifts.",
      },
    ],
  }),
  component: Home,
});

const categories = [
  { name: "Hair Accessories", tag: "42 pieces", img: catHairband },
  { name: "Bridal Bouquets", tag: "Wedding", img: catBridal },
  { name: "Chocolate Bouquets", tag: "Best seller", img: catChocolate },
  { name: "Gift Hampers", tag: "Personalized", img: catHamper },
  { name: "Greeting Cards", tag: "Handmade", img: catCard },
  { name: "Resin & Keychains", tag: "New in", img: catResin },
];

const featured = [
  {
    id: "prod-1",
    name: "Blush Rose Satin Bouquet",
    price: 1899,
    was: 2299,
    badge: "Best Seller",
    img: heroBouquet,
    category: "Bridal Bouquets",
  },
  {
    id: "prod-2",
    name: "Peach Ribbon Hair Band",
    price: 549,
    was: 699,
    badge: "New Arrival",
    img: catHairband,
    category: "Hair Accessories",
  },
  {
    id: "prod-3",
    name: "Ivory & Gold Bridal Posy",
    price: 3499,
    was: null as number | null,
    badge: "Limited",
    img: catBridal,
    category: "Bridal Bouquets",
  },
  {
    id: "prod-4",
    name: "Cocoa Bloom Chocolate Bouquet",
    price: 1299,
    was: 1499,
    badge: "Trending",
    img: catChocolate,
    category: "Chocolate Bouquets",
  },
];

const collections = [
  { name: "Wedding", hue: "from-primary/10 to-gold/10" },
  { name: "Birthday", hue: "from-lavender/30 to-blush" },
  { name: "Anniversary", hue: "from-primary/15 to-blush" },
  { name: "Baby Shower", hue: "from-blush to-lavender/20" },
  { name: "Valentine", hue: "from-primary/20 to-gold/10" },
  { name: "Diwali", hue: "from-gold/15 to-primary/10" },
];

const trust = [
  { icon: HandHeart, label: "100% Handmade" },
  { icon: Sparkles, label: "Premium Materials" },
  { icon: Ribbon, label: "Custom Orders" },
  { icon: ShieldCheck, label: "Secure Payments" },
  { icon: Truck, label: "Fast Delivery" },
  { icon: PackageCheck, label: "Gift Packaging" },
];

const testimonials = [
  {
    name: "Ananya R.",
    role: "Bride",
    quote:
      "My DKN bridal bouquet was breathtaking — every ribbon rose felt intentional. Guests kept asking where it was from.",
  },
  {
    name: "Priya M.",
    role: "Gift buyer",
    quote:
      "Ordered a personalized hamper for my mom's birthday. The DKN packaging alone made her tear up. Absolute boutique quality.",
  },
  {
    name: "Sneha K.",
    role: "Event planner",
    quote:
      "I've sourced from many artisans — DKN is my go-to for polish, punctuality and that handmade soul.",
  },
];

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Hero />
      <Marquee />
      <Categories />
      <Featured />
      <Collections />
      <Story />
      <Trust />
      <Testimonials />
      <Newsletter />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-boutique py-12 md:py-20">
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/80 px-3 py-1 text-xs font-medium text-primary shadow-xs">
            <Sparkles className="h-3.5 w-3.5" /> DKN Artisan Boutique · 2026 Collection
          </span>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
            Handcrafted by{" "}
            <span className="text-primary tracking-wider uppercase font-sans font-extrabold">
              DKN
            </span>
            , wrapped in petals.
          </h1>

          <p className="max-w-lg text-sm sm:text-base text-muted-foreground leading-relaxed">
            DKN satin ribbon florals, bridal posies, chocolate bouquets, and personalized gifts —
            crafted by hand in small, thoughtful batches.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link to="/shop">
              <Button
                size="lg"
                className="rounded-full px-6 text-xs font-semibold shadow-boutique gap-2"
              >
                Explore Catalog <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/account">
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-6 text-xs font-semibold border-primary/30 gap-2"
              >
                <Gift className="h-4 w-4 text-primary" /> Request Custom Gift
              </Button>
            </Link>
          </div>

          <dl className="grid grid-cols-3 gap-4 border-t border-border pt-6 max-w-md">
            <div>
              <dt className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">
                Clients
              </dt>
              <dd className="mt-0.5 font-display text-xl font-bold text-foreground">12k+</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">
                Crafts
              </dt>
              <dd className="mt-0.5 font-display text-xl font-bold text-foreground">450+</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">
                Rating
              </dt>
              <dd className="mt-0.5 flex items-center gap-1 font-display text-xl font-bold text-foreground">
                4.9
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative">
          <Link to="/product/$productId" params={{ productId: "prod-1" }}>
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl shadow-boutique border border-white/60 group">
              <img
                src={heroBouquet}
                alt="Handmade DKN blush bouquet"
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/30 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl bg-white/90 p-3.5 backdrop-blur shadow-sm">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">
                    DKN Bestseller Bouquet
                  </p>
                  <p className="font-display text-base font-bold text-slate-900 leading-tight">
                    Blush Rose Satin Bouquet
                  </p>
                </div>
                <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                  ₹1,899
                </span>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [
    "DKN Satin Ribbon Bouquets",
    "DKN Bridal Accessories",
    "DKN Chocolate Flowers",
    "DKN Custom Gifts",
    "DKN Preserved Keepsakes",
    "DKN Greeting Cards",
  ];
  return (
    <div className="overflow-hidden border-y border-border bg-card py-2.5">
      <div className="flex animate-marquee whitespace-nowrap">
        {Array.from({ length: 4 })
          .flatMap(() => items)
          .map((item, i) => (
            <span
              key={i}
              className="mx-6 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground"
            >
              <Sparkles className="h-3 w-3 text-primary shrink-0" /> {item}
            </span>
          ))}
      </div>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: React.ReactNode;
  desc?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center space-y-1.5">
      <span className="text-[11px] font-semibold uppercase tracking-widest text-primary">
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">{title}</h2>
      {desc && <p className="text-muted-foreground text-xs sm:text-sm">{desc}</p>}
    </div>
  );
}

function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="DKN Categories"
        title={
          <>
            Handcrafted <em className="italic text-primary font-serif">edits</em>
          </>
        }
        desc="From bridal posies to hair ribbons and chocolate bouquets."
      />

      <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-6">
        {categories.map((c) => (
          <Link
            key={c.name}
            to="/shop"
            className="group relative overflow-hidden rounded-2xl bg-card border border-border transition-all hover:-translate-y-1 hover:shadow-boutique"
          >
            <div className="aspect-[4/5] overflow-hidden bg-muted">
              <img
                src={c.img}
                alt={c.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-3 text-left">
              <p className="text-[9px] uppercase tracking-widest text-white/80 font-medium">
                {c.tag}
              </p>
              <p className="font-display text-sm font-bold text-white leading-tight">{c.name}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Featured() {
  const { wishlist, store, products } = useStore();

  return (
    <section className="bg-muted/30 py-16 border-y border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-widest text-primary">
              DKN Bestsellers
            </span>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold">
              Loved by our <em className="italic text-primary font-serif font-bold">community</em>
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
          >
            View All Catalog & Filter <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((p) => {
            const isWishlisted = wishlist.includes(p.id);
            const pStore = products.find((prod) => prod.id === p.id) || products[0];

            return (
              <article
                key={p.name}
                className="group flex flex-col overflow-hidden rounded-2xl bg-card border border-border transition-all hover:-translate-y-1 hover:shadow-boutique justify-between"
              >
                <div className="relative aspect-square overflow-hidden bg-muted">
                  <img
                    src={p.img}
                    alt={p.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-primary backdrop-blur shadow-xs">
                    {p.badge}
                  </span>
                  <button
                    onClick={() => {
                      store.toggleWishlist(p.id);
                      toast(isWishlisted ? "Removed from wishlist" : "Added to wishlist");
                    }}
                    className={`absolute right-2.5 top-2.5 grid h-8 w-8 place-items-center rounded-full bg-white/90 transition-colors shadow-xs ${
                      isWishlisted
                        ? "text-primary fill-primary"
                        : "text-foreground/70 hover:text-primary"
                    }`}
                  >
                    <Heart
                      className={`h-3.5 w-3.5 ${isWishlisted ? "fill-primary text-primary" : ""}`}
                    />
                  </button>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                  <div>
                    <div className="flex items-center gap-1 text-amber-500 text-xs mb-1">
                      <Star className="h-3 w-3 fill-amber-400" />
                      <span className="font-medium text-foreground">4.9</span>
                    </div>
                    <Link
                      to="/product/$productId"
                      params={{ productId: p.id }}
                      className="hover:text-primary transition-colors"
                    >
                      <h3 className="font-semibold text-foreground text-sm line-clamp-1">
                        {p.name}
                      </h3>
                    </Link>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-border/50">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-bold text-foreground text-base">
                        ₹{p.price.toLocaleString()}
                      </span>
                      {p.was && (
                        <span className="text-xs text-muted-foreground line-through">
                          ₹{p.was.toLocaleString()}
                        </span>
                      )}
                    </div>
                    <Button
                      size="sm"
                      onClick={() => {
                        store.addToCart({ product: pStore, quantity: 1 });
                        toast.success(`Added ${p.name} to cart!`);
                      }}
                      className="rounded-xl px-3 h-8 text-xs font-medium gap-1"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" /> Add
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Collections() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Occasions"
        title={
          <>
            A collection for every{" "}
            <em className="italic text-primary font-serif font-bold">moment</em>
          </>
        }
        desc="Weddings, birthdays, anniversaries — ready to gift."
      />
      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {collections.map((c) => (
          <Link
            key={c.name}
            to="/shop"
            className={`group flex aspect-square flex-col items-center justify-center rounded-2xl bg-gradient-to-br ${c.hue} p-4 text-center border border-border/60 transition-all hover:-translate-y-1 hover:shadow-soft`}
          >
            <div className="grid h-10 w-10 place-items-center rounded-full bg-white/80 text-primary shadow-xs font-bold text-xs">
              DKN
            </div>
            <p className="mt-2 font-display text-base font-bold text-foreground">{c.name}</p>
            <p className="text-[11px] text-primary font-medium mt-0.5">Explore →</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="bg-gradient-boutique py-16 border-t border-border">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="relative">
          <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-3xl shadow-boutique border border-white">
            <img
              src={story}
              alt="Crafting handmade DKN ribbon roses"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="space-y-4">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-primary">
            DKN Craft &amp; Story
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold">
            Florals that stay <em className="italic text-primary font-serif">forever</em>.
          </h2>
          <p className="text-muted-foreground leading-relaxed text-xs sm:text-sm">
            At DKN, we create everlasting keepsakes. By folding satin ribbons, stringing faux
            pearls, and embedding real botanicals in epoxy resin, we craft milestones that never
            wilt.
          </p>
          <div className="pt-2">
            <Link to="/shop">
              <Button
                size="default"
                className="rounded-full shadow-boutique gap-2 text-xs font-bold px-5"
              >
                Explore All Crafts <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Trust() {
  return (
    <section className="border-y border-border bg-card py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {trust.map((t) => {
            const Icon = t.icon;
            return (
              <div key={t.label} className="flex items-center gap-2.5">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-4 w-4" />
                </div>
                <span className="font-semibold text-xs text-foreground">{t.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="DKN Client Reviews"
        title={
          <>
            Kind words from <em className="italic text-primary font-serif">happy clients</em>
          </>
        }
      />
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure
            key={t.name}
            className="flex flex-col justify-between rounded-2xl bg-card p-5 border border-border shadow-xs"
          >
            <blockquote className="text-xs sm:text-sm leading-relaxed text-foreground/80">
              "{t.quote}"
            </blockquote>
            <figcaption className="mt-4 flex items-center gap-3 border-t border-border pt-3 text-xs">
              <div className="grid h-7 w-7 place-items-center rounded-full bg-primary/10 font-bold text-primary text-xs">
                {t.name[0]}
              </div>
              <div>
                <p className="font-semibold text-foreground text-xs">{t.name}</p>
                <p className="text-muted-foreground text-[11px]">{t.role}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section className="bg-blush/60 py-12 border-t border-border">
      <div className="mx-auto max-w-2xl px-4 text-center space-y-3">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-primary">
          DKN Boutique Club
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-bold">
          Get 10% off your first DKN order
        </h2>
        <p className="text-xs text-muted-foreground">
          Use code <strong className="text-primary font-bold">BLOOM10</strong> at checkout!
        </p>
        <div>
          <Link to="/shop">
            <Button size="sm" className="rounded-full shadow-boutique font-bold text-xs px-5 h-9">
              Shop Now & Apply Voucher
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
