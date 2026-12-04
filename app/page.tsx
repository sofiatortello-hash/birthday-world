import Link from "next/link";

const actions = [
  { href: "/setup?new=1", label: "New game", detail: "Begin your own birthday story", primary: true },
  { href: "/setup", label: "Continue", detail: "Return to your little world" },
  { href: "/play", label: "Explore demo", detail: "Discover the town" },
];

export default function Home() {
  return (
    <main className="relative isolate flex min-h-dvh flex-col overflow-hidden bg-[#222638] text-[#fff0d5]">
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-cover bg-center" style={{backgroundImage:"url('/assets/backgrounds/birthday-town.png')",imageRendering:"pixelated"}} />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#17182c]/95 via-[#252339]/65 to-[#252339]/15" />
      <header className="flex items-center justify-between px-6 py-5 sm:px-12">
        <span className="text-xs font-bold uppercase tracking-[0.24em]">Birthday World</span>
        <span className="border border-[#e6bd91]/50 bg-[#29283d]/80 px-3 py-2 text-xs">Development preview</span>
      </header>
      <section className="flex flex-1 items-center px-6 py-8 sm:px-12 lg:px-24">
        <div className="w-full max-w-md border-2 border-[#d9ad83] bg-[#29283d]/90 p-6 shadow-[6px_6px_0px_#17182c] sm:p-9">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[#e6bd91]">Every birthday has a story</p>
          <h1 className="text-5xl font-black uppercase leading-none tracking-tight sm:text-7xl">Birthday<span className="block text-[#e6a6ad]">World</span></h1>
          <p className="mb-7 mt-5 max-w-xs text-sm leading-relaxed text-[#e6d4c7]">A little world made just for you. Meet new friends, discover secrets and make memories.</p>
          <nav aria-label="Main menu" className="grid gap-3">
            {actions.map(action => (
              <Link key={action.href} href={action.href} className={`group block min-h-14 border-2 px-4 py-3 transition motion-safe:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fff0d5] ${action.primary ? "border-[#f5d5a3] bg-[#a45e68] shadow-[3px_3px_0px_#e6bd91]" : "border-[#a98d9e] bg-[#40394f] hover:bg-[#51435f]"}`}>
                <span className="flex items-center justify-between font-bold uppercase tracking-widest">{action.label}<span aria-hidden="true">›</span></span>
                <span className="mt-1 block text-xs text-[#fff0d5]/90">{action.detail}</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>
      <footer className="px-6 py-5 text-xs tracking-wider text-[#f5d5a3] sm:px-12">An adventure worth celebrating.</footer>
    </main>
  );
}
