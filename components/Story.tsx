import { ArrowRight } from "lucide-react";

export default function Story() {
  return (
    <section
      id="story"
      className="bg-[#191919] px-6 py-28 text-[#f7f4ee] md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">

          {/* Visual */}
          <div className="relative flex min-h-[500px] items-center justify-center overflow-hidden rounded-[2.5rem] bg-[#252525]">

            {/* Decorative circles */}
            <div className="absolute h-80 w-80 rounded-full border border-white/10" />
            <div className="absolute h-56 w-56 rounded-full border border-white/10" />
            <div className="absolute h-32 w-32 rounded-full border border-white/10" />

            {/* Perfume Bottle */}
            <div className="relative flex h-64 w-40 items-center justify-center rounded-[2rem] border border-white/10 bg-white/10 shadow-2xl backdrop-blur-md transition-transform duration-700 hover:-translate-y-3">

              {/* Cap */}
              <div className="absolute -top-12 h-14 w-14 rounded-t-lg bg-white/20" />

              {/* Label */}
              <div className="text-center">
                <p className="text-[10px] uppercase tracking-[0.35em] text-white/60">
                  Google
                </p>

                <p className="mt-3 text-lg tracking-[0.2em]">
                  FRAGRANCE
                </p>
              </div>
            </div>

            {/* Year */}
            <p className="absolute bottom-7 left-7 text-xs uppercase tracking-[0.25em] text-white/30">
              Est. 2026
            </p>
          </div>

          {/* Story Content */}
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-white/40">
              Our philosophy
            </p>

            <h2 className="text-5xl font-light leading-[0.95] tracking-tight md:text-7xl">
              Scent is
              <span className="block italic text-white/50">
                personal.
              </span>
            </h2>

            <div className="mt-10 max-w-lg space-y-6 text-base leading-7 text-white/55">
              <p>
                We believe fragrance should not tell people who you
                are. It should help you express who you already are.
              </p>

              <p>
                Google Fragrance explores the connection between
                memory, mood and identity through modern perfume
                compositions.
              </p>

              <p>
                No rules. No labels. Just a signature that feels
                like yours.
              </p>
            </div>

            <button
              onClick={() =>
                document
                  .getElementById("collection")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="mt-10 flex items-center gap-3 border-b border-white/30 pb-2 text-sm transition hover:border-white"
            >
              Discover our story
              <ArrowRight size={16} />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}