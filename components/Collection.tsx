export default function Collection() {
  return (
    <section
      id="collection"
      className="bg-[#1a1a1a] px-6 py-24 text-[#f7f4ee] md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Header */}
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/50">
              The collection
            </p>

            <h2 className="max-w-2xl text-4xl font-light tracking-tight sm:text-5xl md:text-6xl">
              Scents designed
              <span className="block italic text-white/60">
                for your frequency.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-6 text-white/50">
            Three compositions. Three moods. One question:
            <span className="text-white">
              {" "}Which one feels like you?
            </span>
          </p>
        </div>

        {/* Fragrance Cards */}
        <div className="grid gap-6 md:grid-cols-3">

          {/* Card 1 */}
          <article className="group overflow-hidden rounded-[2rem] bg-[#e9e1d4] text-black transition duration-500 hover:-translate-y-2 hover:shadow-2xl">
            <div className="relative flex h-[420px] items-center justify-center overflow-hidden">

              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.8),_transparent_60%)]" />

              <div className="relative h-64 w-32 rounded-[2rem] border border-black/10 bg-white/70 shadow-2xl backdrop-blur-sm transition-transform duration-500 group-hover:-translate-y-4 group-hover:rotate-2">

                <div className="absolute -top-10 left-1/2 h-12 w-12 -translate-x-1/2 rounded-t-lg bg-[#c6b9a6]" />

                <div className="absolute left-1/2 top-1/2 w-full -translate-x-1/2 -translate-y-1/2 text-center">
                  <p className="text-[10px] uppercase tracking-[0.3em]">
                    Google
                  </p>

                  <p className="mt-2 text-sm font-semibold">
                    01
                  </p>
                </div>
              </div>
            </div>

            <div className="p-7">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-black/40">
                    Eau de parfum
                  </p>

                  <h3 className="mt-2 text-2xl font-medium">
                    First Light
                  </h3>
                </div>

                <span className="text-sm text-black/40">
                  01
                </span>
              </div>

              <p className="mt-5 text-sm leading-6 text-black/60">
                Bergamot, white tea and soft cedarwood.
              </p>
            </div>
          </article>

          {/* Card 2 */}
          <article className="group overflow-hidden rounded-[2rem] bg-[#d7d8d2] text-black transition duration-500 hover:-translate-y-2 hover:shadow-2xl">
            <div className="relative flex h-[420px] items-center justify-center overflow-hidden">

              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.7),_transparent_60%)]" />

              <div className="relative h-64 w-32 rounded-[2rem] border border-black/10 bg-[#c7c9c1]/80 shadow-2xl backdrop-blur-sm transition-transform duration-500 group-hover:-translate-y-4 group-hover:-rotate-2">

                <div className="absolute -top-10 left-1/2 h-12 w-12 -translate-x-1/2 rounded-t-lg bg-[#999c93]" />

                <div className="absolute left-1/2 top-1/2 w-full -translate-x-1/2 -translate-y-1/2 text-center">
                  <p className="text-[10px] uppercase tracking-[0.3em]">
                    Google
                  </p>

                  <p className="mt-2 text-sm font-semibold">
                    02
                  </p>
                </div>
              </div>
            </div>

            <div className="p-7">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-black/40">
                    Eau de parfum
                  </p>

                  <h3 className="mt-2 text-2xl font-medium">
                    After Hours
                  </h3>
                </div>

                <span className="text-sm text-black/40">
                  02
                </span>
              </div>

              <p className="mt-5 text-sm leading-6 text-black/60">
                Black pepper, iris and smoky vetiver.
              </p>
            </div>
          </article>

          {/* Card 3 */}
          <article className="group overflow-hidden rounded-[2rem] bg-[#ded2c7] text-black transition duration-500 hover:-translate-y-2 hover:shadow-2xl">
            <div className="relative flex h-[420px] items-center justify-center overflow-hidden">

              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.75),_transparent_60%)]" />

              <div className="relative h-64 w-32 rounded-[2rem] border border-black/10 bg-[#e2c7b7]/80 shadow-2xl backdrop-blur-sm transition-transform duration-500 group-hover:-translate-y-4 group-hover:rotate-2">

                <div className="absolute -top-10 left-1/2 h-12 w-12 -translate-x-1/2 rounded-t-lg bg-[#b6957e]" />

                <div className="absolute left-1/2 top-1/2 w-full -translate-x-1/2 -translate-y-1/2 text-center">
                  <p className="text-[10px] uppercase tracking-[0.3em]">
                    Google
                  </p>

                  <p className="mt-2 text-sm font-semibold">
                    03
                  </p>
                </div>
              </div>
            </div>

            <div className="p-7">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-black/40">
                    Eau de parfum
                  </p>

                  <h3 className="mt-2 text-2xl font-medium">
                    Infinite
                  </h3>
                </div>

                <span className="text-sm text-black/40">
                  03
                </span>
              </div>

              <p className="mt-5 text-sm leading-6 text-black/60">
                Sandalwood, amber and vanilla musk.
              </p>
            </div>
          </article>

        </div>
      </div>
    </section>
  );
}