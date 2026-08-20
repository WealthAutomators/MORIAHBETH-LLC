"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { everydayEssentials } from "@/data/homepage";
import { Container } from "@/components/ui/container";

export function EverydayEssentials() {
  return (
    <section className="py-14 md:py-20">
      <Container>
        <div className="mb-10 max-w-xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted-foreground">Essentials</p>
          <h2 className="mt-3 font-serif text-3xl text-primary md:text-4xl">Made for Everyday</h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {everydayEssentials.map((item, index) => (
            <Link
              key={item.title}
              href={item.href}
              className={`group relative overflow-hidden border border-border bg-card ${
                index === 0
                  ? "min-h-[340px] rounded-[2rem] sm:col-span-2 lg:col-span-1 lg:rounded-[2.5rem_1.25rem_2.5rem_1.25rem]"
                  : index === 1
                    ? "min-h-[300px] rounded-[1.5rem_2.5rem]"
                    : index === 2
                      ? "min-h-[300px] rounded-[2.5rem_1.5rem]"
                      : "min-h-[280px] rounded-[1.75rem]"
              }`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6">
                <div>
                  <h3 className="font-serif text-2xl text-white">{item.title}</h3>
                  <p className="mt-2 max-w-xs text-sm text-white/80">{item.description}</p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
