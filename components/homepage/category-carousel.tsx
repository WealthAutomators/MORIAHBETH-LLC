"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { exploreCategories } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

const sizeClasses = {
  large: "md:col-span-2 md:row-span-2 min-h-[280px] md:min-h-[420px]",
  small: "min-h-[180px] md:min-h-[200px]",
  portrait: "md:row-span-2 min-h-[240px] md:min-h-[420px]",
  wide: "md:col-span-2 min-h-[180px] md:min-h-[200px]",
};

export function CategoryCarousel() {
  return (
    <section className="py-14 md:py-20">
      <Container>
        <div className="mb-10 max-w-xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted-foreground">Explore</p>
          <h2 className="mt-3 font-serif text-3xl text-primary md:text-4xl">Explore the Everyday</h2>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible lg:grid-cols-6 hide-scrollbar">
          {exploreCategories.map((category) => (
            <Link
              key={`${category.label}-${category.slug}`}
              href={`/categories/${category.slug}`}
              className={cn(
                "group relative min-w-[220px] flex-shrink-0 overflow-hidden rounded-2xl border border-border bg-card md:min-w-0",
                sizeClasses[category.size],
                category.size === "large" && "md:col-span-2 lg:col-span-2",
                category.size === "wide" && "md:col-span-2 lg:col-span-2",
                category.size === "portrait" && "lg:col-span-1",
                category.size === "small" && "lg:col-span-1"
              )}
            >
              <Image
                src={category.image}
                alt={category.label}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 70vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/75 via-primary/15 to-transparent transition-opacity duration-300 group-hover:from-primary/85" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                <span className="font-serif text-xl text-white md:text-2xl">{category.label}</span>
                <ArrowUpRight className="h-5 w-5 text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
