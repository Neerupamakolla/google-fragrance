export default function Footer() {
  return (
    <footer className="bg-[#0f0f0f] px-6 py-16 text-white md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">

        <div className="flex flex-col justify-between gap-12 md:flex-row">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg font-bold text-black">
                G
              </div>

              <span className="text-lg font-medium">
                Google Fragrance
              </span>
            </div>

            <p className="mt-6 max-w-xs text-sm leading-6 text-white/40">
              Search for your signature.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-12 text-sm sm:grid-cols-3">

            {/* Explore */}
            <div>
              <p className="mb-4 text-white/30">
                Explore
              </p>

              <div className="space-y-3">
                <a
                  href="#collection"
                  className="block text-white/60 transition hover:text-white"
                >
                  Collection
                </a>

                <a
                  href="#discover"
                  className="block text-white/60 transition hover:text-white"
                >
                  Discover
                </a>

                <a
                  href="#story"
                  className="block text-white/60 transition hover:text-white"
                >
                  Our Story
                </a>
              </div>
            </div>

            {/* Follow */}
            <div>
              <p className="mb-4 text-white/30">
                Follow
              </p>

              <div className="space-y-3">
                <a
                  href="#"
                  className="block text-white/60 transition hover:text-white"
                >
                  Instagram
                </a>

                <a
                  href="#"
                  className="block text-white/60 transition hover:text-white"
                >
                  Pinterest
                </a>

                <a
                  href="#"
                  className="block text-white/60 transition hover:text-white"
                >
                  TikTok
                </a>
              </div>
            </div>

            {/* Contact */}
            <div>
              <p className="mb-4 text-white/30">
                Contact
              </p>

              <div className="space-y-3 text-white/60">
                <p>
                  hello@googlefragrance.com
                </p>

                <p>
                  New York · Paris · Tokyo
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Copyright */}
        <div className="mt-16 border-t border-white/10 pt-6 text-xs text-white/30">
          © 2026 Google Fragrance. All rights reserved.
        </div>

      </div>
    </footer>
  );
}