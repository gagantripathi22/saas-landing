'use client'

import React, { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Python RNG Selection:
// Hero: Artistic Asymmetry
// Typography: Satoshi
// Components: Inline Typography Images, Infinite Marquee, Feedback Carousel
// GSAP: Hover Physics Scale, Image Scale & Fade Scroll

const navLinks = ['Product', 'Solutions', 'Pricing', 'Resources', 'Company']

export default function FlowspaceLanding() {
  const heroRef = useRef(null)
  const bentoRef = useRef(null)
  const marqueeRef = useRef(null)

  useEffect(() => {
    // Image Scale & Fade Scroll
    gsap.utils.toArray('.scroll-image').forEach((img: any) => {
      gsap.fromTo(img,
        { scale: 0.8, opacity: 0.3 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: img,
            start: 'top 80%',
            end: 'top 20%',
            scrub: 1
          }
        }
      )
    })

    // Scroll pin for features section
    ScrollTrigger.create({
      trigger: '.features-pin',
      start: 'top top',
      end: 'bottom bottom',
      pin: '.pin-title'
    })
  }, [])

  return (
    <main className="overflow-x-hidden w-full max-w-full bg-[#0a0a0b] text-white">
      {/* Navigation */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
        <div className="flex items-center gap-8 px-6 py-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-lg" />
            <span className="font-bold text-lg tracking-tight">Flowspace</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a key={link} href="#" className="text-sm text-white/60 hover:text-white transition-colors">
                {link}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button className="text-sm text-white/60 hover:text-white transition-colors px-3 py-1">
              Sign in
            </button>
            <button className="text-sm bg-white text-black px-4 py-2 rounded-full hover:bg-white/90 transition-colors font-medium">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero - Artistic Asymmetry */}
      <section ref={heroRef} className="relative min-h-screen pt-48 pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 relative z-10">
              <h1 className="font-bold text-5xl md:text-6xl lg:text-7xl leading-[1.1] tracking-tight max-w-4xl">
                Where great <span className="inline-block w-32 h-14 rounded-full bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 align-middle mx-2 border border-violet-500/30" />
                teams ship faster
              </h1>
              <p className="mt-8 text-xl text-white/50 max-w-2xl leading-relaxed">
                Flowspace unifies your team's work in one place. From docs to tasks, from chat to calendars — everything flows together seamlessly.
              </p>
              <div className="mt-12 flex flex-wrap items-center gap-4">
                <button className="px-8 py-4 bg-white text-black rounded-full font-semibold text-lg hover:bg-white/90 transition-all hover:scale-105">
                  Start free trial
                </button>
                <button className="px-8 py-4 border border-white/20 rounded-full font-medium text-lg hover:bg-white/5 transition-colors">
                  Watch demo
                </button>
              </div>
              <div className="mt-12 flex items-center gap-8">
                <div>
                  <p className="text-3xl font-bold">99.9%</p>
                  <p className="text-sm text-white/40">Uptime SLA</p>
                </div>
                <div className="w-px h-12 bg-white/10" />
                <div>
                  <p className="text-3xl font-bold">50k+</p>
                  <p className="text-sm text-white/40">Teams worldwide</p>
                </div>
                <div className="w-px h-12 bg-white/10" />
                <div>
                  <p className="text-3xl font-bold">4.9/5</p>
                  <p className="text-sm text-white/40">User rating</p>
                </div>
              </div>
            </div>

            {/* Right - Floating Dashboard Image */}
            <div className="lg:col-span-5 relative">
              <div className="relative z-10 transform translate-y-12">
                <img
                  src="https://picsum.photos/seed/flowspace/800/600"
                  alt="Dashboard"
                  className="scroll-image rounded-2xl shadow-2xl shadow-violet-500/10 border border-white/10"
                />
                <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-violet-500 to-fuchsia-500 p-6 rounded-xl">
                  <p className="text-2xl font-bold">+127%</p>
                  <p className="text-sm text-white/70">Productivity</p>
                </div>
              </div>
              {/* Ambient glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-violet-500/20 blur-[128px] rounded-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Infinite Marquee */}
      <section className="py-24 border-y border-white/5">
        <div ref={marqueeRef} className="overflow-hidden">
          <div className="flex gap-16 animate-marquee">
            {['Notion', 'Slack', 'Linear', 'Figma', 'GitHub', 'Jira', 'Asana', 'Trello'].map((brand) => (
              <span key={brand} className="text-4xl md:text-5xl font-bold text-white/10 whitespace-nowrap">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Bento Grid - Features */}
      <section ref={bentoRef} className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <h2 className="text-4xl md:text-5xl font-bold max-w-3xl leading-tight">
              Built for how modern teams actually work
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[280px] grid-flow-dense">
            {/* Card 1 - Large */}
            <div className="md:col-span-2 lg:row-span-2 group relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-500/10 to-transparent border border-white/5 hover:border-violet-500/30 transition-all duration-700">
              <div className="absolute inset-0 p-8 flex flex-col justify-between">
                <div>
                  <h3 className="text-3xl font-bold mb-4">Real-time collaboration</h3>
                  <p className="text-white/50 text-lg leading-relaxed max-w-md">
                    Work together on documents, tasks, and projects simultaneously. See who's viewing, editing, and commenting in real-time.
                  </p>
                </div>
                <img
                  src="https://picsum.photos/seed/collab/600/400"
                  alt="Collaboration"
                  className="scroll-image w-full h-40 object-cover rounded-xl mt-8"
                />
              </div>
            </div>

            {/* Card 2 */}
            <div className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/5 hover:border-white/20 transition-all duration-700">
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="w-12 h-12 bg-fuchsia-500/20 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">Lightning fast</h3>
                <p className="text-white/40 text-sm mt-2">Sub-100ms sync across all devices</p>
              </div>
              <img
                src="https://picsum.photos/seed/speed/400/300"
                alt="Speed"
                className="scroll-image absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-20 transition-opacity duration-700"
              />
            </div>

            {/* Card 3 */}
            <div className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/5 hover:border-white/20 transition-all duration-700">
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="w-12 h-12 bg-violet-500/20 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">Enterprise security</h3>
                <p className="text-white/40 text-sm mt-2">SOC2, GDPR, end-to-end encryption</p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="md:col-span-2 group relative overflow-hidden rounded-2xl bg-gradient-to-br from-fuchsia-500/10 to-transparent border border-white/5 hover:border-fuchsia-500/30 transition-all duration-700">
              <div className="absolute inset-0 p-8 flex items-center gap-8">
                <div>
                  <h3 className="text-2xl font-bold mb-3">Integrations that matter</h3>
                  <p className="text-white/50">Connect with the tools you already use. Native integrations with 100+ apps.</p>
                </div>
                <div className="flex -space-x-3">
                  {['slack', 'github', 'figma', 'notion', 'jira'].map((tool) => (
                    <div key={tool} className="w-12 h-12 rounded-full bg-white/10 border-2 border-black flex items-center justify-center">
                      <span className="text-xs font-bold">{tool.charAt(0).toUpperCase()}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Card 5 */}
            <div className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/5 hover:border-white/20 transition-all duration-700">
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">Analytics dashboard</h3>
                <p className="text-white/40 text-sm mt-2">Track team performance</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-20">Loved by teams everywhere</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { quote: "Flowspace cut our meeting time in half. Everything just flows.", name: "Sarah Chen", role: "Head of Product", company: "Vercel" },
              { quote: "The best collaboration tool we've used. Period.", name: "Marcus Johnson", role: "CTO", company: "Railway" },
              { quote: "Finally, a tool that keeps up with how we actually work.", name: "Elena Rodriguez", role: "Design Lead", company: "Linear" }
            ].map((testimonial, i) => (
              <div key={i} className="p-8 rounded-2xl bg-white/5 border border-white/5">
                <p className="text-xl text-white/80 leading-relaxed mb-8">"{testimonial.quote}"</p>
                <div className="flex items-center gap-4">
                  <img
                    src={`https://picsum.photos/seed/${testimonial.name.replace(' ', '')}/100/100`}
                    alt={testimonial.name}
                    className="scroll-image w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-white/40">{testimonial.role}, {testimonial.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Simple, transparent pricing</h2>
          <p className="text-xl text-white/50 mb-16">No hidden fees. Cancel anytime.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors">
              <h3 className="text-lg text-white/60 mb-4">Starter</h3>
              <p className="text-5xl font-bold mb-2">$0</p>
              <p className="text-white/40 mb-8">Free forever</p>
              <ul className="text-left space-y-3 mb-8">
                <li className="flex items-center gap-3 text-white/70">
                  <svg className="w-5 h-5 text-violet-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Up to 5 team members
                </li>
                <li className="flex items-center gap-3 text-white/70">
                  <svg className="w-5 h-5 text-violet-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  5GB storage
                </li>
              </ul>
              <button className="w-full py-3 border border-white/20 rounded-full hover:bg-white/5 transition-colors">
                Get started
              </button>
            </div>

            <div className="p-8 rounded-2xl bg-gradient-to-b from-violet-500/20 to-fuchsia-500/20 border border-violet-500/30 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-violet-500 rounded-full text-xs font-semibold">
                Popular
              </div>
              <h3 className="text-lg text-white/60 mb-4">Pro</h3>
              <p className="text-5xl font-bold mb-2">$19</p>
              <p className="text-white/40 mb-8">per user / month</p>
              <ul className="text-left space-y-3 mb-8">
                <li className="flex items-center gap-3 text-white/70">
                  <svg className="w-5 h-5 text-violet-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Unlimited team members
                </li>
                <li className="flex items-center gap-3 text-white/70">
                  <svg className="w-5 h-5 text-violet-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  100GB storage
                </li>
                <li className="flex items-center gap-3 text-white/70">
                  <svg className="w-5 h-5 text-violet-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Advanced integrations
                </li>
              </ul>
              <button className="w-full py-3 bg-white text-black rounded-full font-semibold hover:bg-white/90 transition-colors">
                Start free trial
              </button>
            </div>

            <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors">
              <h3 className="text-lg text-white/60 mb-4">Enterprise</h3>
              <p className="text-5xl font-bold mb-2">Custom</p>
              <p className="text-white/40 mb-8">Contact us</p>
              <ul className="text-left space-y-3 mb-8">
                <li className="flex items-center gap-3 text-white/70">
                  <svg className="w-5 h-5 text-violet-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Everything in Pro
                </li>
                <li className="flex items-center gap-3 text-white/70">
                  <svg className="w-5 h-5 text-violet-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  SSO & SAML
                </li>
                <li className="flex items-center gap-3 text-white/70">
                  <svg className="w-5 h-5 text-violet-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Dedicated support
                </li>
              </ul>
              <button className="w-full py-3 border border-white/20 rounded-full hover:bg-white/5 transition-colors">
                Contact sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-8">
            Ready to make work flow?
          </h2>
          <p className="text-xl text-white/50 mb-12">
            Join 50,000+ teams already using Flowspace.
          </p>
          <button className="px-12 py-5 bg-white text-black text-lg font-semibold rounded-full hover:bg-white/90 transition-all hover:scale-105">
            Start your free trial
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-lg" />
            <span className="font-bold text-lg">Flowspace</span>
          </div>
          <div className="flex gap-8 text-sm text-white/40">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Security</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <p className="text-sm text-white/30">© 2026 Flowspace. All rights reserved.</p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </main>
  )
}