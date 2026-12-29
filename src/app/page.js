
"use client";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-between overflow-hidden bg-[#080B0A] font-sans text-white">

      {/* Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        {/* Lime Glow */}
        <div className="absolute left-1/2 top-1/2 h-[700px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#BEF743]/[0.07] blur-[180px]" />

        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(#BEF743 1px, transparent 1px), linear-gradient(90deg, #BEF743 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />

        {/* Side Lines */}
        <div className="absolute left-[8%] top-0 h-full w-px bg-white/[0.04]" />
        <div className="absolute right-[8%] top-0 h-full w-px bg-white/[0.04]" />

      </div>

      {/* Header */}
      <header className="relative z-10 flex w-full justify-center px-6 pt-10 sm:pt-12">

        <div className="flex items-center gap-3 rounded-full border border-[#BEF743]/25 bg-[#BEF743]/[0.06] px-6 py-3 shadow-[0_0_30px_rgba(190,247,67,0.05)]">

          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#BEF743] opacity-50" />
            <span className="relative h-2 w-2 rounded-full bg-[#BEF743]" />
          </span>

          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#BEF743] sm:text-xs">
            Coming Soon
          </span>

        </div>

      </header>

      {/* Main Poster */}
      <section className="relative z-10 flex w-full flex-1 flex-col items-center justify-center px-4 py-16 text-center">

        {/* Top Accent */}
        <div className="mb-8 h-[3px] w-16 bg-[#BEF743] shadow-[0_0_20px_rgba(190,247,67,0.5)]" />

        {/* Heading */}
        <h1 className="select-none text-[19vw] font-black leading-[0.78] tracking-[-0.095em] sm:text-[15vw] lg:text-[175px]">

          <span className="block text-white">
            GAME
          </span>

          <span className="relative block text-[#BEF743] [text-shadow:0_0_70px_rgba(190,247,67,0.12)]">
            CHANGER<span className="text-white">.</span>
          </span>

        </h1>

        {/* Bottom Accent */}
        <div className="mt-10 h-px w-32 bg-gradient-to-r from-transparent via-[#BEF743] to-transparent" />

        {/* Bottom Text */}
        <div className="mt-10">

          <p className="text-xs font-bold uppercase tracking-[0.25em] text-white sm:text-sm sm:tracking-[0.35em]">
            Something Big Is Coming For Sports
          </p>

          <p className="mt-4 text-[9px] font-medium uppercase tracking-[0.4em] text-gray-500 sm:text-[10px]">
            Stay Tuned. Stay Ready.
          </p>

        </div>

      </section>

      {/* Footer Accent */}
      <footer className="relative z-10 flex w-full items-center justify-center px-6 pb-8">

        <div className="h-px w-full max-w-7xl bg-linear-to-r from-transparent via-white/10 to-transparent" />

      </footer>

    </main>
  );
}
