import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  MessageCircle,
  Palette,
  Layers,
  Clapperboard,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { Reveal } from "@/components/reveal";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { portfolioQueryOptions } from "@/lib/portfolio";
import { SERVICES, whatsappLink, telLink } from "@/lib/site";
import { SITE } from "@/lib/site";
import heroBg from "@/assets/hero-bg.jpg";
import aboutStudio from "@/assets/about-studio.jpg";

export const Route = createFileRoute("/")({ staticData: { sitemap: true },
  component: Index,
  head: () => ({
    meta: [
      {
        title: "Felix Creative Hub — Graphic Design, Branding & Video Editing",
      },
      {
        name: "description",
        content:
          "We bring your creative ideas to life. Felix Creative Hub is your trusted creative partner for graphic design, branding, video editing and powerful visual communication.",
      },
      { property: "og:title", content: "Felix Creative Hub — We Bring Your Creative Ideas to Life" },
      {
        property: "og:description",
        content:
          "Graphic design, branding and video editing from a professional creative studio. Explore our work and get in touch today.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Index() {
  const { data: items } = useSuspenseQuery(portfolioQueryOptions);
  const SERVICE_ICONS = [Palette, Layers, Clapperboard];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      {/* ============ HERO ============ */}
      <section className="relative flex min-h-screen items-center overflow-hidden">
        <img
          src={heroBg}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />
        <div className="hero-grid absolute inset-0" />
        <div className="animate-pulse-glow absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-primary/25 blur-[120px]" />
        <div className="animate-pulse-glow absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-primary-glow/20 blur-[120px]" />

        <div className="relative mx-auto w-full max-w-7xl px-4 pt-28 pb-20 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="animate-fade-up glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-primary-glow">
              <Sparkles className="h-3.5 w-3.5" />
              Felix Creative Hub · Creative Studio
            </div>

            <h1
              className="animate-fade-up mt-6 font-display text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "120ms" }}
            >
              We Bring Your{" "}
              <span className="text-gradient">Creative Ideas</span> to Life.
            </h1>

            <p
              className="animate-fade-up mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
              style={{ animationDelay: "240ms" }}
            >
              {SITE.tagline}
            </p>

            <div
              className="animate-fade-up mt-10 flex flex-wrap gap-4"
              style={{ animationDelay: "360ms" }}
            >
              <Link
                to="/portfolio"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground shadow-[0_18px_50px_-14px_color-mix(in_oklab,var(--color-primary)_80%,transparent)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90"
              >
                Explore Our Work
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background/40 px-8 py-4 font-semibold text-foreground backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 hover:bg-accent/40"
              >
                Get In Touch
              </Link>
            </div>
          </div>

          <div className="animate-fade-in mt-20 hidden items-center gap-2 text-sm text-muted-foreground sm:flex" style={{ animationDelay: "600ms" }}>
            <ChevronDown className="animate-float h-4 w-4 text-primary-glow" />
            Scroll to explore
          </div>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section className="section-pad relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-glow">
              What We Do
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
              Services Built to <span className="text-gradient">Elevate</span> Your Brand
            </h2>
            <p className="mt-4 text-muted-foreground">
              From first sketch to final cut — everything your business needs to
              look world-class.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {SERVICES.map((service, i) => {
              const Icon = SERVICE_ICONS[i] ?? Palette;
              return (
                <Reveal key={service.id} delay={i * 120}>
                  <Link
                    to="/services"
                    className="group block h-full rounded-3xl border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-2 hover:border-primary/50 hover:shadow-[0_30px_60px_-30px_color-mix(in_oklab,var(--color-primary)_45%,transparent)]"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary-glow transition-colors duration-500 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-semibold">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {service.blurb}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary-glow">
                      Learn more
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ FEATURED WORK ============ */}
      <section className="section-pad relative bg-card/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-glow">
              Our Portfolio
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
              Work That <span className="text-gradient">Speaks</span> for Itself
            </h2>
            <p className="mt-4 text-muted-foreground">
              A selection of recent projects across design, branding and video.
            </p>
          </Reveal>

          <Reveal className="mt-14" delay={150}>
            <PortfolioGrid items={items} showFilters={false} limit={6} />
          </Reveal>

          <Reveal className="mt-10 text-center" delay={250}>
            <Link
              to="/portfolio"
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-background px-8 py-3.5 font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60"
            >
              View Full Portfolio
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ============ ABOUT TEASER ============ */}
      <section className="section-pad relative overflow-hidden">
        <div className="animate-float absolute right-0 top-0 h-72 w-72 rounded-full bg-primary/10 blur-[100px]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div className="relative">
                <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-primary/40 to-transparent blur-2xl" />
                <img
                  src={aboutStudio}
                  alt="Inside the Felix Creative Hub studio"
                  className="relative w-full rounded-3xl border border-border object-cover shadow-2xl"
                  width={1024}
                  height={1024}
                  loading="lazy"
                />
              </div>
            </Reveal>
            <Reveal delay={150}>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-glow">
                About Us
              </p>
              <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
                A Studio Focused on <span className="text-gradient">Your Growth</span>
              </h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                Felix Creative Hub is a creative design studio focused on
                delivering professional, unique and memorable designs that help
                businesses grow. We combine strategy with craft — so every logo,
                brand identity and video we create works as hard as you do.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90"
                >
                  Our Story
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={telLink()}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60"
                >
                  Call {SITE.phoneDisplay}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ CTA BAND ============ */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/25 via-primary/10 to-primary-glow/25" />
        <div className="hero-grid absolute inset-0" />
        <div className="relative mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">
              Have a Project in Mind? <span className="text-gradient">Let's Create.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Tell us about your idea today and get a design partner who treats
              your business like their own.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground shadow-[0_18px_50px_-14px_color-mix(in_oklab,var(--color-primary)_80%,transparent)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp: {SITE.phoneDisplay}
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-8 py-4 font-semibold backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60"
              >
                Send a Message
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
      <WhatsAppFab />
    </div>
  );
}
