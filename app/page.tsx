"use client";
import React from "react";
import Link from "next/link";
import { Button } from "../components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "../components/ui/avatar";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "../components/ui/accordion";
import { motion } from "framer-motion";
import { clsx } from "clsx";

const features = [
  {
    title: "Automated Savings",
    description: "Set your goals and let T-vest automate your savings journey.",
    icon: (
      <svg width="32" height="32" fill="none" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#1d4ed8" opacity="0.1"/><path d="M10 20l6-8 6 8" stroke="#1d4ed8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    ),
  },
  {
    title: "Diverse Investments",
    description: "Choose from a range of investment options for every risk profile.",
    icon: (
      <svg width="32" height="32" fill="none" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#0f766e" opacity="0.1"/><path d="M12 20V12h8v8" stroke="#0f766e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    ),
  },
  {
    title: "Instant Wallet",
    description: "Manage your funds and withdraw anytime, anywhere.",
    icon: (
      <svg width="32" height="32" fill="none" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#facc15" opacity="0.1"/><rect x="10" y="14" width="12" height="6" rx="2" stroke="#facc15" strokeWidth="2"/></svg>
    ),
  },
  {
    title: "Competitive Interest",
    description: "Grow your wealth with industry-leading rates.",
    icon: (
      <svg width="32" height="32" fill="none" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#1d4ed8" opacity="0.1"/><path d="M16 10v12M10 16h12" stroke="#1d4ed8" strokeWidth="2" strokeLinecap="round"/></svg>
    ),
  },
];

const testimonials = [
  {
    name: "Adaeze O.",
    role: "Product Designer, Lagos",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    quote: "T-vest made saving for my first car effortless. The automation and flexibility are unmatched!",
  },
  {
    name: "Kwame B.",
    role: "Software Engineer, Accra",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    quote: "I love the investment options. I feel in control of my financial future for the first time.",
  },
  {
    name: "Fatima S.",
    role: "Entrepreneur, Nairobi",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    quote: "The app is so easy to use and the interest rates are fantastic. Highly recommend!",
  },
];

const faqs = [
  {
    q: "Is T-vest secure?",
    a: "Absolutely. We use bank-level encryption and security protocols to keep your funds and data safe.",
  },
  {
    q: "Can I withdraw anytime?",
    a: "Yes, you have full control and can withdraw your funds instantly, 24/7.",
  },
  {
    q: "What investment options are available?",
    a: "From low-risk savings to high-growth investments, T-vest offers options for every risk profile.",
  },
  {
    q: "Is there a minimum to start?",
    a: "You can start saving or investing with as little as ₦1000.",
  },
];

function GradientLogo() {
  return (
    <span className="inline-block align-middle">
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <circle cx="18" cy="18" r="18" fill="url(#tvest-gradient)" />
        <path d="M12 24l6-8 6 8" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <defs>
          <linearGradient id="tvest-gradient" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1d4ed8" />
            <stop offset="1" stopColor="#0f766e" />
          </linearGradient>
        </defs>
      </svg>
    </span>
  );
}

export default function LandingPage() {
  return (
    <main className="bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 min-h-screen flex flex-col">
      {/* SEO Meta */}
      <head>
        <title>T-vest | Save Smart. Invest Easy.</title>
        <meta name="description" content="T-vest is a secure digital platform empowering young Africans to automate savings, invest confidently, and achieve financial goals with ease." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="T-vest | Save Smart. Invest Easy." />
        <meta property="og:description" content="T-vest is a secure digital platform empowering young Africans to automate savings, invest confidently, and achieve financial goals with ease." />
        <meta property="og:type" content="website" />
      </head>
      {/* Navbar */}
      <nav className="w-full flex items-center justify-between px-4 sm:px-8 py-4 bg-transparent z-20">
        <Link href="/" aria-label="T-vest Home" className="flex items-center gap-2">
          <GradientLogo />
          <span className="font-bold text-lg tracking-tight text-neutral-900 dark:text-white">T-vest</span>
        </Link>
        <div className="flex items-center gap-2 sm:gap-4">
          <Link href="/signin" className="text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:text-[#1d4ed8] transition-colors">Sign In</Link>
          <Button asChild className="bg-[#1d4ed8] hover:bg-[#0f766e] text-white font-semibold px-5 py-2 rounded-lg shadow-md transition-colors">
            <Link href="/signup" aria-label="Start Saving Now">Sign Up</Link>
          </Button>
        </div>
      </nav>
      {/* Hero Section */}
      <section className="relative flex flex-col-reverse md:flex-row items-center justify-between px-4 sm:px-8 pt-8 pb-16 md:pt-16 md:pb-24 gap-8 md:gap-16">
        <div className="w-full md:w-1/2 flex flex-col items-start gap-6">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-neutral-900 dark:text-white"
          >
            Save Smart.<br className="hidden sm:block" /> Invest Easy.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7, ease: "easeOut" }}
            className="text-lg sm:text-xl text-neutral-700 dark:text-neutral-200 max-w-xl"
          >
            T-vest is a secure digital platform empowering young Africans to automate savings, invest confidently, and achieve financial goals with ease.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex gap-4 mt-2"
          >
            <Button asChild size="lg" className="bg-[#1d4ed8] hover:bg-[#0f766e] text-white font-semibold px-8 py-3 rounded-lg shadow-lg text-base sm:text-lg transition-all">
              <Link href="/signup" aria-label="Start Saving Now">Start Saving Now</Link>
            </Button>
          </motion.div>
          <div className="flex items-center gap-2 mt-6">
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#0f766e" opacity="0.15"/><path d="M8 12l3 3 5-5" stroke="#0f766e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <span className="text-sm text-neutral-600 dark:text-neutral-300">Bank-level security. Instant withdrawals.</span>
          </div>
        </div>
        <div className="w-full md:w-1/2 flex justify-center items-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="relative z-10"
            aria-hidden="true"
          >
            {/* Custom SVG illustration for financial growth */}
            <svg width="340" height="260" viewBox="0 0 340 260" fill="none" className="w-[220px] sm:w-[300px] md:w-[340px] h-auto">
              <defs>
                <linearGradient id="hero-gradient" x1="0" y1="0" x2="340" y2="260" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#1d4ed8" />
                  <stop offset="1" stopColor="#0f766e" />
                </linearGradient>
              </defs>
              <rect x="0" y="40" width="340" height="180" rx="32" fill="url(#hero-gradient)" />
              <circle cx="170" cy="130" r="60" fill="#fff" fillOpacity="0.15" />
              <path d="M60 180 Q120 100 170 130 Q220 160 280 80" stroke="#facc15" strokeWidth="6" fill="none" strokeLinecap="round" />
              <circle cx="60" cy="180" r="8" fill="#facc15" />
              <circle cx="170" cy="130" r="8" fill="#facc15" />
              <circle cx="280" cy="80" r="8" fill="#facc15" />
            </svg>
          </motion.div>
          {/* Vibrant accent gradient blob */}
          <div className="absolute -top-8 -right-8 w-32 h-32 bg-gradient-to-tr from-[#1d4ed8] to-[#0f766e] opacity-30 rounded-full blur-2xl z-0" aria-hidden="true" />
        </div>
      </section>
      {/* Social Proof */}
      <section className="w-full px-4 sm:px-8 py-6 md:py-8 bg-neutral-50 dark:bg-neutral-900 border-t border-b border-neutral-100 dark:border-neutral-800">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-sm text-neutral-500 dark:text-neutral-400">Trusted by 50,000+ young Africans</span>
          <div className="flex gap-4">
            <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="User testimonial" className="w-8 h-8 rounded-full border-2 border-white shadow -ml-2 first:ml-0" />
            <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="User testimonial" className="w-8 h-8 rounded-full border-2 border-white shadow -ml-2" />
            <img src="https://randomuser.me/api/portraits/men/53.jpg" alt="User testimonial" className="w-8 h-8 rounded-full border-2 border-white shadow -ml-2" />
            <img src="https://randomuser.me/api/portraits/women/21.jpg" alt="User testimonial" className="w-8 h-8 rounded-full border-2 border-white shadow -ml-2" />
            <span className="text-xs text-neutral-500 dark:text-neutral-400 ml-2">and more</span>
          </div>
        </div>
      </section>
      {/* Features & Benefits */}
      <section className="w-full px-4 sm:px-8 py-12 md:py-20 bg-white dark:bg-neutral-950">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white mb-8">Why Choose T-vest?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-neutral-50 dark:bg-neutral-900 rounded-2xl p-6 flex flex-col items-start shadow-sm hover:shadow-md transition-shadow min-h-[180px]"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="font-semibold text-lg mb-2 text-neutral-900 dark:text-white">{feature.title}</h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* How It Works */}
      <section className="w-full px-4 sm:px-8 py-12 md:py-20 bg-neutral-50 dark:bg-neutral-900">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 flex flex-col gap-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">How It Works</h2>
            <ol className="list-decimal list-inside text-neutral-700 dark:text-neutral-200 space-y-3">
              <li>Sign up and set your savings or investment goals.</li>
              <li>Automate deposits from your bank or mobile wallet.</li>
              <li>Track your progress and adjust anytime in-app.</li>
              <li>Withdraw or reinvest your funds instantly, 24/7.</li>
            </ol>
          </div>
          <div className="flex-1 flex justify-center">
            <svg width="180" height="180" viewBox="0 0 180 180" fill="none" className="w-[140px] sm:w-[180px] h-auto">
              <circle cx="90" cy="90" r="90" fill="#1d4ed8" fillOpacity="0.08" />
              <path d="M45 120 Q90 60 135 120" stroke="#0f766e" strokeWidth="6" fill="none" strokeLinecap="round" />
              <circle cx="45" cy="120" r="7" fill="#facc15" />
              <circle cx="90" cy="60" r="7" fill="#facc15" />
              <circle cx="135" cy="120" r="7" fill="#facc15" />
            </svg>
          </div>
        </div>
      </section>
      {/* Testimonials & Reviews */}
      <section className="w-full px-4 sm:px-8 py-12 md:py-20 bg-white dark:bg-neutral-950">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white mb-8">What Our Users Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-neutral-50 dark:bg-neutral-900 rounded-2xl p-6 flex flex-col items-center shadow-sm hover:shadow-md transition-shadow min-h-[220px]"
              >
                <Avatar className="mb-4 w-14 h-14">
                  <AvatarImage src={t.image} alt={t.name} />
                  <AvatarFallback>{t.name[0]}</AvatarFallback>
                </Avatar>
                <blockquote className="text-neutral-700 dark:text-neutral-200 text-base italic mb-3 text-center">“{t.quote}”</blockquote>
                <div className="text-sm font-semibold text-neutral-900 dark:text-white">{t.name}</div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400">{t.role}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* App Download Section */}
      <section className="w-full px-4 sm:px-8 py-12 md:py-20 bg-gradient-to-tr from-[#1d4ed8] to-[#0f766e] text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-20">
          <div className="flex-1 flex flex-col gap-6">
            <h2 className="text-2xl sm:text-3xl font-bold">Get the T-vest App</h2>
            <p className="text-lg">Save, invest, and manage your money on the go. Available soon on iOS & Android.</p>
            <div className="flex gap-4 mt-2">
              <Button disabled className="bg-white/20 hover:bg-white/30 text-white font-semibold px-6 py-2 rounded-lg shadow transition-all cursor-not-allowed opacity-70">App Store</Button>
              <Button disabled className="bg-white/20 hover:bg-white/30 text-white font-semibold px-6 py-2 rounded-lg shadow transition-all cursor-not-allowed opacity-70">Google Play</Button>
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            <svg width="120" height="220" viewBox="0 0 120 220" fill="none" className="w-[80px] sm:w-[120px] h-auto">
              <rect x="10" y="10" width="100" height="200" rx="24" fill="#fff" fillOpacity="0.12" />
              <rect x="30" y="40" width="60" height="140" rx="12" fill="#fff" fillOpacity="0.18" />
              <circle cx="60" cy="190" r="8" fill="#facc15" />
            </svg>
          </div>
        </div>
        <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-[#facc15] opacity-20 rounded-full blur-2xl z-0" aria-hidden="true" />
      </section>
      {/* FAQ Section */}
      <section className="w-full px-4 sm:px-8 py-12 md:py-20 bg-white dark:bg-neutral-950">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white mb-8">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem value={`faq-${i}`} key={faq.q}>
                <AccordionTrigger className="text-lg font-medium text-neutral-900 dark:text-white">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-neutral-700 dark:text-neutral-200 text-base">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
      {/* CTA Conversion Block */}
      <section className="w-full px-4 sm:px-8 py-12 md:py-20 bg-gradient-to-tr from-[#1d4ed8] to-[#0f766e] text-white flex flex-col items-center justify-center">
        <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-center">Ready to grow your wealth?</h2>
        <p className="text-lg mb-6 text-center">Join thousands of young Africans saving and investing with T-vest.</p>
        <Button asChild size="lg" className="bg-[#facc15] hover:bg-[#ffe066] text-[#1d4ed8] font-semibold px-8 py-3 rounded-lg shadow-lg text-base sm:text-lg transition-all">
          <Link href="/signup" aria-label="Start Saving Now">Start Saving Now</Link>
        </Button>
      </section>
      {/* Footer */}
      <footer className="w-full px-4 sm:px-8 py-8 bg-neutral-50 dark:bg-neutral-900 border-t border-neutral-100 dark:border-neutral-800 mt-auto">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <GradientLogo />
            <span className="font-bold text-lg tracking-tight text-neutral-900 dark:text-white">T-vest</span>
          </div>
          <nav aria-label="Footer navigation" className="flex gap-6 text-sm text-neutral-600 dark:text-neutral-300">
            <Link href="/" className="hover:text-[#1d4ed8] transition-colors">Home</Link>
            <Link href="#features" className="hover:text-[#1d4ed8] transition-colors">Features</Link>
            <Link href="#faq" className="hover:text-[#1d4ed8] transition-colors">FAQ</Link>
            <Link href="#contact" className="hover:text-[#1d4ed8] transition-colors">Contact</Link>
          </nav>
          <span className="text-xs text-neutral-500 dark:text-neutral-400">© {new Date().getFullYear()} T-vest. All rights reserved.</span>
        </div>
      </footer>
    </main>
  );
}
