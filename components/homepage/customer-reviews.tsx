"use client";

import { testimonials } from "@/data/testimonials";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/star-rating";

export function CustomerReviews() {
  const [featured, ...rest] = testimonials;

  return (
    <section className="py-14 md:py-20">
      <Container>
        <div className="mb-10 max-w-xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted-foreground">Notes</p>
          <h2 className="mt-3 font-serif text-3xl text-primary md:text-4xl">Customer Notes</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          {featured && (
            <article className="rounded-[1.75rem] border border-border bg-secondary/30 p-8 md:p-10">
              <StarRating rating={featured.rating} showCount={false} size="sm" />
              <p className="mt-6 font-serif text-2xl leading-snug text-primary md:text-3xl">
                &ldquo;{featured.text}&rdquo;
              </p>
              <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-medium text-foreground">{featured.name}</p>
                  <p className="text-sm text-muted-foreground">{featured.location}</p>
                </div>
                {featured.product && (
                  <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    Purchased: {featured.product}
                  </p>
                )}
              </div>
            </article>
          )}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {rest.slice(0, 4).map((t) => (
              <article
                key={t.id}
                className="rounded-2xl border border-border bg-card p-5 shadow-[0_4px_20px_rgba(48,42,53,0.04)]"
              >
                <StarRating rating={t.rating} showCount={false} size="sm" />
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <p className="text-sm font-medium">{t.name}</p>
                  {t.product && <p className="text-[11px] text-muted-foreground line-clamp-1">{t.product}</p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
