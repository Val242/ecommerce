import Link from "next/link";

const highlights = [
  {
    number: "01",
    title: "Thoughtful finds",
    description: "Everyday pieces chosen for quality, comfort, and lasting style.",
  },
  {
    number: "02",
    title: "Easy shopping",
    description: "A considered collection that makes finding your next favorite simple.",
  },
  {
    number: "03",
    title: "Made for living",
    description: "Useful, well-made essentials for the moments that matter.",
  },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#f7f5ef] text-[#20231f]">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 sm:px-10">
        <Link href="/" className="text-xl font-semibold tracking-tight">
          goodgoods<span className="text-[#66805a]">.</span>
        </Link>
        <Link
          href="/home"
          className="rounded-full border border-[#d9d8d0] px-5 py-2.5 text-sm font-medium transition hover:border-[#20231f] hover:bg-white"
        >
          Visit the shop
        </Link>
      </header>

      <section className="mx-auto grid min-h-[72vh] w-full max-w-7xl items-center gap-12 px-6 py-16 sm:px-10 md:grid-cols-[1.1fr_0.9fr] md:py-24">
        <div className="max-w-2xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.22em] text-[#66805a]">
            Ebong Valentine&apos;s collection
          </p>
          <h1 className="text-5xl font-semibold leading-[1.05] tracking-[-0.05em] sm:text-7xl">
            Good things for
            <br />
            <span className="font-serif font-normal italic">everyday life.</span>
          </h1>
          <p className="mt-7 max-w-lg text-base leading-7 text-[#66685f] sm:text-lg">
            Discover Ebong Valentine&apos;s thoughtfully curated pieces for your
            home and the people in it. Find something you&apos;ll love, and make
            yourself at home.
          </p>
          <Link
            href="/home"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#20231f] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#394335]"
          >
            Explore the collection
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="relative flex min-h-72 items-center justify-center overflow-hidden rounded-[2rem] bg-[#e6e8dc] p-8 sm:min-h-[25rem]">
          <div
            aria-hidden="true"
            className="absolute -right-10 -top-14 h-56 w-56 rounded-full bg-[#d2dac7]"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-16 -left-8 h-64 w-64 rounded-full bg-[#c4cdb9]"
          />
          <div className="relative flex h-48 w-48 rotate-[-6deg] flex-col items-center justify-center rounded-[2.5rem] bg-[#f7f5ef] shadow-[0_24px_60px_rgba(47,55,42,0.12)] sm:h-60 sm:w-60">
            <span className="text-6xl" aria-hidden="true">
              ✳
            </span>
            <span className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#66805a]">
              Live simply
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 pb-20 sm:px-10">
        <div className="grid gap-8 border-t border-[#deddd5] pt-8 md:grid-cols-3 md:gap-10">
          {highlights.map((highlight) => (
            <article key={highlight.number}>
              <p className="text-xs font-medium text-[#89907e]">{highlight.number}</p>
              <h2 className="mt-3 text-lg font-semibold">{highlight.title}</h2>
              <p className="mt-2 max-w-sm text-sm leading-6 text-[#66685f]">
                {highlight.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
