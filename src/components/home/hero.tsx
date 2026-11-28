import Image from "next/image";
import Link from "next/link";
import { hero } from "@/lib/catalog";

// Full-bleed editorial image with the season title set large over its base.
export function Hero() {
  const { image } = hero;

  return (
    <section aria-labelledby="hero-title" className="relative bg-stone">
      <div className="relative h-[calc(100svh-var(--spacing-header))] max-h-[60rem] min-h-[34rem] lg:h-[calc(100svh-var(--spacing-header-lg))]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          preload
          sizes="100vw"
          // Keep the tree (just left of centre) in frame on narrow crops.
          className="object-cover object-[48%_60%]"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-black/60 via-black/25 to-transparent"
      />

      <div className="absolute inset-x-0 bottom-0">
        <div className="container-page flex flex-col items-center pb-10 text-center text-paper motion-safe:animate-rise lg:pb-16">
          <h1 id="hero-title" className="text-display">
            {hero.title}
          </h1>
          <p className="mt-4 max-w-[34ch] text-body text-paper/85 lg:text-lead">
            {hero.description}
          </p>
          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link href="/women/new" className="btn btn-inverse">
              Shop women
            </Link>
            <Link href="/men/new" className="btn btn-inverse">
              Shop men
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
