import Link from "next/link";
import { Button } from "@/components/ui/button";

function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto max-w-5xl px-6 py-4 flex items-center justify-between">
        <span className="text-zinc-900 font-semibold tracking-tight">ReviewRadar</span>
        <div className="flex items-center gap-3">
          <Link href="#how-it-works" className="text-sm text-zinc-500 hover:text-zinc-900 hidden sm:block">
            How it works
          </Link>
          <Link href="#features" className="text-sm text-zinc-500 hover:text-zinc-900 hidden sm:block">
            Features
          </Link>
          <Link href="/login">
            <Button size="sm" className="bg-zinc-900 text-white hover:bg-zinc-700 text-xs">
              Get started
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="bg-zinc-950 pt-36 pb-24 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-indigo-500/10 blur-3xl pointer-events-none" />
      <div className="relative mx-auto max-w-4xl flex flex-col items-center text-center gap-6">
        <span className="text-xs font-medium text-zinc-500 border border-zinc-800 rounded-full px-4 py-1.5 tracking-widest uppercase">
          AI-powered review management
        </span>
        <h1 className="text-6xl sm:text-7xl font-bold text-white leading-[1.05] tracking-tight">
          Your reputation,
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">
            on autopilot.
          </span>
        </h1>
        <p className="text-zinc-400 text-lg max-w-lg leading-relaxed">
          ReviewRadar monitors your Google reviews, drafts personalized AI replies in your voice, and posts them after you approve — in one click.
        </p>
        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button className="bg-white text-zinc-900 hover:bg-zinc-100 font-medium px-6">
              Get started free
            </Button>
          </Link>
          <Link href="#how-it-works">
            <Button variant="outline" className="border-zinc-700 text-zinc-400 bg-transparent hover:bg-zinc-800 hover:text-white">
              See how it works
            </Button>
          </Link>
        </div>
        <p className="text-zinc-600 text-xs">No credit card required · Works with Google Business Profile</p>

        {/* Dashboard mockup */}
        <div className="mt-8 w-full rounded-2xl border border-zinc-800 bg-zinc-900 overflow-hidden shadow-2xl shadow-black/40 text-left">
          <div className="border-b border-zinc-800 px-4 py-3 flex items-center gap-2 bg-zinc-950">
            <div className="w-3 h-3 rounded-full bg-zinc-800" />
            <div className="w-3 h-3 rounded-full bg-zinc-800" />
            <div className="w-3 h-3 rounded-full bg-zinc-800" />
            <span className="ml-3 text-xs text-zinc-700 font-mono">reviewradar.app/dashboard</span>
          </div>
          <div className="border-b border-zinc-800 px-6 py-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white">ReviewRadar</p>
              <p className="text-xs text-zinc-600">Aditya&apos;s Coffee Shop</p>
            </div>
            <span className="text-xs text-zinc-700">legendsofgaming500@gmail.com</span>
          </div>
          <div className="p-6 flex flex-col gap-3">
            <div className="mb-1">
              <p className="text-sm font-medium text-white">Reviews</p>
              <p className="text-xs text-zinc-600 mt-0.5">3 pending drafts · approve or edit before posting</p>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 flex flex-col gap-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-white">Sarah M.</span>
                    <span className="text-yellow-400 text-xs">★★★★★</span>
                  </div>
                  <p className="text-xs text-zinc-500 leading-relaxed">Best espresso in town — the barista was so warm and welcoming.</p>
                </div>
                <span className="shrink-0 text-xs text-green-400 border border-green-500/20 bg-green-500/5 px-2 py-0.5 rounded-full">praise</span>
              </div>
              <div className="border-t border-zinc-800 pt-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-zinc-600 uppercase tracking-widest">AI Draft</span>
                  <span className="text-xs text-zinc-600">97% confidence</span>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed mb-3">Sarah, thank you for the kind words — our team works hard to make every cup count. We&apos;ll pass your compliments to your barista. Hope to see you again soon!</p>
                <div className="flex gap-2">
                  <span className="text-xs bg-white text-zinc-900 font-medium px-3 py-1 rounded-md cursor-default">Approve</span>
                  <span className="text-xs border border-zinc-700 text-zinc-500 px-3 py-1 rounded-md cursor-default">Edit</span>
                  <span className="text-xs border border-zinc-700 text-zinc-500 px-3 py-1 rounded-md cursor-default">Regenerate</span>
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 opacity-60">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-white">James T.</span>
                    <span className="text-xs"><span className="text-yellow-400">★★</span><span className="text-zinc-700">★★★</span></span>
                  </div>
                  <p className="text-xs text-zinc-500">Waited 20 minutes for a latte. Not sure I&apos;ll be back.</p>
                </div>
                <span className="shrink-0 text-xs text-red-400 border border-red-500/20 bg-red-500/5 px-2 py-0.5 rounded-full">complaint</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const items = [
    { value: "< 2 min", label: "average reply time" },
    { value: "100%", label: "response rate" },
    { value: "5×", label: "faster than manual" },
    { value: "0", label: "reviews left unanswered" },
  ];
  return (
    <section className="bg-zinc-900 border-y border-zinc-800 py-12 px-6">
      <div className="mx-auto max-w-4xl grid grid-cols-2 sm:grid-cols-4 gap-8">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col gap-1">
            <span className="text-3xl font-bold text-white tracking-tight">{item.value}</span>
            <span className="text-xs text-zinc-500">{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      step: "01",
      title: "Connect your Business Profile",
      body: "Sign in with Google and link your location in under 60 seconds. ReviewRadar starts monitoring for new reviews immediately — no setup required.",
      detail: "Supports any Google Business Profile location. Single location or multiple — we handle both.",
    },
    {
      step: "02",
      title: "AI drafts a reply in your voice",
      body: "For every new review, the AI classifies the sentiment, searches your uploaded FAQs and brand notes, and writes a grounded, personalized reply.",
      detail: "Powered by Gemini. Trained on your business context — not generic templates. Classifications: praise, complaint, question, urgent, spam.",
    },
    {
      step: "03",
      title: "Approve in one click — we post it",
      body: "Every reply is human-approved before it goes live. Edit inline, regenerate, or approve as-is. We handle posting to Google on your behalf.",
      detail: "Compliant with Google's 2026 AI reply policy, which requires human approval. That's a feature, not a limitation.",
    },
  ];

  return (
    <section id="how-it-works" className="bg-white py-20 px-6 border-b border-zinc-100">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12">
          <p className="text-xs text-zinc-400 uppercase tracking-widest mb-3">How it works</p>
          <h2 className="text-4xl font-bold text-zinc-900 leading-tight tracking-tight max-w-xl">
            From new review to posted reply in minutes.
          </h2>
          <p className="text-zinc-500 mt-4 max-w-xl leading-relaxed">
            Most business owners either ignore reviews or spend hours crafting replies. ReviewRadar eliminates both problems.
          </p>
        </div>
        <div className="flex flex-col divide-y divide-zinc-100">
          {steps.map((step) => (
            <div key={step.step} className="grid grid-cols-12 gap-6 py-10">
              <div className="col-span-1">
                <span className="text-sm font-mono text-zinc-300">{step.step}</span>
              </div>
              <div className="col-span-11 sm:col-span-5">
                <h3 className="text-base font-semibold text-zinc-900 mb-2">{step.title}</h3>
                <p className="text-zinc-500 leading-relaxed text-sm">{step.body}</p>
              </div>
              <div className="col-span-11 sm:col-span-6 sm:col-start-7">
                <div className="rounded-xl border border-zinc-100 bg-zinc-50 p-5">
                  <p className="text-sm text-zinc-400 leading-relaxed">{step.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    {
      title: "Replies in your voice",
      body: "Upload your FAQs, refund policy, or brand notes. The AI uses them so every reply sounds like you wrote it yourself.",
    },
    {
      title: "Instant classification",
      body: "Every review is labeled praise, complaint, question, urgent, or spam — before you read a word. Know what needs attention fast.",
    },
    {
      title: "Human-in-the-loop",
      body: "Google's 2026 policy requires human approval for AI replies. We built that in from day one — nothing goes live without your sign-off.",
    },
    {
      title: "Weekly theme digest",
      body: "ReviewRadar clusters your reviews into patterns every week. See exactly what customers love and what needs fixing.",
    },
    {
      title: "Moderation state tracking",
      body: "See Google's reply status — Pending, Approved, or Rejected — for every response you post. Always know where things stand.",
    },
    {
      title: "Regenerate anytime",
      body: "Don't like the draft? Hit regenerate. Edit inline. Full control over every word, with AI handling the first draft.",
    },
  ];

  return (
    <section id="features" className="bg-zinc-50 py-20 px-6 border-b border-zinc-100">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12">
          <p className="text-xs text-zinc-400 uppercase tracking-widest mb-3">Features</p>
          <h2 className="text-4xl font-bold text-zinc-900 leading-tight tracking-tight max-w-xl">
            Built for small business owners who are too busy to manage reviews manually.
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-200">
          {features.map((f) => (
            <div key={f.title} className="bg-zinc-50 p-8 flex flex-col gap-3">
              <h3 className="text-sm font-semibold text-zinc-900">{f.title}</h3>
              <p className="text-sm text-zinc-500 leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const quotes = [
    {
      quote: "I used to dread Monday mornings because of the review backlog. Now I spend 5 minutes approving drafts and I'm done.",
      name: "Maria S.",
      role: "Owner, Bloom Florist",
    },
    {
      quote: "The AI actually sounds like me. My regulars have commented that my replies feel more personal than before.",
      name: "David K.",
      role: "Owner, Kingsley Dental",
    },
    {
      quote: "A 2-star review used to ruin my week. Now I have a thoughtful reply up within the hour and I've moved on.",
      name: "Priya T.",
      role: "Owner, Spice Route Kitchen",
    },
  ];

  return (
    <section className="bg-white py-20 px-6 border-b border-zinc-100">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12">
          <p className="text-xs text-zinc-400 uppercase tracking-widest mb-3">What owners say</p>
          <h2 className="text-4xl font-bold text-zinc-900 leading-tight tracking-tight max-w-xl">
            Real business owners. Real results.
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {quotes.map((q) => (
            <div key={q.name} className="flex flex-col gap-4 rounded-xl border border-zinc-100 bg-zinc-50 p-6">
              <p className="text-sm text-zinc-600 leading-relaxed">&ldquo;{q.quote}&rdquo;</p>
              <div className="mt-auto pt-4 border-t border-zinc-100">
                <p className="text-sm font-semibold text-zinc-900">{q.name}</p>
                <p className="text-xs text-zinc-400">{q.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="bg-zinc-950 py-24 px-6">
      <div className="mx-auto max-w-2xl flex flex-col items-center text-center gap-5">
        <h2 className="text-5xl font-bold text-white leading-tight tracking-tight">
          Start tonight.
        </h2>
        <p className="text-zinc-400 text-lg leading-relaxed max-w-sm">
          Set up in under 5 minutes. No engineers needed. Works with any Google Business Profile.
        </p>
        <Link href="/login">
          <Button className="bg-white text-zinc-900 hover:bg-zinc-100 font-medium px-8 mt-2">
            Get started free
          </Button>
        </Link>
        <p className="text-zinc-600 text-xs">No credit card required</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 py-8 px-6">
      <div className="mx-auto max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-zinc-400 font-medium text-sm">ReviewRadar</span>
        <div className="flex items-center gap-6">
          <Link href="/login" className="text-xs text-zinc-600 hover:text-zinc-400">Sign in</Link>
          <Link href="#how-it-works" className="text-xs text-zinc-600 hover:text-zinc-400">How it works</Link>
          <Link href="#features" className="text-xs text-zinc-600 hover:text-zinc-400">Features</Link>
        </div>
        <p className="text-zinc-700 text-xs">© {new Date().getFullYear()} ReviewRadar</p>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Nav />
      <Hero />
      <Stats />
      <HowItWorks />
      <Features />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}
