"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { heroCollage } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const shapeClass = {
  portrait: "rounded-[1.5rem] aspect-[3/4]",
  square: "rounded-2xl aspect-square",
  organic: "rounded-[40%_60%_55%_45%/45%_40%_60%_55%] aspect-square",
};

export function HeroBanner() {
  return (
    <section className="relative overflow-hidden pb-10 pt-6 sm:pt-8 md:pb-16 md:pt-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(198,166,184,0.28),transparent_55%)]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />

      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted-foreground">
              {heroCollage.label}
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-[1.05] text-primary sm:text-5xl md:text-6xl">
              {heroCollage.headline[0]}
              <br />
              {heroCollage.headline[1]}
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
              {heroCollage.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-xl bg-primary text-white hover:bg-primary/90">
                <Link href={heroCollage.primaryCta.href}>{heroCollage.primaryCta.text}</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-xl border-primary/25 bg-transparent text-primary hover:bg-secondary/40 hover:text-primary"
              >
                <Link href={heroCollage.secondaryCta.href}>{heroCollage.secondaryCta.text}</Link>
              </Button>
            </div>
          </motion.div>

          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <motion.div
              className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-border shadow-[0_20px_60px_rgba(48,42,53,0.12)]"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Image
                src={heroCollage.mainImage}
                alt="MoriahBeth lifestyle"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 90vw, 45vw"
              />
            </motion.div>

            {heroCollage.floatingImages.map((img, i) => (
              <motion.div
                key={img.src}
                className={cn(
                  "absolute overflow-hidden border border-border/80 bg-card shadow-lg",
                  shapeClass[img.shape],
                  i === 0 && "-left-3 top-8 w-[28%] sm:-left-8 sm:w-[26%]",
                  i === 1 && "-right-2 bottom-24 w-[24%] sm:-right-6 sm:bottom-28",
                  i === 2 && "bottom-[-6%] left-[18%] w-[30%] sm:left-[22%]"
                )}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: [0, -8, 0] }}
                transition={{
                  opacity: { duration: 0.5, delay: 0.25 + i * 0.12 },
                  y: { duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 },
                }}
              >
                <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="160px" />
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
