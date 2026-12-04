
import Link from "next/link";

export default function Home() {
  return (
    <main
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-cover bg-center p-6 text-center"
      style={{
        backgroundImage:
          "url('/assets/backgrounds/birthday-town.png')",
      }}
    >
      <div className="absolute inset-0 bg-black/30" />

      <div className="relative z-10 w-full max-w-xl border-4 border-[#d9ad83] bg-[#29283d]/90 p-8 shadow-[8px_8px_0px_#17182c]">

        <p className="mb-5 text-xs tracking-[0.3em] text-[#e6bd91]">
          WELCOME TO YOUR LITTLE WORLD
        </p>

        <div className="mb-4 text-4xl text-[#f2d6a0]">
          ✦
        </div>

        <h1 className="mb-4 text-5xl font-black tracking-wider text-[#f5d5a3] sm:text-7xl">
          BIRTHDAY
          <span className="block text-[#d99da5]">
            WORLD
          </span>
        </h1>

        <p className="mb-8 text-[#e6d4c7]">
          A little world made just for you.
        </p>

        <div className="flex flex-col items-center gap-5">

          <a
            href="/setup?new=1"
            className="w-full max-w-xs border-2 border-[#f5d5a3] bg-[#b97979] px-10 py-4 font-bold tracking-widest text-white shadow-[5px_5px_0px_#e6bd91] transition hover:-translate-y-1 hover:bg-[#ca898b]"
          >
            NEW GAME
          </a>

          <Link href="/setup" className="text-sm font-bold tracking-wider text-[#f5d5a3] underline">
            CONTINUE
          </Link>

          <Link
            href="/play"
            className="w-full max-w-xs border-2 border-[#d9ad83] bg-[#51435f] px-10 py-4 font-bold tracking-widest text-[#f5d5a3] shadow-[5px_5px_0px_#17182c] transition hover:-translate-y-1 hover:bg-[#6c5579]"
          >
            PLAY DEMO
          </Link>

          <p className="text-xs tracking-wider text-[#b9a8c8]">
            Early development version
          </p>

        </div>

        <p className="mt-10 text-xs tracking-widest text-[#d7c6bd]">
          ✦ EVERY BIRTHDAY HAS A STORY ✦
        </p>

      </div>
    </main>
  );
}
