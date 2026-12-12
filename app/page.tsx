import Image from "next/image";
import { Check } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PlayPill from "@/components/PlayPill";
import PricingForm from "@/components/PricingForm";
import Container from "@/components/Container";

const navLinks = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Your AI team", href: "#team" },
  { label: "Real estate", href: "/real-estate" },
  { label: "Pricing", href: "#pricing" },
];

const integrations = ["Uber Eats", "DoorDash", "Menulog", "Square", "Lightspeed"];

const features = [
  {
    image: "/images/cafe-barista.jpg",
    badge: "Sent to kitchen · KOT #214",
    title: "Phone orders",
    description: "Takes the full order, extras and all, and prints the ticket.",
  },
  {
    image: "/images/restaurant-patio.jpg",
    badge: "Table for 4 · Sat 12:30",
    title: "Table bookings",
    description: 'Books, confirms by SMS and answers "are you open?" calls.',
  },
  {
    image: "/images/pos-tablet-payment.jpg",
    badge: "Phone · QR · Uber Eats · DoorDash",
    title: "One counter for every order",
    description: "Phone, QR, kiosk and delivery apps in one queue.",
  },
];

const team = [
  {
    name: "Eva",
    role: "AI order taker",
    description: "Takes phone orders and sends them to the kitchen.",
    bg: "bg-[#eef4ff]",
    roleColor: "text-[#1d4ed8]",
    avatar: "/images/avatar-eva-v2.webp",
  },
  {
    name: "Jack",
    role: "AI host",
    description: "Books tables and answers questions about hours and menus.",
    bg: "bg-[#fef8e1]",
    roleColor: "text-[#8a6200]",
    avatar: "/images/avatar-jack-v5.webp",
  },
  {
    name: "Mia",
    role: "AI promoter",
    description: "Texts regulars with offers to fill quiet nights.",
    bg: "bg-[#e8f7ee]",
    roleColor: "text-[#15803d]",
    avatar: "/images/avatar-mia-v4.webp",
  },
];

const venues = [
  {
    image: "/images/pizza-box-hands.jpg",
    title: "Pizza and takeaway",
    description: "Handles the 6 to 8 pm phone rush, so no order goes to the shop next door.",
  },
  {
    image: "/images/cafe-barista.jpg",
    title: "Cafés",
    description: "Answers catering and opening-hours calls while you're on the coffee machine.",
  },
  {
    image: "/images/restaurant-patio.jpg",
    title: "Sit-down restaurants",
    description: "Takes bookings, special requests and function enquiries, day and night.",
  },
  {
    image: "/images/takeaway-spread.jpg",
    title: "Multi-venue groups",
    description: "One AI team for every location, with menus and hours per venue.",
  },
];

