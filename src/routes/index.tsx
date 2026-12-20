import { ArrowDownRight, ArrowRight, Clock3, Flame, MapPin, Star } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

const dishes = [
  {
    name: "The Cozy Burger",
    detail: "Smash patty, aged cheddar, house pickles, secret sauce",
    price: "$18",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85",
    alt: "Juicy cheeseburger stacked with fresh toppings",
  },
  {
    name: "Ember-Roasted Chicken",
    detail: "Half chicken, lemon herb butter, crispy potatoes",
    price: "$24",
    image:
      "https://images.unsplash.com/photo-159810344209ede37a6d9e7bb?auto=format&fit=crop&w=900&q=85",
    alt: "Golden roasted chicken served with herbs",
  },
  {
    name: "Wood-Fired Veggies",
    detail: "Market vegetables, whipped feta, toasted sourdough",
    price: "$16",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=85",
    alt: "A colorful bowl of fresh seasonal vegetables",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cozy Grill & Go | Good food, good company" },
      {
        name: "description",
        content:
          "Fire-kissed comfort food, easygoing hospitality, and a table waiting for you at Cozy Grill & Go.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-stone-100 text-stone-900">
      <section className="relative overflow-hidden bg-stone-900 text-stone-100">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=2000&q=90"
            alt=""
            className="h-full w-full object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-900 via-stone-900/90 to-stone-900/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-stone-900/60" />
        </div>

        <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
          <a href="#" className="flex items-center gap-3" aria-label="Cozy Grill and Go home">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-400 text-stone-900">
              <Flame size={23} strokeWidth={2.2} />
            </span>
            <span className="leading-tight">
              <span className="block text-lg font-bold tracking-wide">COZY</span>
              <span className="block text-[10px] font-semibold tracking-[0.24em] text-orange-200">
                GRILL &amp; GO
              </span>
            </span>
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-9 text-sm md:flex">
            <a className="transition-colors hover:text-orange-200" href="#menu">
              Our menu
            </a>
            <a className="transition-colors hover:text-orange-200" href="#story">
              Our story
            </a>
            <a className="transition-colors hover:text-orange-200" href="#visit">
              Find us
            </a>
          </nav>

          <a
            href="#visit"
            className="rounded-full border border-stone-100/50 px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] transition-colors hover:border-orange-400 hover:bg-orange-400 hover:text-stone-900"
          >
            Come on in
          </a>
        </header>

        <div className="relative z-10 mx-auto grid min-h-[620px] max-w-7xl items-center gap-10 px-6 pb-20 pt-14 md:min-h-[690px] md:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:pb-28">
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-stone-100/20 bg-black/15 px-4 py-2 text-xs font-medium tracking-wide text-orange-100">
              <Star size={13} fill="currentColor" />A neighborhood kind of good
            </div>
            <h1 className="max-w-xl text-5xl font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
              Good food.
              <br />
              <span className="font-serif italic font-normal text-orange-200">Good company.</span>
              <br />
              No fuss.
            </h1>
            <p className="mt-7 max-w-md text-base leading-7 text-stone-100/75 sm:text-lg">
              Fire-kissed favorites, cold drinks, and the kind of welcome that makes you stay a
              little longer.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#menu"
                className="inline-flex items-center gap-3 rounded-full bg-orange-400 px-6 py-4 text-sm font-bold text-stone-900 transition-transform hover:-translate-y-0.5"
              >
                See what’s cooking <ArrowRight size={17} />
              </a>
              <a
                href="#story"
                className="px-3 py-3 text-sm font-semibold text-stone-100/80 hover:text-white"
              >
                Get to know us
              </a>
            </div>
          </div>

          <div className="relative mx-auto hidden w-full max-w-[470px] md:block">
            <div className="absolute -right-4 -top-5 h-32 w-32 rounded-full border border-orange-200/50" />
            <div className="absolute -bottom-5 -left-5 h-28 w-28 rounded-full bg-orange-400/20 blur-2xl" />
            <div className="relative rotate-2 overflow-hidden rounded-[48%_48%_18px_18px] border border-white/15 p-2">
              <img
                className="h-[460px] w-full rounded-[48%_48%_14px_14px] object-cover"
                src="https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1000&q=90"
                alt="A sizzling grilled steak fresh from the fire"
              />
            </div>
            <div className="absolute -bottom-4 left-0 rounded-2xl border border-white/10 bg-stone-800/95 px-5 py-4 shadow-xl">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-200">
                Made over real fire
              </p>
              <p className="mt-1 text-sm font-medium">Fresh off the grill, every day.</p>
            </div>
          </div>
        </div>

        <a
          href="#menu"
          aria-label="Scroll to the menu"
          className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/60 md:flex"
        >
          Scroll for the good stuff <ArrowDownRight size={15} />
        </a>
      </section>

      <section id="menu" className="mx-auto max-w-7xl scroll-mt-8 px-6 py-20 lg:px-10 lg:py-28">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-800">
              Straight from our grill
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight sm:text-5xl">
              The crowd favorites
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-stone-600">
            Big-hearted plates, made with good ingredients and a little smoke. There’s always
            something new on the specials board.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {dishes.map((dish, index) => (
            <article
              key={dish.name}
              className="group overflow-hidden rounded-2xl border border-stone-200 bg-stone-50 transition-transform hover:-translate-y-1"
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.alt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-stone-100 text-xs font-bold">
                  0{index + 1}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-serif text-2xl font-medium">{dish.name}</h3>
                  <span className="pt-1 text-sm font-bold text-orange-800">{dish.price}</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-stone-600">{dish.detail}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-5 text-xs text-stone-500">
          A little heads-up: our menu changes with the seasons.
        </p>
      </section>

      <section id="story" className="scroll-mt-8 bg-stone-200">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 lg:px-10 lg:py-24">
          <div className="relative mx-auto w-full max-w-lg">
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=85"
              alt="A warmly lit restaurant table ready for dinner"
              className="h-[390px] w-full rounded-2xl object-cover"
            />
            <div className="absolute -bottom-5 -right-3 rounded-xl bg-orange-400 px-5 py-4 text-stone-900 shadow-lg sm:-right-5">
              <p className="font-serif text-3xl font-semibold">Made with</p>
              <p className="text-xs font-bold uppercase tracking-[0.16em]">a little extra love</p>
            </div>
          </div>
          <div className="max-w-xl md:pl-3">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-800">
              A table for everyone
            </p>
            <h2 className="mt-4 font-serif text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
              Good things happen around the grill.
            </h2>
            <p className="mt-6 text-base leading-7 text-stone-600">
              Cozy Grill &amp; Go started with a simple idea: make honest, satisfying food and make
              everyone feel at home. We cook over open flame, source what’s good and local, and
              always save room at the table.
            </p>
            <a
              href="#visit"
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-orange-800 hover:gap-3"
            >
              Come meet your new regular spot <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <section id="visit" className="scroll-mt-8 bg-stone-900 text-stone-100">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-[1fr_0.8fr] lg:px-10 lg:py-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-200">
              Your seat’s waiting
            </p>
            <h2 className="mt-4 max-w-lg font-serif text-4xl font-medium leading-tight sm:text-5xl">
              Drop by hungry. Leave happy.
            </h2>
            <div className="mt-9 grid gap-6 sm:grid-cols-2">
              <div className="flex gap-3">
                <MapPin className="mt-1 shrink-0 text-orange-200" size={19} />
                <div>
                  <h3 className="text-sm font-bold">Find our table</h3>
                  <p className="mt-2 text-sm leading-6 text-white/65">
                    Address details
                    <br />
                    coming soon
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock3 className="mt-1 shrink-0 text-orange-200" size={19} />
                <div>
                  <h3 className="text-sm font-bold">When we’re cooking</h3>
                  <p className="mt-2 text-sm leading-6 text-white/65">
                    Hours are being
                    <br />
                    finalized
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 rounded-full bg-orange-400 px-5 py-3 text-sm font-bold text-stone-900 hover:bg-orange-300"
              >
                Browse the menu <ArrowRight size={15} />
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <Flame className="text-orange-200" size={20} />
              <h3 className="font-serif text-2xl">Come as you are</h3>
            </div>
            <p className="mt-5 text-sm leading-7 text-white/65">
              Family dinner, post-work bite, or just because it’s Tuesday — there’s always a place
              for you here.
            </p>
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-200">
                Good to know
              </p>
              <ul className="mt-4 space-y-3 text-sm text-white/75">
                <li className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-400" /> Walk-ins always
                  welcome
                </li>
                <li className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-400" /> Takeout made fresh to
                  order
                </li>
                <li className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-400" /> Bring the whole crew
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-stone-950 px-6 py-6 text-center text-xs text-white/50">
        <p>© {new Date().getFullYear()} Cozy Grill &amp; Go. Good food, good company.</p>
      </footer>
    </main>
  );
}
