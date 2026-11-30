import Link from "next/link";
import { ArrowUpRight, Armchair, BadgeCheck, Car, IdCard, Luggage, Plane, Satellite, Snowflake } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { AnswerBox, Breadcrumbs, FaqSection } from "@/components/blocks";
import { CtaBanner } from "@/components/sections";
import { Btn, JsonLd, SectionHeading } from "@/components/ui";
import { Reveal, Tilt } from "@/components/motion";
import { areas, site, waLink } from "@/lib/content";
import { faqs } from "@/lib/generated";
import { meta } from "@/lib/seo";

export const metadata = meta("urbania", "/force-urbania-rental-bangalore");

// Urbania is not in the fleet[] data yet (no photos of our own vehicle); its tariff lives here.
const urbania = { local: 7500, day12: 10500, airport: 4800, extraKm: 28, extraHr: 400, rateMin: 32, rateMax: 36, bata: 600 };
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const features = [
  { I: Car, t: "Monocoque body", d: "Built like a car rather than a body bolted onto a truck frame, so the ride is smoother and the cabin quieter on long highway runs." },
  { I: Armchair, t: "Reclining captain seats", d: "Individual reclining seats with a walk-through aisle, so nobody climbs over a neighbour to get in or out." },
  { I: Snowflake, t: "Roof AC for every row", d: "Roof-mounted air conditioning with vents along the cabin keeps the back rows as cool as the front." },
  { I: Luggage, t: "Rear luggage boot", d: "A dedicated boot behind the last row takes large check-in suitcases, keeping the aisle clear for airport and outstation trips." },
  { I: Satellite, t: "AIS-140 GPS", d: "Government-certified live tracking and an 80 km/h speed governor on a Yellow Board commercial registration." },
  { I: IdCard, t: "Verified driver", d: "A police-verified, commercially badged driver who knows Bangalore traffic and South Indian ghat roads." },
];

const compare = [
  ["Best for", "Up to 12 people on a budget", "10 to 16 people who want comfort", "17 to 21 people"],
  ["Seats", "12+1, 1x2 layout", "15+1 or 16+1, reclining captain seats", "21+1, 2x2 pushback seats"],
  ["8 hr / 80 km in Bangalore", "₹4,500", inr(urbania.local), "₹6,500"],
  ["Outstation per km", "₹20 – ₹24", `₹${urbania.rateMin} – ₹${urbania.rateMax}`, "₹30 – ₹34"],
  ["Driver bata per day", "₹500", inr(urbania.bata), "₹600"],
  ["Ride", "Body on truck frame", "Monocoque, car-like", "Coach body on Mercedes chassis"],
];

const tables = [
  {
    tag: "Bangalore city",
    title: "Local & airport packages",
    rows: [["8 hours / 80 km", inr(urbania.local)], ["12 hours / 120 km", inr(urbania.day12)], ["Extra kilometre", `₹${urbania.extraKm} / km`], ["Extra hour", `₹${urbania.extraHr} / hr`], ["Kempegowda Airport (BLR) one way", `From ${inr(urbania.airport)}`]],
    note: "*Tolls, airport parking and parking at venues are paid at actuals.",
    cta: ["/contact?vehicle=urbania&trip=local", "Book for a local trip"],
  },
  {
    tag: "Outstation",
    title: "South India trips from Bangalore",
    rows: [["Per kilometre", `₹${urbania.rateMin} – ₹${urbania.rateMax} / km`], ["Minimum billing", "300 km per day"], ["Driver bata", `${inr(urbania.bata)} / day`], ["Interstate permit", "At actual RTO rates"], ["Tolls (FASTag)", "At actuals"]],
    note: "*Kilometres run garage to garage from our Nagadevanahalli base. GST invoice on request.",
    cta: ["/contact?vehicle=urbania&trip=outstation", "Get an outstation quote"],
  },
];

const uses = [
  { I: Plane, t: "Airport runs for guests", d: "Pick up a visiting team or wedding family at Kempegowda Airport with room for every suitcase, from ₹4,800 one way." },
  { I: BadgeCheck, t: "Corporate delegations", d: "Client visits, leadership offsites and plant tours in Whitefield, Electronic City and Manyata, where a premium van makes the right impression." },
  { I: Armchair, t: "Weekend trips for families", d: "Coorg, Chikmagalur, Ooty and Mysore with grandparents on board: the reclining seats and smooth ride make long days easier." },
];

