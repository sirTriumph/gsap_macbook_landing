const features = [
  { icon: "/feature-icon1.svg", title: "Power through anything.", body: "A next-generation chip delivers the speed and efficiency to take your biggest ideas further." },
  { icon: "/feature-icon2.svg", title: "A smarter kind of magic.", body: "Powerful tools and intelligent features help your everyday workflow feel effortless." },
  { icon: "/feature-icon4.svg", title: "Go all day. And then some.", body: "Work, create, and explore with battery life designed to keep up with you." },
];

function ArrowIcon() {
  return <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4"><path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export default function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#08090d] text-white selection:bg-sky-300 selection:text-slate-950">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-10">
        <a href="#home" aria-label="MacBook home" className="flex items-center gap-2 text-lg font-semibold tracking-tight"><span className="text-2xl">⌘</span> MacBook</a>
        <nav aria-label="Main navigation" className="hidden items-center gap-8 text-sm text-white/65 md:flex">
          <a className="transition hover:text-white" href="#features">Features</a>
          <a className="transition hover:text-white" href="#design">Design</a>
          <a className="transition hover:text-white" href="#buy">Buy</a>
        </nav>
        <a href="#buy" className="rounded-full bg-white px-5 py-2 text-sm font-medium text-slate-950 transition hover:bg-sky-100">Explore MacBook</a>
      </header>

      <section id="home" className="relative mx-auto flex min-h-[680px] max-w-7xl flex-col items-center px-6 pb-20 pt-20 text-center sm:px-10 sm:pt-28">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-24 -z-0 h-80 w-[min(90vw,800px)] -translate-x-1/2 rounded-full bg-sky-500/15 blur-[120px]" />
        <p className="relative text-xs font-semibold uppercase tracking-[0.3em] text-sky-300">Designed for what’s next</p>
        <h1 className="relative mt-6 max-w-4xl text-5xl font-semibold leading-[1.03] tracking-[-0.06em] sm:text-7xl lg:text-8xl">A little more <span className="bg-gradient-to-r from-sky-200 via-white to-violet-300 bg-clip-text text-transparent">wow.</span></h1>
        <p className="relative mt-6 max-w-xl text-base leading-7 text-white/60 sm:text-lg">Meet the MacBook that makes room for your biggest ideas. Beautifully capable, remarkably light, and ready when inspiration strikes.</p>
        <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
          <a href="#buy" className="inline-flex items-center gap-2 rounded-full bg-sky-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-200">Discover MacBook <ArrowIcon /></a>
          <a href="#features" className="rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white transition hover:border-white/50">See what’s new</a>
        </div>
        <div id="design" className="relative mt-14 w-full max-w-5xl sm:mt-16">
          <div className="absolute inset-x-1/4 bottom-4 h-10 rounded-full bg-sky-400/30 blur-3xl" />
          <img src="/laptop.png" alt="MacBook laptop shown at an angle" className="relative mx-auto w-full object-contain drop-shadow-[0_35px_80px_rgba(56,189,248,0.12)]" />
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-6 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-300">Made to move you</p>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">More than a pretty face.</h2>
          <p className="mt-5 leading-7 text-white/55">Everything you need to do your best work, wrapped in a design you’ll love to open every day.</p>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {features.map((feature) => (
            <article key={feature.title} className="rounded-3xl border border-white/10 bg-white/[0.035] p-7 transition duration-300 hover:-translate-y-1 hover:border-sky-300/30 hover:bg-white/[0.06] sm:p-8">
              <img src={feature.icon} alt="" aria-hidden="true" className="h-12 w-12 object-contain" />
              <h3 className="mt-8 text-xl font-semibold tracking-tight">{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/55">{feature.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="buy" className="mx-6 mb-20 rounded-[2rem] border border-white/10 bg-gradient-to-br from-sky-300/10 via-white/[0.04] to-violet-300/10 px-6 py-16 text-center sm:mx-10 sm:px-10 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-300">Your next chapter</p>
        <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">Big ideas look good on you.</h2>
        <p className="mx-auto mt-4 max-w-lg text-white/55">Find the MacBook that fits your work, your world, and everything you’re about to make.</p>
        <a href="mailto:hello@example.com?subject=MacBook%20enquiry" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-100">Get in touch <ArrowIcon /></a>
      </section>
      <footer className="mx-auto flex max-w-7xl flex-col gap-3 border-t border-white/10 px-6 py-7 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <span>© {new Date().getFullYear()} MacBook concept. Design exploration.</span>
        <a href="#home" className="transition hover:text-white/70">Back to top ↑</a>
      </footer>
    </main>
  );
}
