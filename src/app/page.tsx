'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  PhoneCall,
  Mic,
  MicOff,
  Building2,
  Stethoscope,
  Store,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Bot,
  Activity,
} from 'lucide-react'


export default function HomePage() {
  const [isCalling, setIsCalling] = useState(false)
  const [simulatedStatus, setSimulatedStatus] = useState<'idle' | 'listening' | 'speaking'>('idle')

  const toggleDemoCall = () => {
    if (!isCalling) {
      setIsCalling(true)
      setSimulatedStatus('listening')
      setTimeout(() => {
        setSimulatedStatus('speaking')
      }, 2000)
    } else {
      setIsCalling(false)
      setSimulatedStatus('idle')
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-page)] text-[var(--text-1)]">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-[var(--teal-700)] to-[var(--teal-500)] text-white shadow-md">
              <PhoneCall className="h-5 w-5" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-[var(--teal-900)]">
                VoiceAgent <span className="text-[var(--teal-600)]">SaaS</span>
              </span>
              <span className="block text-[10px] uppercase font-semibold text-[var(--text-3)] tracking-wider">
                Multi-Tenant Receptionist
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[var(--text-2)]">
            <a href="#features" className="hover:text-[var(--teal-600)] transition">Features</a>
            <a href="#industries" className="hover:text-[var(--teal-600)] transition">Industries</a>
            <a href="#demo" className="hover:text-[var(--teal-600)] transition">Live Demo</a>
            <a href="#pricing" className="hover:text-[var(--teal-600)] transition">Pricing</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-[var(--text-2)] hover:text-[var(--teal-700)] transition px-3 py-1.5"
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--teal-600)] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[var(--teal-700)] transition"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hi)] bg-[var(--teal-50)] px-4 py-1.5 text-xs font-semibold text-[var(--teal-700)]">
                <Sparkles className="h-4 w-4" />
                <span>Next-Gen Multi-Tenant Voice AI Receptionist</span>
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-[var(--teal-900)] leading-tight">
                Never Miss a Customer Call.{' '}
                <span className="bg-gradient-to-r from-[var(--teal-600)] to-[var(--teal-400)] bg-clip-text text-transparent">
                  Automate Appointments 24/7.
                </span>
              </h1>

              <p className="max-w-2xl text-lg text-[var(--text-2)] leading-relaxed">
                Deploy intelligent AI voice receptionists for clinics, real estate firms, salons, and local businesses.
                Handles incoming calls, answers complex questions, and books appointments straight into your calendar.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <a
                  href="#demo"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--teal-600)] px-6 py-3.5 text-base font-semibold text-white shadow-md hover:bg-[var(--teal-700)] transition"
                >
                  <Mic className="h-5 w-5" />
                  <span>Try Voice Demo</span>
                </a>
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hi)] bg-white px-6 py-3.5 text-base font-semibold text-[var(--teal-800)] hover:bg-[var(--teal-50)] transition"
                >
                  <span>Launch SaaS Tenant</span>
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[var(--border)]">
                <div>
                  <div className="text-2xl font-bold text-[var(--teal-900)]">99.9%</div>
                  <div className="text-xs text-[var(--text-3)] font-medium">Uptime & Reliability</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[var(--teal-900)]">&lt; 500ms</div>
                  <div className="text-xs text-[var(--text-3)] font-medium">Voice AI Latency</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[var(--teal-900)]">Multi-Tenant</div>
                  <div className="text-xs text-[var(--text-3)] font-medium">Isolated Dashboards</div>
                </div>
              </div>
            </div>

            {/* Interactive Demo Card */}
            <div id="demo" className="lg:col-span-5">
              <div className="relative rounded-3xl border border-[var(--border-hi)] bg-white p-6 shadow-xl">
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="font-semibold text-sm text-[var(--teal-900)]">Live Voice Agent Demo</span>
                  </div>
                  <span className="rounded-md bg-[var(--teal-100)] px-2.5 py-1 text-xs font-semibold text-[var(--teal-800)]">
                    Healthcare & Clinic
                  </span>
                </div>

                <div className="my-8 flex flex-col items-center justify-center text-center space-y-4">
                  <div
                    className={`relative flex h-28 w-28 items-center justify-center rounded-full transition-all duration-500 ${
                      isCalling
                        ? 'bg-[var(--teal-600)] text-white shadow-2xl ring-8 ring-[var(--teal-200)] animate-pulse'
                        : 'bg-[var(--teal-50)] text-[var(--teal-600)] border-2 border-dashed border-[var(--border-hi)]'
                    }`}
                  >
                    {isCalling ? (
                      <Activity className="h-12 w-12 animate-spin" />
                    ) : (
                      <Bot className="h-12 w-12" />
                    )}
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[var(--teal-900)]">
                      {isCalling
                        ? simulatedStatus === 'speaking'
                          ? '"Dr. Smith has an opening tomorrow at 2 PM. Shall I book that?"'
                          : 'Listening to your voice...'
                        : 'Simulated AI Receptionist'}
                    </h3>
                    <p className="text-xs text-[var(--text-3)] mt-1">
                      {isCalling
                        ? 'Realtime speech synthesis via OpenAI Realtime Engine'
                        : 'Click below to simulate an incoming caller scenario'}
                    </p>
                  </div>

                  <button
                    onClick={toggleDemoCall}
                    className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold text-sm transition ${
                      isCalling
                        ? 'bg-rose-600 hover:bg-rose-700 text-white'
                        : 'bg-[var(--teal-600)] hover:bg-[var(--teal-700)] text-white'
                    }`}
                  >
                    {isCalling ? (
                      <>
                        <MicOff className="h-4 w-4" />
                        <span>End Voice Session</span>
                      </>
                    ) : (
                      <>
                        <Mic className="h-4 w-4" />
                        <span>Start Test Call</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="rounded-xl bg-[var(--bg-page)] p-3 text-xs text-[var(--text-2)] space-y-1.5">
                  <div className="flex justify-between">
                    <span className="font-semibold">Tenant:</span>
                    <span>Apex Family Practice</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Capability:</span>
                    <span>Direct Calendar Booking + Triage</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section id="industries" className="py-20 bg-white border-t border-[var(--border)]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--teal-900)]">
              Tailored for Every High-Call Industry
            </h2>
            <p className="text-[var(--text-2)]">
              Equip different businesses with specialized AI voice receptionists that understand their specific domain.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Card 1 */}
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-page)] p-8 hover:shadow-lg transition">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--teal-100)] text-[var(--teal-700)] mb-6">
                <Stethoscope className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-[var(--teal-900)] mb-2">Hospitals & Clinics</h3>
              <p className="text-sm text-[var(--text-2)] mb-4">
                Handles patient inquiries, symptom intake, schedules appointments, and provides automatic SMS reminders.
              </p>
              <ul className="text-xs text-[var(--text-3)] space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[var(--teal-600)]" />
                  <span>HIPAA-ready data flows</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[var(--teal-600)]" />
                  <span>Emergency dispatch handoff</span>
                </li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-page)] p-8 hover:shadow-lg transition">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--teal-100)] text-[var(--teal-700)] mb-6">
                <Building2 className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-[var(--teal-900)] mb-2">Real Estate Agencies</h3>
              <p className="text-sm text-[var(--text-2)] mb-4">
                Qualifies buyers and renters, answers property pricing questions, and schedules site tours automatically.
              </p>
              <ul className="text-xs text-[var(--text-3)] space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[var(--teal-600)]" />
                  <span>Instant MLS / Listing knowledge</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[var(--teal-600)]" />
                  <span>Agent lead routing</span>
                </li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-page)] p-8 hover:shadow-lg transition">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--teal-100)] text-[var(--teal-700)] mb-6">
                <Store className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-[var(--teal-900)] mb-2">Local Shops & Services</h3>
              <p className="text-sm text-[var(--text-2)] mb-4">
                Answers hours, pricing, product availability, directions, and takes service reservations 24/7.
              </p>
              <ul className="text-xs text-[var(--text-3)] space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[var(--teal-600)]" />
                  <span>Zero missed after-hours calls</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[var(--teal-600)]" />
                  <span>Embeddable website widget</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-[var(--bg-page)] border-t border-[var(--border)]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--teal-900)]">
              Predictable SaaS Pricing
            </h2>
            <p className="text-[var(--text-2)]">
              Choose the right tier for your agency or business. Scale calling agents as your call volume grows.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3 max-w-5xl mx-auto">
            {/* Starter */}
            <div className="rounded-3xl border border-[var(--border)] bg-white p-8 shadow-sm">
              <div className="text-sm font-semibold text-[var(--teal-600)] uppercase tracking-wider">Starter</div>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-[var(--teal-900)]">$29</span>
                <span className="text-sm text-[var(--text-3)]">/mo</span>
              </div>
              <p className="mt-2 text-xs text-[var(--text-2)]">Ideal for single-location businesses.</p>
              <ul className="mt-6 space-y-3 text-sm text-[var(--text-2)]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" /> 1 AI Voice Receptionist
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Up to 300 minutes/month
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Automated calendar sync
                </li>
              </ul>
              <Link
                href="/signup"
                className="mt-8 block w-full rounded-xl border border-[var(--border-hi)] bg-[var(--teal-50)] py-3 text-center text-sm font-semibold text-[var(--teal-800)] hover:bg-[var(--teal-100)] transition"
              >
                Start Free Trial
              </Link>
            </div>

            {/* Pro */}
            <div className="relative rounded-3xl border-2 border-[var(--teal-600)] bg-white p-8 shadow-xl">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-[var(--teal-600)] px-3 py-1 text-[11px] font-bold text-white uppercase tracking-wider">
                Most Popular
              </div>
              <div className="text-sm font-semibold text-[var(--teal-600)] uppercase tracking-wider">Pro</div>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-[var(--teal-900)]">$79</span>
                <span className="text-sm text-[var(--text-3)]">/mo</span>
              </div>
              <p className="mt-2 text-xs text-[var(--text-2)]">For busy clinics, firms, and multi-staff teams.</p>
              <ul className="mt-6 space-y-3 text-sm text-[var(--text-2)]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" /> 3 AI Voice Calling Agents
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" /> 1,500 minutes/month
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Web widget & phone number integration
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Priority analytics & reporting
                </li>
              </ul>
              <Link
                href="/signup"
                className="mt-8 block w-full rounded-xl bg-[var(--teal-600)] py-3 text-center text-sm font-semibold text-white hover:bg-[var(--teal-700)] transition"
              >
                Get Pro Access
              </Link>
            </div>

            {/* Enterprise */}
            <div className="rounded-3xl border border-[var(--border)] bg-white p-8 shadow-sm">
              <div className="text-sm font-semibold text-[var(--teal-600)] uppercase tracking-wider">Agency / Enterprise</div>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-[var(--teal-900)]">$199</span>
                <span className="text-sm text-[var(--text-3)]">/mo</span>
              </div>
              <p className="mt-2 text-xs text-[var(--text-2)]">White-label SaaS & unlimited sub-tenants.</p>
              <ul className="mt-6 space-y-3 text-sm text-[var(--text-2)]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Unlimited tenants & agents
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Custom voice model training
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Dedicated account support & SLA
                </li>
              </ul>
              <Link
                href="/signup"
                className="mt-8 block w-full rounded-xl border border-[var(--border-hi)] bg-[var(--teal-50)] py-3 text-center text-sm font-semibold text-[var(--teal-800)] hover:bg-[var(--teal-100)] transition"
              >
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-[var(--border)] bg-white py-10">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <PhoneCall className="h-5 w-5 text-[var(--teal-600)]" />
            <span className="font-bold text-[var(--teal-900)]">AI Voice Receptionist SaaS</span>
          </div>
          <p className="text-xs text-[var(--text-3)]">
            Built with Next.js 14, TailwindCSS, Supabase & OpenAI Realtime Voice.
          </p>
        </div>
      </footer>
    </div>
  )
}
