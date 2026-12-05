
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PublicPageHeaderProps {
  badge: string;
  title: string;
  description: string;
}

export default function PublicPageHeader({
  badge,
  title,
  description,
}: PublicPageHeaderProps) {
  return (
    <section className="bg-zinc-950 px-4 py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-4 inline-flex rounded-full border border-white/20 px-4 py-2 text-sm text-zinc-300">
          {badge}
        </div>

        <h1 className="max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
          {title}
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
          {description}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/complaints"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 font-semibold text-zinc-950 hover:bg-zinc-200"
          >
            Submit a complaint <ArrowRight size={18} />
          </Link>

          <Link
            href="/track-complaint"
            className="rounded-lg border border-white/30 px-5 py-3 font-semibold hover:bg-white/10"
          >
            Track complaint
          </Link>
        </div>
      </div>
    </section>
  );
}
