import Link from "next/link";

const categories = ["Home", "Living", "Kitchen", "Accessories"];

const products = [
  {
    name: "Everyday ceramic mug",
    category: "Kitchen",
    price: "$18",
    color: "bg-[#d9c8b4]",
    mark: "01",
  },
  {
    name: "Soft-knit throw",
    category: "Living",
    price: "$64",
    color: "bg-[#d7ddd0]",
    mark: "02",
  },
  {
    name: "Stoneware serving bowl",
    category: "Kitchen",
    price: "$42",
    color: "bg-[#e6d9c9]",
    mark: "03",
  },
  {
    name: "Woven market tote",
    category: "Accessories",
    price: "$32",
    color: "bg-[#d1d6c6]",
    mark: "04",
  },
];

export default function ShopHomePage() {
  return (
    <main className="min-h-screen bg-[#f7f5ef] text-[#20231f]">
      <header className="border-b border-[#e7e5dd]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-5 sm:px-10">
          <Link href="/" className="text-xl font-semibold tracking-tight">
            goodgoods<span className="text-[#66805a]">.</span>
          </Link>
          <nav
            aria-label="Product categories"
            className="hidden items-center gap-7 text-sm text-[#66685f] md:flex"
          >
            {categories.map((category) => (
              <a
                key={category}
                href="#collection"
                className="transition hover:text-[#20231f]"
              >
                {category}
              </a>
            ))}
          </nav>
          <a
            href="#collection"
            className="rounded-full bg-[#20231f] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#394335]"
          >
            Shop collection
          </a>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 sm:px-10 sm:py-20 md:grid-cols-[1fr_0.85fr]">
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#66805a]">
            Ebong Valentine&apos;s collection
          </p>
          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.05] tracking-[-0.05em] sm:text-6xl">
            Make room for
            <br />
            <span className="font-serif font-normal italic">the good stuff.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-[#66685f]">
            Ebong Valentine brings together thoughtful home essentials,
            everyday favorites, and little things that make a space feel like
            yours.
          </p>
          <a
            href="#collection"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#20231f] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#394335]"
          >
            Browse the collection
            <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="relative flex min-h-64 items-center justify-center overflow-hidden rounded-[2rem] bg-[#e6e8dc] px-8 py-12 sm:min-h-80">
          <div
            aria-hidden="true"
            className="absolute -left-12 -top-20 h-56 w-56 rounded-full bg-[#d2dac7]"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -right-10 h-64 w-64 rounded-full bg-[#c4cdb9]"
          />
          <div className="relative flex h-44 w-44 rotate-3 flex-col items-center justify-center rounded-full bg-[#f7f5ef] shadow-[0_24px_60px_rgba(47,55,42,0.12)] sm:h-56 sm:w-56">
            <span className="text-6xl" aria-hidden="true">
              ✳
            </span>
            <span className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#66805a]">
              Find your favorite
            </span>
          </div>
        </div>
      </section>

      <section
        id="collection"
        className="mx-auto max-w-7xl px-6 pb-20 sm:px-10 sm:pb-24"
      >
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#66805a]">
              A few good things
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">
              Shop the edit
            </h2>
          </div>
          <a
            href="#collection"
            className="hidden text-sm font-medium underline decoration-[#b4b8aa] underline-offset-4 sm:inline"
          >
            View all products
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {products.map((product) => (
            <article key={product.name} className="group">
              <div
                className={`flex aspect-[4/5] items-center justify-center overflow-hidden rounded-2xl ${product.color}`}
              >
                <span
                  aria-hidden="true"
                  className="text-6xl font-serif text-[#41483d]/35 transition duration-300 group-hover:scale-110"
                >
                  {product.mark}
                </span>
              </div>
              <div className="flex items-start justify-between gap-3 pt-4">
                <div>
                  <p className="text-xs text-[#818278]">{product.category}</p>
                  <h3 className="mt-1 text-sm font-medium sm:text-base">
                    {product.name}
                  </h3>
                </div>
                <p className="pt-4 text-sm font-medium">{product.price}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#e7e5dd]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-7 text-sm text-[#66685f] sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p>Good things, chosen with care.</p>
          <Link href="/" className="font-medium text-[#20231f] hover:underline">
            Back to welcome page
          </Link>
        </div>
      </footer>
    </main>
  );
}
