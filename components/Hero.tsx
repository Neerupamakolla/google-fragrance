import { ArrowRight, Search, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-90px)] items-center px-6 pb-16 md:px-12 lg:px-20">
      <div className="grid w-full items-center gap-12 lg:grid-cols-2">

        {/* Left Content */}
        <div className="relative z-10 max-w-2xl">

          {/* Badge */}
          <div className="mb-6 inline-flex animate-[fadeUp_0.6s_ease-out_both] items-center gap-2 rounded-full border border-black/10 bg-white/60 px-4 py-2 text-sm">
            <Sparkles size={15} />
            The new language of scent
          </div>

          {/* Heading */}
          <h1 className="animate-[fadeUp_0.8s_ease-out_both] text-5xl font-semibold leading-[0.95] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
            Search for your
            <span className="block italic font-light">
              signature.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-lg animate-[fadeUp_0.8s_ease-out_0.15s_both] text-base leading-7 text-black/60 md:text-lg">
            Google Fragrance transforms curiosity into scent.
            Discover a collection designed around memories,
            moods, and the moments you never want to forget.
          </p>

          {/* Search Box */}
          <div className="mt-10 flex max-w-xl items-center gap-3 rounded-full border border-black/10 bg-white p-2 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f1efe9]">
              <Search size={19} />
            </div>

            <span className="flex-1 text-sm text-black/40">
              Search for a feeling...
            </span>

            <button
              onClick={() =>
                document
                  .getElementById("discover")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="rounded-full bg-black px-5 py-3 text-sm text-white transition hover:scale-105"
            >
              Discover
            </button>
          </div>

          {/* Search Suggestions */}
          <div className="mt-6 flex flex-wrap gap-3 text-sm text-black/50">
            <span>Try searching:</span>

            <button
              onClick={() =>
                document
                  .getElementById("discover")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="rounded-full bg-white px-3 py-1.5 transition hover:bg-black hover:text-white"
            >
              Midnight
            </button>

            <button
              onClick={() =>
                document
                  .getElementById("discover")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="rounded-full bg-white px-3 py-1.5 transition hover:bg-black hover:text-white"
            >
              Freedom
            </button>

            <button
              onClick={() =>
                document
                  .getElementById("discover")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="rounded-full bg-white px-3 py-1.5 transition hover:bg-black hover:text-white"
            >
              Confidence
            </button>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative flex min-h-[500px] items-center justify-center lg:min-h-[650px]">

          {/* Background Circle */}
          <div className="absolute h-[380px] w-[380px] rounded-full bg-[#d9d0c1] sm:h-[480px] sm:w-[480px] lg:h-[560px] lg:w-[560px]" />

          {/* Decorative Blur */}
          <div className="absolute right-10 top-10 h-32 w-32 rounded-full bg-white/40 blur-2xl" />

          {/* Perfume Bottle */}
          <div className="relative z-10 flex h-[380px] w-[220px] flex-col items-center justify-end rounded-[35px_35px_20px_20px] border border-white/50 bg-gradient-to-b from-white/80 to-[#c6b8a4] shadow-2xl backdrop-blur-sm transition-transform duration-700 hover:-translate-y-3 sm:h-[450px] sm:w-[250px]">

            {/* Cap */}
            <div className="absolute -top-20 h-24 w-32 rounded-t-xl rounded-b-md bg-black shadow-xl" />

            {/* Neck */}
            <div className="absolute -top-8 h-10 w-20 rounded bg-[#b9aa94]" />

            {/* Bottle Label */}
            <div className="mb-16 flex h-40 w-[75%] flex-col items-center justify-center border border-black/10 bg-[#f7f4ee]/80 text-center backdrop-blur">
              <span className="text-xs uppercase tracking-[0.3em] text-black/50">
                Google
              </span>

              <h2 className="mt-3 text-2xl font-semibold tracking-tight">
                No. 01
              </h2>

              <p className="mt-2 text-xs text-black/50">
                Search for more.
              </p>
            </div>
          </div>

          {/* Floating Card */}
          <div className="absolute bottom-6 left-0 z-20 rounded-2xl border border-white/50 bg-white/70 p-4 shadow-lg backdrop-blur transition-transform duration-500 hover:-translate-y-2 sm:left-8">
            <div className="text-xs uppercase tracking-widest text-black/40">
              Featured scent
            </div>

            <div className="mt-2 font-medium">
              No. 01 — Midnight Search
            </div>

            <div className="mt-1 text-sm text-black/50">
              Amber · Vanilla · Cedar
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}