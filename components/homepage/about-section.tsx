import Image from "next/image";
import Link from "next/link";
import { aboutSection } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function AboutSection() {
  return (
    <section className="py-14 md:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] border border-border shadow-[0_20px_50px_rgba(48,42,53,0.08)]">
            <Image
              src={aboutSection.image}
              alt={aboutSection.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
          </div>
          <div className="max-w-lg lg:pl-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted-foreground">About</p>
            <h2 className="mt-3 font-serif text-3xl text-primary md:text-5xl">{aboutSection.title}</h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
              {aboutSection.description}
            </p>
            <Button asChild size="lg" className="mt-8 rounded-xl">
              <Link href={aboutSection.buttonLink}>{aboutSection.buttonText}</Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
