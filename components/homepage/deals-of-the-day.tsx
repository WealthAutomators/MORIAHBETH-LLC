"use client";

import { dealsEndTime, homepageDealsSlugs, promotionalBanner } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { CountdownTimer } from "@/components/ui/countdown-timer";
import { ProductCard } from "@/components/product/product-card";

export function DealsOfTheDay() {
  const deals = getProductsBySlugs(homepageDealsSlugs);

  return (
    <section className="bg-primary py-14 text-primary-foreground md:py-20">
      <Container>
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-secondary">Limited time</p>
            <h2 className="mt-3 font-serif text-3xl text-white md:text-5xl">{promotionalBanner.title}</h2>
            <p className="mt-3 text-white/75">{promotionalBanner.description}</p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 backdrop-blur-sm">
            <span className="text-sm text-white/70">Ends in</span>
            <CountdownTimer endTime={dealsEndTime} light />
          </div>
        </div>

        <div className="flex gap-5 overflow-x-auto pb-3 hide-scrollbar">
          {deals.map((product) => (
            <div key={product.id} className="w-[240px] shrink-0 rounded-2xl bg-card p-3 text-foreground sm:w-[260px]">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
