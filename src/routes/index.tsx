import { createFileRoute } from "@tanstack/react-router";
import logoAsset from "@/assets/mre-logo-golden.png";
import millieAsset from "@/assets/millie-therapist.jpg";
import hero from "@/assets/hero-sand.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MRE Massage Therapy | Cardiff" },
      { name: "description", content: "Professional massage therapy in Cardiff. Sports, Swedish and Hot Stone massage to ease tension and restore balance." },
      { property: "og:title", content: "MRE Massage Therapy | Cardiff" },
      { property: "og:description", content: "Sports, Swedish and Hot Stone massage in Cardiff." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const BOOK = "https://www.fresha.com/a/mre-massage-therapy-cardiff-fitness-quarter-hemingway-road-wu99h8k2/all-offer?venue=true&entryPoint=book_now_link";
const groups = [
  {
    title: "Swedish & Hot Stone",
    services: [
      { name: "Back, Neck & Shoulders", desc: "Relieves upper-body tension — ideal for desk jobs and poor posture. Eases headaches and stiffness.", time: "30 min", price: "£35" },
      { name: "Back, Neck & Shoulders Hot Stone", desc: "Warm stones melt away tension across your back, neck and shoulders.", time: "30 min", price: "£45" },
      { name: "Full Body Swedish", desc: "Long, flowing strokes focused on key areas of tension — perfect when short on time.", time: "30 min", price: "£45" },
      { name: "Full Body Swedish", desc: "A gentle full-body massage to relax muscles, improve circulation and reduce stress.", time: "50 min", price: "£60" },
      { name: "Full Body Hot Stone", desc: "Deep, warming full-body relaxation using heated stones.", time: "50 min", price: "£70" },
    ],
  },
  {
    title: "Sports Massage",
    services: [
      { name: "Sports Massage — 1 Treatment Area", desc: "Ideal for one section of the body. Deep tissue techniques, stretching and focused pressure to relieve tension and support recovery.", time: "30 min", price: "£40" },
      { name: "Sports Massage — 2 Treatment Areas", desc: "One heavier session on a single area, or lighter maintenance across two. Built for athletes and active bodies.", time: "40 min", price: "£50" },
    ],
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="brand-header mx-auto max-w-7xl px-6 py-6">
        <a href="/" className="brand-glow justify-self-start">
          <img src={logoAsset.url} alt="MRE Massage Therapy logo" width={1200} height={1045} className="brand-raised-logo h-auto object-contain" />
        </a>
        <span className="brand-title brand-glow font-display font-semibold">Massage Therapy</span>
        <a href={BOOK} target="_blank" rel="noreferrer" className="brand-book btn-primary justify-self-end whitespace-nowrap">Book now</a>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-24 pt-8 md:grid-cols-2">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-primary">Now open in Cardiff</p>
          <h1 className="font-display text-5xl leading-[1.05] md:text-7xl">Move.<br /><em className="text-primary">Recover.</em><br />Empower.</h1>
          <p className="mt-6 max-w-md text-lg text-muted-foreground">Sports, Swedish and Hot Stone massage at the Fitness Quarter, Cardiff Bay — with free on-site parking.</p>
          <div className="mt-8 flex gap-4">
            <a href={BOOK} target="_blank" rel="noreferrer" className="btn-primary">Book a session</a>
            <a href="#services" className="btn-ghost">View treatments</a>
          </div>
        </div>
        <img src={hero} alt="A calm massage bed in warm golden sand tones" width={1024} height={1280} className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-soft" />
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2">
        <img src={millieAsset.url} alt="Millie, massage therapist at MRE Massage Therapy" width={1200} height={679} className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-soft" />
        <div>
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-primary">Meet your therapist</p>
          <h2 className="font-display text-4xl md:text-5xl">Hello, I'm Millie</h2>
          <p className="mt-6 max-w-md text-lg text-muted-foreground">I'm the therapist behind MRE Massage Therapy. Whether you're training hard, sitting at a desk all day, or simply need to switch off, every session is tailored to what your body needs that day.</p>
          <p className="mt-4 max-w-md text-lg text-muted-foreground">You'll find me at the Fitness Quarter on Hemingway Road, Cardiff Bay — with free on-site parking.</p>
          <div className="mt-8">
            <a href={BOOK} target="_blank" rel="noreferrer" className="btn-primary">Book with Millie</a>
          </div>
        </div>
      </section>

      <section id="services" className="bg-secondary py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-4xl md:text-5xl">Treatments</h2>
          <div className="mt-12 space-y-14">
            {groups.map((g) => (
              <div key={g.title}>
                <h3 className="text-sm uppercase tracking-[0.3em] text-primary">{g.title}</h3>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  {g.services.map((s) => (
                    <div key={s.name + s.time} className="rounded-2xl bg-card p-8 transition-transform hover:-translate-y-1">
                      <div className="flex items-baseline justify-between">
                        <h4 className="font-display text-2xl">{s.name}</h4>
                        <span className="text-sm text-muted-foreground">{s.time} · {s.price}</span>
                      </div>
                      <p className="mt-3 text-muted-foreground">{s.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <p className="font-display text-3xl italic leading-snug md:text-4xl">"Every treatment is shaped around you — <span className="block whitespace-nowrap text-xl sm:text-3xl md:text-4xl">your body, your goals, your pace."</span></p>
      </section>

      <section className="bg-primary py-24 text-primary-foreground">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h2 className="font-display text-4xl md:text-5xl">Ready to feel better?</h2>
          <p className="mx-auto mt-4 max-w-md opacity-80">Fitness Quarter, Hemingway Road, Cardiff Bay · Free parking</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href={BOOK} target="_blank" rel="noreferrer" className="btn-light">Book on Fresha</a>
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-sm text-muted-foreground">© {new Date().getFullYear()} MRE Massage Therapy · Cardiff</footer>
    </div>
  );
}
