import Image from "next/image";
import { Check } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PlayPill from "@/components/PlayPill";
import PricingForm from "@/components/PricingForm";
import Container from "@/components/Container";

const navLinks = [
  { label: "Restaurants", href: "/" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
];

const integrations = ["realestate.com.au", "Domain", "VaultRE", "Rex", "Agentbox"];

const deskFeatures = [
  {
    image: "/images/house-exterior-dusk.jpg",
    badge: "12 enquiries answered",
    title: "Listing enquiries",
    description: "From realestate.com.au, Domain and your signboards.",
  },
  {
    image: "/images/keys-handoff.jpg",
    badge: "Pre-approved · first home buyer",
    title: "Qualified buyers",
    description: "Budget, finance and timing captured and sent to your CRM.",
  },
  {
    image: "/images/agent-showing-property.jpg",
    badge: "9 follow-up calls made",
    title: "Open home follow-ups",
    description: "Calls every attendee the next morning for feedback.",
  },
];

const roles = [
  {
    title: "Sales agents",
    description: "Never lose a buyer to voicemail while you're at an open home or an auction.",
    bg: "bg-blue-50",
  },
  {
    title: "Property managers",
    description: "Handles rental enquiries, viewing bookings and after-hours maintenance calls.",
    bg: "bg-amber-50",
  },
  {
    title: "Agency principals",
    description: "See every call, lead and booking across the team in one place.",
    bg: "bg-emerald-50",
  },
  {
    title: "Vendor leads",
    description: "Books appraisals the moment a homeowner calls about selling.",
    bg: "bg-slate-50",
  },
];

export default function RealEstatePage() {
  return (
    <main className="w-full">
      <div className="sm:flex sm:min-h-screen sm:flex-col">
        <Container className="sm:shrink-0">
          <Header badge="Real estate" links={navLinks} />
        </Container>

        {/* Hero */}
        <Container className="sm:flex sm:flex-1 sm:flex-col">
          <section className="grid items-center gap-10 sm:flex-1 sm:grid-rows-[auto_1fr] sm:items-stretch xl:flex-none xl:grid-rows-none xl:grid-cols-[4fr_5fr] xl:items-center">
            <div>
              <h1 className="text-[clamp(1.4rem,3vw+2.5vh,3.75rem)] font-extrabold leading-tight">
                Every enquiry
                <br />
                answered. Every
                <br />
                inspection
                <br />
                booked.
              </h1>
              <p className="mt-4 text-slate-700">
                Sparkly picks up your listing calls 24/7, qualifies buyers and
                books them in.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="https://calendly.com/getvaxora-info/vaxora-demo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#1446e8] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0f36c0]"
                >
                  Book a demo
                </a>
                <a
                  href="#pricing"
                  className="flex items-center gap-2 rounded-full bg-[#f5b400] px-5 py-3 text-sm font-semibold text-ink hover:bg-[#e0a700]"
                >
                  ▶ Hear our Sparkly
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="relative aspect-[1056/1111] max-h-[650px] w-full overflow-hidden rounded-3xl sm:aspect-auto sm:h-full sm:max-h-none xl:h-[calc(100vh-272px)] xl:min-h-[480px]">
                <Image
                  src="/images/couple-home-sign.jpg"
                  alt="Couple holding a home sign"
                  fill
                  priority
                  className="object-cover object-top"
                />
              </div>
              <div className="absolute -left-4 bottom-0 flex translate-y-[30%] items-center gap-3 rounded-2xl bg-white py-3 pl-7 pr-10 shadow-lg sm:-left-6">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
                  <Check className="h-5 w-5" />
                </span>
                <div className="leading-tight">
                  <p className="text-lg font-semibold text-ink">Inspection booked</p>
                  <p className="text-base text-slate-600">Sat 10:30 am · 14 Smith St</p>
                </div>
              </div>
            </div>
          </section>

          <div className="mt-16 flex flex-wrap items-center justify-center gap-4 text-sm font-semibold text-slate-700 sm:shrink-0">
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
      </div>

      {/* Showing one home */}
      <Container className="mt-24">
        <section className="grid items-center gap-10 md:grid-cols-[8fr_11fr]">
          <div>
            <h2 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              You&apos;re showing
              <br />
              one home.
              <br />
              Another buyer is
              <br />
              calling.
            </h2>
            <p className="mt-4 text-slate-600">
              Sparkly answers, so no lead goes to voicemail.
            </p>
          </div>
          <div className="relative pb-16 sm:pb-0">
            <div className="relative aspect-[4/5] max-h-[560px] w-full overflow-hidden rounded-3xl sm:aspect-[6/5] min-[768px]:max-[820px]:aspect-[1/1] min-[768px]:max-[820px]:max-h-[620px] xl:aspect-[1262/875]">
              <Image
                src="/images/agent-showing-property.jpg"
                alt="Agent showing a property"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-0 left-4 w-[min(80%,360px)] translate-y-[10%] rounded-2xl bg-white p-4 shadow-lg sm:left-6 sm:w-[400px] sm:max-w-[calc(100%-3rem)] sm:translate-y-[45%] sm:p-6 xl:translate-y-[25%]">
              <p className="text-xs font-medium text-slate-600">
                Answered by Vaxora · 11:42 am
              </p>
              <p className="mt-3 rounded-xl bg-[#eef2ff] px-3 py-2 text-xs sm:mt-4 sm:px-4 sm:py-3 sm:text-sm">
                Is the 3-bed on Smith St still available?
              </p>
              <p className="mt-3 rounded-xl bg-[#1446e8] px-3 py-2 text-xs text-white sm:mt-4 sm:px-4 sm:py-3 sm:text-sm">
                It is. Open home Saturday 10:30. Shall I book you in?
              </p>
            </div>
          </div>
        </section>
      </Container>

      {/* 24/7 front desk */}
      <section id="how-it-works" className="mt-24 bg-[#eef2ff] py-16">
        <Container>
          <h2 className="text-3xl font-extrabold md:text-4xl">Your 24/7 front desk.</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {deskFeatures.map((f) => (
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

      {/* Hear it book an inspection */}
      <section className="bg-[#fdf3d6] py-24">
        <Container>
          <h2 className="text-center text-3xl font-extrabold md:text-4xl">
            Hear it book an inspection.
          </h2>
          <div className="mx-auto mt-8 grid max-w-2xl gap-4 md:grid-cols-2">
            <a href="#pricing">
              <PlayPill title="Buyer enquiry to inspection" duration="1:05" />
            </a>
            <a href="#pricing">
              <PlayPill title="Vendor appraisal request" duration="0:52" />
            </a>
          </div>
          <div className="mt-6 text-center">
            <a
              href="#pricing"
              className="font-semibold text-[#1446e8] underline-offset-4 hover:underline"
            >
              Or call our demo line →
            </a>
          </div>
        </Container>
      </section>

      {/* Built for every role */}
      <Container className="mt-24">
        <section>
          <h2 className="text-3xl font-extrabold md:text-4xl">
            Built for every role in the agency.
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-4">
            {roles.map((r) => (
              <div key={r.title} className={`rounded-2xl ${r.bg} p-6`}>
                <h3 className="text-xl font-extrabold">{r.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{r.description}</p>
              </div>
            ))}
          </div>
        </section>
      </Container>

      {/* Pricing */}
      <Container className="mt-24">
        <section id="pricing" className="grid items-center gap-10 overflow-hidden rounded-3xl bg-[#eef2ff] md:grid-cols-2">
          <div className="relative h-80 w-full md:h-full">
            <Image
              src="/images/house-exterior-dusk.jpg"
              alt="House exterior at dusk"
              fill
              className="object-cover"
            />
          </div>
          <div className="p-8 md:p-10">
            <PricingForm nameLabel="Name" orgLabel="Agency" />
          </div>
        </section>
      </Container>

      <Container className="mt-24">
        <Footer />
      </Container>
    </main>
  );
}
