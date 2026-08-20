"use client";

import Image from "next/image";
import Link from "next/link";
import { curatedCollections } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

export function CuratedCollections() {
  return (
    <section className="bg-card py-14 md:py-20">
      <Container>
        <div className="mb-10 max-w-xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted-foreground">Magazine</p>
          <h2 className="mt-3 font-serif text-3xl text-primary md:text-4xl">Shop the Mood</h2>
        </div>

        <div className="grid gap-5 md:grid-cols-6">
          {curatedCollections.map((collection, index) => (
            <Link
              key={collection.title}
              href={collection.href}
              className={cn(
                "group relative overflow-hidden border border-border",
                collection.layout === "tall" && "min-h-[360px] rounded-[1.75rem] md:col-span-2 md:row-span-2",
                collection.layout === "wide" && "min-h-[220px] rounded-2xl md:col-span-4",
                collection.layout === "square" && "min-h-[280px] rounded-[1.5rem] md:col-span-2",
                index === 0 && "md:col-span-2",
                index === 1 && "md:col-span-4",
                index === 2 && "md:col-span-3",
                index === 3 && "md:col-span-3",
                index === 4 && "md:col-span-6"
              )}
            >
              <Image
                src={collection.image}
                alt={collection.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-primary/35 transition-colors duration-300 group-hover:bg-primary/45" />
              <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                <h3 className="font-serif text-2xl text-white md:text-3xl">{collection.title}</h3>
                <p className="mt-2 max-w-sm text-sm text-white/85">{collection.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
