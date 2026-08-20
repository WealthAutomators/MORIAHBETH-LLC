"use client";

import { homepageBestsellerSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function BestSellers() {
  const products = getProductsBySlugs(homepageBestsellerSlugs);

  return (
    <section className="py-14 md:py-20">
      <Container>
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted-foreground">Favorites</p>
            <h2 className="mt-3 font-serif text-3xl text-primary md:text-4xl">Customer Favorites</h2>
          </div>
          <Link href="/best-sellers" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
            View all
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 7).map((product, index) => (
            <div
              key={product.id}
              className={cn(index === 0 && "sm:col-span-2 sm:row-span-2")}
            >
              <ProductCard
                product={product}
                className={index === 0 ? "h-full [&_div.relative]:min-h-[280px] sm:[&_div.relative]:min-h-[460px]" : undefined}
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
