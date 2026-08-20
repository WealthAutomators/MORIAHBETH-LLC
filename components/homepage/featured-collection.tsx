"use client";

import Image from "next/image";
import Link from "next/link";
import { featuredCollection, homepageFeaturedSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";

export function FeaturedCollection() {
  const products = getProductsBySlugs(homepageFeaturedSlugs);
  const [featured, ...rest] = products;

  if (!featured) return null;

  return (
    <section className="bg-secondary/25 py-14 md:py-20">
      <Container>
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted-foreground">Signature</p>
            <h2 className="mt-3 font-serif text-3xl text-primary md:text-4xl">{featuredCollection.title}</h2>
            <p className="mt-3 text-muted-foreground">{featuredCollection.description}</p>
          </div>
          <Button asChild variant="outline" className="rounded-xl border-primary/20 text-primary">
            <Link href={`/categories/${featuredCollection.categorySlug}`}>View Collection</Link>
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Link
            href={`/product/${featured.slug}`}
            className="group relative min-h-[420px] overflow-hidden rounded-[1.5rem] border border-border bg-card"
          >
            <Image
              src={featuredCollection.bannerImage}
              alt={featured.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <p className="text-xs uppercase tracking-[0.2em] text-white/70">Featured Find</p>
              <h3 className="mt-2 font-serif text-2xl text-white md:text-3xl">{featured.name}</h3>
              <p className="mt-2 max-w-md text-sm text-white/80 line-clamp-2">{featured.description}</p>
            </div>
          </Link>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {rest.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
