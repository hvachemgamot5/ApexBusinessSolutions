import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop | Apex Business Solutions",
  description:
    "Explore the upcoming Apex marketplace for home, fashion, kitchen, office, business and digital products. Product listings will be published after supplier and fulfilment checks.",
  alternates: {
    canonical: "/shop",
  },
};

const categories = [
  {
    number: "01",
    title: "Home & Living",
    description: "Home décor, furnishings, storage and everyday home essentials.",
    examples: "Décor · Textiles · Storage",
  },
  {
    number: "02",
    title: "Fashion & Textiles",
    description: "Clothing, accessories and textile products from verified suppliers.",
    examples: "Apparel · Accessories · Fabrics",
  },
  {
    number: "03",
    title: "Kitchen & Dining",
    description: "Practical products for cooking, dining and everyday kitchen use.",
    examples: "Kitchen tools · Dining · Organization",
  },
  {
    number: "04",
    title: "Office & Business",
    description: "Useful supplies and accessories for work, study and small businesses.",
    examples: "Stationery · Desk accessories · Supplies",
  },
  {
    number: "05",
    title: "Electronics & Accessories",
    description: "Selected everyday technology accessories, subject to supplier and compliance checks.",
    examples: "Computer accessories · Cables · Peripherals",
  },
  {
    number: "06",
    title: "Digital Products",
    description: "Downloadable templates, spreadsheets and practical business resources from Apex.",
    examples: "Bookkeeping toolkit · Templates · Guides",
  },
];

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5">
          <a href="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-sky-400 text-lg font-black text-white">A</span>
            <span>
              <span className="block font-bold tracking-tight">Apex Business Solutions</span>
              <span className="block text-xs text-slate-500">Business support & online shop</span>
            </span>
          </a>
          <a href="/" className="text-sm font-semibold text-blue-700 hover:text-blue-900">Back to home</a>
        </div>
      </header>

      <section className="bg-slate-950 px-5 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[.2em] text-sky-300">The Apex marketplace</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-black leading-tight tracking-tight sm:text-6xl">
            Useful products for work, home and everyday life.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            We are building a curated online shop for customers in India and around the world, bringing together selected supplier products and practical digital resources.
          </p>
          <div className="mt-8 inline-flex rounded-full border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm font-semibold text-amber-200">
            Store preparation in progress — product listings and checkout are not live yet
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[.2em] text-blue-700">Explore categories</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">What we plan to bring together</h2>
          <p className="mt-4 leading-7 text-slate-600">
            These are planned categories, not currently available products. We will publish individual items only after checking the supplier, product details, pricing, delivery coverage and returns process.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <article key={category.number} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 font-black text-blue-700">
                {category.number}
              </div>
              <h3 className="mt-6 text-xl font-bold">{category.title}</h3>
              <p className="mt-3 min-h-14 leading-7 text-slate-600">{category.description}</p>
              <p className="mt-5 border-t border-slate-100 pt-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                {category.examples}
              </p>
              <p className="mt-4 text-sm font-semibold text-amber-700">Supplier sourcing in progress</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-blue-50 px-5 py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-3xl border border-blue-100 bg-white p-8 shadow-sm md:flex-row md:items-center md:justify-between md:p-10">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[.2em] text-blue-700">Help shape the shop</p>
            <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">Looking for a particular product?</h2>
            <p className="mt-3 leading-7 text-slate-600">
              Tell us what you would like to see. We will consider customer requests while reviewing suitable suppliers and delivery options.
            </p>
          </div>
          <a href="/#contact" className="inline-flex shrink-0 items-center justify-center rounded-xl bg-blue-700 px-6 py-3.5 font-bold text-white hover:bg-blue-800">
            Contact Apex
          </a>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white px-5 py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Apex Business Solutions.</p>
          <div className="flex gap-5">
            <a href="/privacy-policy" className="hover:text-blue-700">Privacy policy</a>
            <a href="/" className="hover:text-blue-700">Home</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
