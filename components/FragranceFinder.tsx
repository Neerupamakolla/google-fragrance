"use client";

import { ArrowRight, Check } from "lucide-react";
import { useState } from "react";

const moods = ["CALM", "BOLD", "MYSTERIOUS", "FRESH"];

export default function FragranceFinder() {
  const [selectedMood, setSelectedMood] = useState("CALM");

  return (
    <section
      id="discover"
      className="bg-[#f7f4ee] px-6 py-28 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">

          {/* Left */}
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-black/40">
              Find your frequency
            </p>

            <h2 className="text-5xl font-light leading-[0.95] tracking-tight md:text-7xl">
              What does your
              <span className="block italic">
                day smell like?
              </span>
            </h2>

            <p className="mt-7 max-w-lg text-base leading-7 text-black/55">
              Your scent should feel like an extension of you.
              Choose a mood and we'll find the fragrance that
              matches your frequency.
            </p>

            {/* Mood Buttons */}
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {moods.map((mood) => (
                <button
                  key={mood}
                  onClick={() => setSelectedMood(mood)}
                  className={`rounded-full border px-5 py-3 text-xs tracking-[0.15em] transition ${
                    selectedMood === mood
                      ? "border-black bg-black text-white"
                      : "border-black/15 bg-white hover:border-black"
                  }`}
                >
                  {selectedMood === mood && (
                    <Check
                      size={13}
                      className="mr-2 inline-block"
                    />
                  )}

                  {mood}
                </button>
              ))}
            </div>
          </div>

          {/* Recommendation Card */}
          <div className="relative overflow-hidden rounded-[2.5rem] bg-[#191919] p-8 text-white md:p-12">

            {/* Decorative circles */}
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />

            <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full border border-white/10" />

            <div className="relative">
              <p className="text-xs uppercase tracking-[0.3em] text-white/40">
                Your match
              </p>

              <div className="mt-12">

                {selectedMood === "CALM" && (
                  <>
                    <p className="text-sm text-white/40">
                      We recommend
                    </p>

                    <h3 className="mt-2 text-5xl font-light">
                      First Light
                    </h3>

                    <p className="mt-5 max-w-md leading-7 text-white/55">
                      A quiet composition of bergamot, white tea
                      and soft cedarwood. Clean, warm and
                      effortlessly calm.
                    </p>
                  </>
                )}

                {selectedMood === "BOLD" && (
                  <>
                    <p className="text-sm text-white/40">
                      We recommend
                    </p>

                    <h3 className="mt-2 text-5xl font-light">
                      After Hours
                    </h3>

                    <p className="mt-5 max-w-md leading-7 text-white/55">
                      Black pepper, iris and smoky vetiver come
                      together for a fragrance that refuses to
                      disappear.
                    </p>
                  </>
                )}

                {selectedMood === "MYSTERIOUS" && (
                  <>
                    <p className="text-sm text-white/40">
                      We recommend
                    </p>

                    <h3 className="mt-2 text-5xl font-light">
                      Infinite
                    </h3>

                    <p className="mt-5 max-w-md leading-7 text-white/55">
                      Deep sandalwood, warm amber and vanilla
                      musk. A scent that leaves a question in
                      the air.
                    </p>
                  </>
                )}

                {selectedMood === "FRESH" && (
                  <>
                    <p className="text-sm text-white/40">
                      We recommend
                    </p>

                    <h3 className="mt-2 text-5xl font-light">
                      First Light
                    </h3>

                    <p className="mt-5 max-w-md leading-7 text-white/55">
                      Bright bergamot and white tea create an
                      effortless, refreshing signature.
                    </p>
                  </>
                )}

              </div>

              <button
                onClick={() =>
                  document
                    .getElementById("collection")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="mt-12 flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm text-black transition hover:scale-105"
              >
                Explore fragrance
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}