export default function UrbaniaPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Force Urbania Rental", path: "/force-urbania-rental-bangalore" }]} />
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { href: "/fleet", label: "Fleet" }, { label: "Force Urbania Rental" }]}
        eyebrow="15 & 16 seater luxury van with driver"
        title="Force Urbania Rental"
        accent="in Bangalore"
        lede={`Hire a 15 or 16 seater Force Urbania with a verified driver from ${inr(urbania.local)} a day. Reclining captain seats, a car-like monocoque ride, roof AC and a rear luggage boot, for airport runs, corporate guests and weekend trips out of Bangalore.`}
        image="/images/coach/coach-interior-seats.jpg"
        imageAlt="Coach interior, Shanvi Tours & Travels Bangalore"
        aside={
          <div className="rounded-[30px] p-3 glass-strong">
            <dl className="px-3 py-2 text-sm">
              {[
                ["Bangalore city", inr(urbania.local), "8h / 80km"],
                ["Full day", inr(urbania.day12), "12h / 120km"],
                ["Airport (BLR)", inr(urbania.airport), "one way"],
                ["Outstation", `₹${urbania.rateMin} – ₹${urbania.rateMax}`, "/ km"],
              ].map(([k, a, b]) => (
                <div key={k} className="flex items-baseline justify-between border-b border-line py-3">
                  <dt className="text-muted">{k}</dt>
                  <dd className="display text-2xl">
                    {a} <span className="font-sans text-xs font-bold text-muted">{b}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <Link href="/contact?vehicle=urbania" className="mt-2 flex h-13 items-center justify-center gap-2 rounded-full bg-forest py-4 font-extrabold text-white">
              Check availability for your dates <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        }
      >
        <div className="flex flex-wrap gap-3">
          <Btn href="/contact?vehicle=urbania">Book the Urbania</Btn>
          <Btn href={waLink("Hi Shanvi Tours, need tariff and availability for the Force Urbania in Bangalore")} external variant="wa">
            WhatsApp dispatch
          </Btn>
        </div>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold text-muted">
          {["Yellow Board commercial", "AIS-140 GPS", "GST invoices", "No surge pricing"].map((x) => (
            <li key={x} className="flex items-center gap-2">
              <BadgeCheck className="h-4 w-4 text-forest" /> {x}
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="alt py-24">
        <div className="wrap">
          <AnswerBox title="Quick answer: Force Urbania rental price in Bangalore" chips={["15+1 or 16+1 seats", "Groups of 10 to 16", "Reclining captain seats", "Driver included"]}>
            <p>
              Renting a <strong>Force Urbania in Bangalore</strong> from Shanvi Tours &amp; Travels costs <strong>{inr(urbania.local)} for 8 hours / 80 km</strong>, with extra kilometres at ₹{urbania.extraKm}/km and extra hours at ₹{urbania.extraHr}/hr. A 12 hour / 120 km day is <strong>{inr(urbania.day12)}</strong>, and a one-way Kempegowda Airport transfer starts at <strong>{inr(urbania.airport)}</strong>.
            </p>
            <p>
              Outstation trips are billed at <strong>₹{urbania.rateMin} to ₹{urbania.rateMax} per km</strong> with a 300 km/day minimum and a driver bata of <strong>{inr(urbania.bata)} per day</strong>; tolls, parking and interstate permits are paid at actuals. The Urbania seats 15 or 16 passengers plus the driver and comes with a verified driver, Yellow Board registration and AIS-140 GPS.
            </p>
          </AnswerBox>
        </div>
      </section>

      <section className="py-28">
        <div className="wrap">
          <SectionHeading eyebrow="What you get" title="Why book the" accent="Force Urbania" align="split" lede="A premium van for groups that would be cramped in a tempo traveller but don't need a full mini bus." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ I, t, d }, i) => (
              <Reveal key={t} delay={(i % 3) * 0.08}>
                <Tilt className="h-full rounded-[26px] p-6 card">
                  <I className="h-7 w-7 text-forest" />
                  <h3 className="mt-4 font-extrabold">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="alt py-28">
        <div className="wrap">
          <SectionHeading eyebrow="Published rates" title="Force Urbania" accent="tariff card" align="split" light lede="The same rates we quote on the phone. No surge pricing on weekends or wedding dates." />
          <div className="grid gap-5 lg:grid-cols-2">
            {tables.map((t, i) => (
              <Reveal key={t.title} delay={i * 0.1} className="overflow-hidden rounded-[32px] bg-white shadow-[0_30px_80px_-40px_rgb(20_33_28/0.4)]">
                <div className="border-b border-line bg-mint p-7 text-ink">
                  <span className="rounded-full bg-forest px-3 py-1 text-xs font-extrabold text-white">{t.tag}</span>
                  <h3 className="display mt-4 text-3xl">{t.title}</h3>
                </div>
                <table className="w-full text-sm">
                  <tbody>
                    {t.rows.map(([k, val], j) => (
                      <tr key={k} className="border-b border-ink/10">
                        <td className={`px-7 py-4 ${j < 2 ? "font-extrabold text-ink" : "text-muted"}`}>{k}</td>
                        <td className={`px-7 py-4 text-right ${j < 2 ? "display text-xl text-forest" : "font-bold text-ink"}`}>{val}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="p-7">
                  <p className="text-xs text-subtle">{t.note}</p>
                  <Btn href={t.cta[0]} variant={i ? "dark" : "primary"} className="mt-5 w-full" magnetic={false}>
                    {t.cta[1]}
                  </Btn>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28">
        <div className="wrap">
          <SectionHeading eyebrow="Choosing a vehicle" title="Urbania, tempo traveller" accent="or mini bus?" align="split" lede="Pick by group size first, then by how much comfort the trip needs." />
          <Reveal className="overflow-x-auto rounded-[28px] border border-line bg-sand">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="text-[11px] uppercase tracking-[0.16em]">
                  <th className="px-6 py-5 font-extrabold text-muted">Compare</th>
                  <th className="px-6 py-5 font-extrabold text-muted">12+1 Tempo Traveller</th>
                  <th className="bg-forest px-6 py-5 font-extrabold text-white">Force Urbania</th>
                  <th className="px-6 py-5 font-extrabold text-muted">21+1 Mini Bus</th>
                </tr>
              </thead>
              <tbody>
                {compare.map(([k, a, b, c]) => (
                  <tr key={k} className="border-t border-line">
                    <th scope="row" className="px-6 py-5 font-extrabold">{k}</th>
                    <td className="px-6 py-5 text-muted">{a}</td>
                    <td className="bg-mint/60 px-6 py-5 font-extrabold text-forest">{b}</td>
                    <td className="px-6 py-5 text-muted">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <p className="mt-6 max-w-3xl text-[15.5px] leading-relaxed text-muted">
            For 17 to 21 people, see our <Link href="/21-seater-bus-rental-bangalore" className="font-bold text-forest underline decoration-forest/30 underline-offset-4">21 seater bus rental</Link>; for bigger groups, the full <Link href="/fleet" className="font-bold text-forest underline decoration-forest/30 underline-offset-4">fleet and tariffs</Link>. Want the detail on seats and comfort first? Read our <Link href="/blog-force-urbania-15-16-seater-rental-bangalore" className="font-bold text-forest underline decoration-forest/30 underline-offset-4">Force Urbania guide</Link>.
          </p>
        </div>
      </section>

      <section className="alt py-24">
        <div className="wrap">
          <SectionHeading eyebrow="Who books it" title="Popular Urbania" accent="trips" align="split" lede="Where a premium 16 seater earns its price over a tempo traveller." />
          <div className="grid gap-5 md:grid-cols-3">
            {uses.map(({ I, t, d }, i) => (
              <Reveal key={t} delay={i * 0.1} className="rounded-[26px] bg-white p-6 card">
                <I className="h-7 w-7 text-forest" />
                <h3 className="mt-4 font-extrabold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="wrap">
          <SectionHeading eyebrow="Pickup anywhere in Bangalore" title="Force Urbania rental" accent="near you" align="split" lede="Doorstep pickup across every Bangalore locality, tech park and the airport. Outstation kilometres run garage to garage from our Nagadevanahalli base on Mysore Road." />
          <ul className="flex flex-wrap gap-2">
            {areas.map((a) => (
              <li key={a} className="rounded-full border border-line bg-white px-4 py-2 text-sm font-bold text-ink">
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection items={faqs.urbania} title="Force Urbania rental" accent="questions" lede="Prices, seats and how it compares: what people ask before booking." />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${site.url}/force-urbania-rental-bangalore#service`,
          name: "Force Urbania Rental in Bangalore",
          alternateName: ["Force Urbania Hire Bangalore", "16 Seater Urbania on Rent", "15 Seater Urbania Rental", "Luxury Van Rental Bangalore"],
          serviceType: "Luxury van rental with driver",
          description: `Chauffeur-driven 15 and 16 seater Force Urbania rental in Bangalore: ${inr(urbania.local)} for 8 hours / 80 km, ₹${urbania.rateMin}–${urbania.rateMax} per km outstation, reclining captain seats, AC, AIS-140 GPS.`,
          provider: { "@id": `${site.url}/#organization` },
          areaServed: [{ "@type": "City", name: "Bangalore" }, ...["Karnataka", "Kerala", "Tamil Nadu", "Andhra Pradesh", "Telangana"].map((name) => ({ "@type": "State", name }))],
          url: `${site.url}/force-urbania-rental-bangalore`,
          offers: [
            { "@type": "Offer", name: "8 hours / 80 km Bangalore package", price: String(urbania.local), priceCurrency: "INR", availability: "https://schema.org/InStock" },
            { "@type": "Offer", name: "12 hours / 120 km Bangalore package", price: String(urbania.day12), priceCurrency: "INR", availability: "https://schema.org/InStock" },
            { "@type": "Offer", name: "Bangalore airport (BLR) transfer", price: String(urbania.airport), priceCurrency: "INR", availability: "https://schema.org/InStock" },
            { "@type": "Offer", name: "Outstation per km rate", priceCurrency: "INR", priceSpecification: { "@type": "UnitPriceSpecification", price: String(urbania.rateMin), maxPrice: String(urbania.rateMax), priceCurrency: "INR", unitCode: "KMT" }, availability: "https://schema.org/InStock" },
          ],
        }}
      />

      <CtaBanner title="Book the" accent="Force Urbania" text="Weekends and wedding dates fill early. Tell us your dates, group size and route, and our 24/7 dispatch desk confirms a fixed quote." primary={{ href: "/contact?vehicle=urbania", label: "Request a quote" }} />
    </>
  );
}
