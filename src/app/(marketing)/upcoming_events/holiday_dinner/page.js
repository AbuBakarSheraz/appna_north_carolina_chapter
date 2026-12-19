
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Clock,
  MapPin,
  Ticket,
  UtensilsCrossed,
  Users,
  Sparkles,
  ChevronDown,
} from "lucide-react";

export const metadata = {
  title: "APPNA NC Holiday Dinner 2026 | APPNA North Carolina",
  description:
    "Join APPNA North Carolina for a festive Holiday Dinner on Saturday, December 26, 2026, from 5–9 PM at The Terrace in Downtown Raleigh.",
};

const highlights = [
  {
    icon: UtensilsCrossed,
    title: "Dinner & Refreshments",
    desc: "Enjoy a wonderful evening of food, dining, and celebration.",
  },
  {
    icon: Users,
    title: "Family & Community",
    desc: "Reconnect with fellow members, families, and friends.",
  },
  {
    icon: Sparkles,
    title: "Holiday Celebration",
    desc: "Celebrate togetherness, friendship, and the spirit of community.",
  },
];

const faqs = [
  {
    q: "When is the Holiday Dinner?",
    a: "The APPNA NC Holiday Dinner will take place on Saturday, December 26, 2026, from 5:00 PM to 9:00 PM.",
  },
  {
    q: "Where is the event taking place?",
    a: "The event will be held at The Terrace, located at 225 S Wilmington St, 2nd Floor, Raleigh, NC 27601.",
  },
  {
    q: "How can I register for the event?",
    a: "Visit our Events & Tickets page to view the Holiday Dinner event and access registration.",
  },
  {
    q: "Who can attend?",
    a: "APPNA NC members, their families, friends, and the wider community are welcome to join this celebration.",
  },
];

const lightButton =
  "inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold uppercase tracking-wide text-grove-dark transition hover:bg-grove-soft";

const outlineButton =
  "inline-flex items-center gap-2 rounded-full border border-white/50 px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-white/10";

const eyebrowLight =
  "text-xs font-semibold uppercase tracking-widest text-white/85";

const eyebrowDark =
  "text-xs font-semibold uppercase tracking-widest text-ridge";

const sectionTitle =
  "mt-3 font-display text-3xl font-medium leading-tight sm:text-4xl";

