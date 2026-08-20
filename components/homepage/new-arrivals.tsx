"use client";

import { homepageNewArrivalSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";
import Link from "next/link";

export function NewArrivals() {
  const products = getProductsBySlugs(homepageNewArrivalSlugs);

  return (
    <section className="py-14 md:py-20">
      <Container>
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted-foreground">New</p>
            <h2 className="mt-3 font-serif text-3xl text-primary md:text-4xl">Just Dropped</h2>
            <p className="mt-2 text-muted-foreground">Fresh finds worth a closer look.</p>
          </div>
          <Link href="/new-arrivals" className="hidden text-sm font-medium text-primary underline-offset-4 hover:underline sm:inline">
            View all
          </Link>
        </div>

        <div className="flex gap-5 overflow-x-auto pb-3 hide-scrollbar">
          {products.map((product) => (
            <div key={product.id} className="w-[240px] shrink-0 sm:w-[260px]">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