export default function RestaurantsPage() {
  return (
    <main className="w-full">
      <Container>
        <Header links={navLinks} />
      </Container>

      {/* Hero */}
      <Container>
        <div className="relative overflow-hidden rounded-3xl">
          <div className="relative h-[calc(100vh-208px)] min-h-[420px] w-full rounded-3xl">
            <Image
              src="/images/hero-pizza-friends.jpg"
              alt="Friends sharing pizza"
              fill
              priority
              className="rounded-3xl object-cover"
            />

            <div className="absolute right-3 top-3 flex items-center gap-4 rounded-2xl bg-white/95 px-5 py-4 shadow-lg backdrop-blur sm:right-6 sm:top-6 sm:px-7 sm:py-5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 sm:h-10 sm:w-10">
                <Check className="h-4 w-4 sm:h-5 sm:w-5" />
              </span>
              <div className="leading-tight">
                <p className="text-base font-bold text-ink sm:text-lg">Order confirmed</p>
                <p className="text-sm font-medium text-slate-600 sm:text-base">2 pizzas · ready 7:45 pm</p>
              </div>
            </div>
          </div>

          <div className="absolute bottom-[clamp(0.75rem,2vw+1.5vh,2rem)] left-[clamp(0.75rem,2vw+1.5vh,2rem)] z-10 w-[min(90%,650px)] rounded-2xl bg-white/95 p-[clamp(1rem,2.5vw+2vh,2.5rem)] shadow-lg backdrop-blur">
            <h1 className="text-[clamp(1.4rem,3vw+2.5vh,3.75rem)] font-extrabold leading-tight">
              <span className="sm:hidden">
                Never miss an
                <br />
                order again.
              </span>
              <span className="hidden sm:inline">
                Never miss an order
                <br />
                again.
              </span>
            </h1>
            <p className="mt-[clamp(0.6rem,1vw+1vh,1.25rem)] text-[clamp(0.8rem,0.7vw+0.7vh,1rem)] text-slate-700">
              Sparkly answers your restaurant&apos;s phone 24/7, takes the order and
              sends it to the kitchen.
            </p>
            <div className="mt-[clamp(0.85rem,1.5vw+1.5vh,2rem)] flex flex-wrap items-center gap-3">
              <a
                href="https://calendly.com/getvaxora-info/vaxora-demo"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#1446e8] px-5 py-[clamp(0.6rem,0.8vw+0.8vh,1rem)] text-sm font-semibold text-white hover:bg-[#0f36c0]"
              >
                Book a demo
              </a>
              <a
                href="#pricing"
                className="flex items-center gap-2 rounded-full bg-[#f5b400] px-5 py-[clamp(0.6rem,0.8vw+0.8vh,1rem)] text-sm font-semibold text-ink hover:bg-[#e0a700]"
              >
                ▶ Hear our Sparkly
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm font-semibold text-slate-700">
          <span>Works with the tools you already use</span>
          {integrations.map((name) => (
            <span
              key={name}
              className="rounded-full bg-ink/5 px-4 py-1.5 font-semibold text-ink"
            >
              {name}
            </span>
          ))}
        </div>
      </Container>

      {/* The phone always rings */}
      <Container className="mt-16">
        <section id="how-it-works" className="grid items-center gap-10 pb-10 md:grid-cols-[2fr_3fr]">
          <div>
            <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">
              The phone always
              <br />
              rings at the worst
              <br />
              time.
            </h2>
            <p className="mt-4 text-slate-700">
              Friday, 7:30 pm, every pan on the go. Sparkly picks up so your team
              doesn&apos;t have to.
            </p>
          </div>
          <div className="relative">
            <div className="relative aspect-[1263/1002] max-h-[500px] w-full overflow-hidden rounded-3xl">
              <Image
                src="/images/chefs-plating.jpg"
                alt="Chefs plating food"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute inset-x-2 bottom-0 grid translate-y-1/2 grid-cols-3 gap-2 sm:inset-x-4 sm:gap-4">
              <div className="rounded-xl bg-white px-3 py-4 text-left shadow-lg sm:px-6 sm:py-5">
                <p className="text-xs font-semibold text-slate-500 sm:text-sm">Calls tonight</p>
                <p className="text-2xl font-extrabold text-ink sm:text-4xl">48</p>
              </div>
              <div className="rounded-xl bg-white px-3 py-4 text-left shadow-lg sm:px-6 sm:py-5">
                <p className="text-xs font-semibold text-slate-500 sm:text-sm">Answered</p>
                <p className="text-2xl font-extrabold text-emerald-600 sm:text-4xl">48</p>
              </div>
              <div className="rounded-xl bg-[#1446e8] px-3 py-4 text-left text-white shadow-lg sm:px-6 sm:py-5">
                <p className="text-xs font-semibold text-white/70 sm:text-sm">Orders taken</p>
                <p className="text-2xl font-extrabold sm:text-4xl">31</p>
              </div>
            </div>
          </div>
        </section>
      </Container>

      {/* More than an answering service */}
      <section className="mt-24 bg-[#eef2ff] py-16">
        <Container>
          <h2 className="text-3xl font-extrabold md:text-4xl">
            More than an answering service.
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="overflow-hidden rounded-2xl bg-white">
                <div className="relative aspect-[4/3] w-full">
                  <Image src={f.image} alt={f.title} fill className="object-cover" />
                  <span className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-emerald-700 shadow">
                    <Check className="h-4 w-4" /> {f.badge}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-extrabold">{f.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-700">{f.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Your team looks after guests */}
      <Container className="mt-24">
        <section className="relative overflow-hidden rounded-3xl">
          <div className="relative aspect-[1999/875] max-h-[560px] w-full">
            <Image
              src="/images/waiter-serving.jpg"
              alt="Waiter serving guests"
              fill
              className="object-cover"
            />
          </div>
          <div className="bg-white p-6 lg:absolute lg:left-8 lg:top-1/2 lg:max-w-[580px] lg:-translate-y-1/2 lg:rounded-2xl lg:bg-white/95 lg:p-8 lg:shadow-lg lg:backdrop-blur">
            <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl md:text-4xl">
              Your team looks after guests. Not the phone.
            </h2>
            <p className="mt-3 text-slate-700">
              Hand over to a real person any time a caller asks.
            </p>
          </div>
        </section>
      </Container>

      {/* Hear it take an order */}
      <section className="mt-24 bg-[#fdf3d6] py-16">
        <Container>
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div className="relative overflow-hidden rounded-3xl">
              <div className="relative aspect-[973/695] max-h-[445px] w-full">
                <Image
                  src="/images/pizza-box-hands.jpg"
                  alt="Pizza"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-extrabold md:text-5xl">
                Hear it take an order.
              </h2>
              <div className="mt-6 flex flex-col gap-4">
                <a href="#pricing">
                  <PlayPill title="Pizza pickup order" duration="0:48" />
                </a>
                <a href="#pricing">
                  <PlayPill title="Friday night table booking" duration="0:36" />
                </a>
              </div>
              <a
                href="#pricing"
                className="mt-6 inline-block font-semibold text-[#1446e8] underline-offset-4 hover:underline"
              >
                Or call our demo line →
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Meet your new team */}
      <Container className="mt-24">
        <section id="team">
          <h2 className="text-3xl font-extrabold md:text-4xl">Meet Sparkly — your new team.</h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {team.map((member) => (
              <div
                key={member.name}
                className={`relative min-h-[320px] overflow-hidden rounded-2xl ${member.bg}`}
              >
                <div className="absolute inset-y-0 left-0 w-[62%]">
                  <Image
                    src={member.avatar}
                    alt={member.name}
                    fill
                    className="object-contain object-left"
                  />
                </div>
                <div className="absolute inset-y-0 right-0 flex w-[44%] flex-col justify-end p-6 text-right">
                  <h3 className="text-3xl font-extrabold">{member.name}</h3>
                  <p className={`mt-1 text-lg font-semibold ${member.roleColor}`}>{member.role}</p>
                  <p className="mt-2 text-lg text-slate-600">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Container>

      {/* Made for every kind of venue */}
      <section className="mt-24 bg-[#eef2ff] py-16">
        <Container>
          <h2 className="text-3xl font-extrabold md:text-4xl">
            Made for every kind of venue.
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-4">
            {venues.map((v) => (
              <div key={v.title} className="overflow-hidden rounded-2xl bg-white">
                <div className="relative aspect-[4/3] w-full">
                  <Image src={v.image} alt={v.title} fill className="object-cover" />
                </div>
                <div className="p-4">
                  <h3 className="text-xl font-extrabold">{v.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-700">{v.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Real estate cross-promo */}
      <Container className="mt-24">
        <section className="grid items-center gap-8 overflow-hidden rounded-3xl bg-[#fdf3d6] md:grid-cols-2">
          <div className="relative aspect-[3/2] w-full">
            <Image
              src="/images/couple-home-sign.jpg"
              alt="Couple holding a home sign"
              fill
              className="object-cover"
            />
          </div>
          <div className="p-8 md:p-10">
            <p className="text-sm font-semibold uppercase tracking-wide text-amber-700">
              Also for real estate
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
              Every buyer enquiry
              <br />
              answered. Every inspection
              <br />
              booked.
            </h2>
            <a
              href="/real-estate"
              className="mt-4 inline-block font-semibold text-[#1446e8] underline-offset-4 hover:underline"
            >
              See Vaxora for agents →
            </a>
          </div>
        </section>
      </Container>

      {/* Pricing */}
      <Container className="mt-24">
        <section id="pricing" className="grid items-center gap-10 overflow-hidden rounded-3xl bg-[#eef2ff] md:grid-cols-2">
          <div className="relative h-80 w-full md:h-full">
            <Image
              src="/images/takeaway-spread.jpg"
              alt="Takeaway food spread"
              fill
              className="object-cover"
            />
          </div>
          <div className="p-8 md:p-10">
            <PricingForm nameLabel="Your name" orgLabel="Venue name" />
          </div>
        </section>
      </Container>

      <Container className="mt-24">
        <Footer />
      </Container>
    </main>
  );
}