export default function HolidayDinnerPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-linear-to-br from-grove-dark via-grove-dark to-grove text-white">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:px-8">

          <div>
            <p className={eyebrowLight}>
              APPNA North Carolina Presents
            </p>

            <h1 className="mt-4 font-display text-5xl font-medium leading-tight sm:text-6xl lg:text-7xl">
              Holiday
              <span className="block text-gold">Dinner 2026</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/85 sm:text-lg">
              Join APPNA North Carolina for a festive evening of delicious
              food, meaningful connections, and celebration with fellow
              members, families, and friends. Let's come together to celebrate
              the holiday season and strengthen our community bonds.
            </p>

            <div className="mt-8 space-y-4 text-sm text-white/85">
              <div className="flex items-center gap-3">
                <CalendarDays size={19} className="shrink-0 text-gold" />
                Saturday, December 26, 2026
              </div>

              <div className="flex items-center gap-3">
                <Clock size={19} className="shrink-0 text-gold" />
                5:00 PM – 9:00 PM
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={19} className="mt-0.5 shrink-0 text-gold" />
                The Terrace, Downtown Raleigh
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/events" className={lightButton}>
                <Ticket size={17} />
                Get Tickets
              </Link>

              <a href="#venue" className={outlineButton}>
                Event Venue
                <ArrowRight size={16} />
              </a>
            </div>
          </div>

          {/* Event Flyer */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-3 rounded-2xl border border-gold/30" />

            <div className="relative overflow-hidden rounded-xl border border-white/20 bg-white p-2 shadow-2xl">
              <Image
                src="/future_events/Holiday_Dinner.png"
                alt="APPNA NC Holiday Dinner December 26, 2026 event flyer"
                width={1000}
                height={1400}
                priority
                className="h-auto w-full rounded-lg object-contain"
                sizes="(max-width: 768px) 90vw, 450px"
              />
            </div>
          </div>

        </div>
      </section>

      {/* EVENT HIGHLIGHTS */}
      <section
        id="included"
        className="relative z-10 mx-auto -mt-8 max-w-7xl px-5 pb-16 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-xl border border-line bg-card p-6 shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-grove-soft text-grove">
                  <Icon size={22} />
                </div>

                <h3 className="mt-5 font-display text-2xl font-medium text-grove-dark">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-ink-soft">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ABOUT THE CELEBRATION */}
      <section className="bg-grove-soft py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-6 md:grid-cols-2 lg:px-8">

          <div>
            <p className={eyebrowDark}>Celebrate Together</p>

            <h2 className={`${sectionTitle} text-grove-dark`}>
              An Evening of Connection, Celebration & Togetherness
            </h2>

            <p className="mt-5 leading-8 text-ink-soft">
              The APPNA NC Holiday Dinner is an opportunity to bring our
              community together in a warm and welcoming atmosphere.
              Celebrate the holiday season, enjoy wonderful food, reconnect
              with friends, and create lasting memories with fellow members
              and their families.
            </p>

            <p className="mt-4 leading-8 text-ink-soft">
              Whether you are a long-standing member or joining us for the
              first time, we look forward to welcoming you for a memorable
              evening in Downtown Raleigh.
            </p>

            <Link
              href="/events"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-grove transition hover:text-ridge"
            >
              Explore Event Tickets
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-line shadow-xl">
            <Image
              src="/future_events/Holiday_Dinner.png"
              alt="APPNA NC Holiday Dinner celebration"
              width={1000}
              height={1400}
              className="h-auto w-full object-cover"
              sizes="(max-width: 768px) 90vw, 550px"
            />
          </div>

        </div>
      </section>

      {/* VENUE */}
      <section
        id="venue"
        className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-16 sm:px-6 sm:py-20 md:grid-cols-2 lg:px-8"
      >
        <div>
          <p className={eyebrowDark}>Event Location</p>

          <h2 className={`${sectionTitle} text-grove-dark`}>
            The Terrace, Downtown Raleigh
          </h2>

          <p className="mt-4 leading-7 text-ink-soft">
            Join us at The Terrace for an evening of celebration in the
            heart of Downtown Raleigh.
          </p>

          <div className="mt-7 space-y-5 text-sm text-ink-soft">
            <div className="flex items-start gap-3">
              <MapPin
                size={19}
                className="mt-0.5 shrink-0 text-grove"
              />
              <div>
                <p className="font-semibold text-ink">Venue Address</p>
                <p className="mt-1">
                  225 S Wilmington St, 2nd Floor,
                  Raleigh, NC 27601
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CalendarDays
                size={19}
                className="mt-0.5 shrink-0 text-grove"
              />
              <div>
                <p className="font-semibold text-ink">Event Date</p>
                <p className="mt-1">Saturday, December 26, 2026</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock
                size={19}
                className="mt-0.5 shrink-0 text-grove"
              />
              <div>
                <p className="font-semibold text-ink">Event Time</p>
                <p className="mt-1">5:00 PM – 9:00 PM</p>
              </div>
            </div>
          </div>

          <a
            href="https://maps.app.goo.gl/fVckKfwu35bN48Ek8"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-grove px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-grove-dark"
          >
            <MapPin size={17} />
            Get Directions
            <ArrowRight size={15} />
          </a>
        </div>

        <a
          href="https://maps.app.goo.gl/fVckKfwu35bN48Ek8"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex aspect-video flex-col items-center justify-center gap-4 rounded-2xl border border-line bg-card shadow-sm transition hover:border-grove"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-grove-soft text-grove transition group-hover:scale-110">
            <MapPin size={30} />
          </div>

          <div className="text-center">
            <p className="font-semibold text-ink">
              The Terrace, Raleigh
            </p>
            <p className="mt-1 text-sm text-ink-soft">
              Open location in Google Maps
            </p>
          </div>
        </a>
      </section>

      {/* FAQ */}
      <section className="bg-grove-soft py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
          <p className={eyebrowDark}>Event Information</p>

          <h2 className={`${sectionTitle} text-grove-dark`}>
            Frequently Asked Questions
          </h2>

          <div className="mt-8 rounded-xl border border-line bg-card px-6 shadow-sm">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group border-b border-line last:border-b-0"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-sm font-semibold text-ink sm:text-base">
                  {faq.q}

                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-grove transition-transform duration-300 group-open:rotate-180"
                  />
                </summary>

                <p className="pb-5 pr-8 text-sm leading-7 text-ink-soft">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-linear-to-br from-grove-dark to-grove text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-16 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="max-w-2xl">
            <p className={eyebrowLight}>APPNA North Carolina</p>

            <h2 className="mt-3 font-display text-3xl font-medium sm:text-4xl">
              Let's Celebrate Together!
            </h2>

            <p className="mt-4 leading-7 text-white/85">
              We look forward to celebrating the holiday season with you.
              Join us for an evening of friendship, food, and community.
            </p>
          </div>

          <Link href="/events" className={lightButton}>
            <Ticket size={17} />
            Get Your Tickets
          </Link>
        </div>
      </section>
    </>
  );
}
