import Link from "next/link";
import { Reveal } from "@/components/reveal";
import Image from "next/image";

type FeatureRowProps = {
  index: string;
  label: string;
  body: string;
  href: string;
  image: string;
  alt: string;
  flip?: boolean;
  title: string;
};

export function FeatureRow({
  index,
  label,
  title,
  body,
  href,
  image,
  alt,
  flip,
}: FeatureRowProps) {
  return (
    <article className="border-t border-border/60 py-16 md:py-24">
      <div className="mx-auto grid max-w-[1600px] items-center gap-10 px-5 sm:px-8 md:grid-cols-2 lg:gap-16 lg:px-12">
          <Link href={href} className="group relative block overflow-hidden">
            <Image
              src={image || "/placeholder.svg"}
              alt={alt}
              width={1200}
              height={900}
              className="aspect-[4/3] w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            <span className="absolute left-5 top-5 font-mono text-xs uppercase tracking-[0.24em] text-foreground/80">
              {index}
            </span>
          </Link>
        <Reveal variant="left" className={flip ? "md:order-1" : ""}>
          <p className="font-heading text-xs uppercase tracking-[0.32em] text-bronze">
            {label}
          </p>
          <h3 className="mt-5 font-heading text-[clamp(1.9rem,4.5vw,3.4rem)] font-600 uppercase leading-[0.92] tracking-tight text-balance">
            {title}
          </h3>
          <p className="mt-6 max-w-lg text-pretty leading-relaxed text-muted-foreground">
            {body}
          </p>
          <Link
            href={href}
            className="group mt-8 inline-flex items-center gap-3 font-heading text-sm uppercase tracking-[0.2em] text-foreground"
          >
            <span className="border-b border-bronze pb-1 transition-colors group-hover:border-gold group-hover:text-gold">
              Részletek
            </span>
            <span className="transition-transform duration-300 group-hover:translate-x-1.5">
              →
            </span>
          </Link>
        </Reveal>
      </div>
    </article>
  );
}
