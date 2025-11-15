import React from "react";

// Single-file React component for a simple marketing landing page
// Uses Tailwind CSS classes (no imports required in this preview)
// Default export so it can be previewed directly in the canvas.

export default function ElderlyPHRWebsite() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 antialiased">
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">PH</div>
            <div>
              <h1 className="text-lg font-semibold">PHR for Elders</h1>
              <p className="text-xs text-gray-500">Personal Health Records — offline-first, caregiver-friendly</p>
            </div>
          </div>
          <nav className="hidden md:flex gap-6 items-center text-sm">
            <a href="#features" className="hover:underline">Features</a>
            <a href="#how" className="hover:underline">How it works</a>
            <a href="#download" className="hover:underline">Download</a>
            <a href="#contact" className="px-4 py-2 bg-indigo-600 text-white rounded-lg">Get Started</a>
          </nav>
          <div className="md:hidden">{/* mobile menu icon placeholder */}
            <button className="p-2 rounded-md bg-gray-100">Menu</button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-14">
        <section className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">Keep elders' health records with them — always.</h2>
            <p className="mt-4 text-gray-700">A simple hybrid Personal Health Record (PHR) system built for low-connectivity communities: printable booklet + offline mobile app + community training.</p>

            <div className="mt-6 flex gap-4 flex-wrap">
              <a href="#download" className="inline-block px-5 py-3 bg-indigo-600 text-white rounded-lg shadow">Download App</a>
              <a href="#contact" className="inline-block px-5 py-3 border border-indigo-600 text-indigo-600 rounded-lg">Request Training</a>
            </div>

            <div className="mt-6 text-sm text-gray-600">30‑second promo: <strong>"Help elders carry their history — not their paperwork."</strong></div>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <div className="w-full h-56 bg-gray-100 rounded-lg flex items-center justify-center">
              <div className="text-center text-gray-400">Promo video / demo placeholder</div>
            </div>
            <div className="mt-4 text-sm text-gray-600">Play the 30‑second promo during community sessions or share on social media.</div>
          </div>
        </section>

        <section id="features" className="mt-14">
          <h3 className="text-2xl font-bold">What makes PHR for Elders different</h3>
          <div className="mt-6 grid md:grid-cols-3 gap-6">
            <FeatureCard title="Hybrid: Booklet + App" desc="A small printed booklet paired with an offline-first app — so records work with or without internet." />
            <FeatureCard title="Offline First" desc="Store data locally, sync when connectivity returns. Designed for rural barangays and clinics." />
            <FeatureCard title="Community Training" desc="Workshops for BHWs and caregivers to keep records accurate and useful." />
          </div>
        </section>

        <section id="how" className="mt-14">
          <h3 className="text-2xl font-bold">How it works</h3>
          <ol className="mt-6 space-y-4">
            <li className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-semibold">1. Fill the booklet</h4>
              <p className="text-sm text-gray-600">Record history, meds, allergies, vitals — easy fields and large fonts for elders.</p>
            </li>
            <li className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-semibold">2. Scan or enter into app</h4>
              <p className="text-sm text-gray-600">BHWs or caregivers can scan barcode or type key information into the app for digital backup.</p>
            </li>
            <li className="bg-white rounded-lg p-4 shadow-sm">
              <h4 className="font-semibold">3. Sync when online</h4>
              <p className="text-sm text-gray-600">Records sync to the cloud for continuity of care across providers.</p>
            </li>
          </ol>
        </section>

        <section id="download" className="mt-14 grid md:grid-cols-2 gap-6 items-center">
          <div className="bg-white rounded-lg p-6 shadow">
            <h3 className="text-xl font-bold">Get the app or order booklets</h3>
            <p className="mt-2 text-sm text-gray-600">APK for Android (offline-first). Printable booklet templates and facilitator guides available.</p>
            <div className="mt-4 flex gap-3">
              <a className="px-4 py-2 bg-indigo-600 text-white rounded">Download APK</a>
              <a className="px-4 py-2 border border-indigo-600 rounded">Order Booklets</a>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow">
            <h3 className="text-xl font-bold">Pilot program</h3>
            <p className="mt-2 text-sm text-gray-600">We run 4‑week pilots with barangay health centers: training, distributed booklets, and app onboarding.</p>
            <a className="mt-4 inline-block px-4 py-2 bg-indigo-50 text-indigo-700 rounded">Apply for pilot</a>
          </div>
        </section>

        <section id="contact" className="mt-14">
          <h3 className="text-2xl font-bold">Contact & Support</h3>
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <form className="bg-white p-6 rounded-lg shadow space-y-4">
              <div>
                <label className="block text-sm text-gray-700">Name</label>
                <input className="mt-1 w-full rounded-md border p-2" placeholder="Your name" />
              </div>
              <div>
                <label className="block text-sm text-gray-700">Email</label>
                <input className="mt-1 w-full rounded-md border p-2" placeholder="you@example.com" />
              </div>
              <div>
                <label className="block text-sm text-gray-700">Message</label>
                <textarea className="mt-1 w-full rounded-md border p-2" rows={4} placeholder="How can we help?" />
              </div>
              <button className="px-4 py-2 bg-indigo-600 text-white rounded">Send message</button>
            </form>

            <div className="bg-white p-6 rounded-lg shadow">
              <h4 className="font-semibold">Need fast help?</h4>
              <p className="text-sm text-gray-600 mt-2">Email: support@phr-elders.org</p>
              <p className="text-sm text-gray-600">Phone: +63 912 345 6789</p>
              <p className="text-sm text-gray-600 mt-4">Follow us: Facebook | YouTube | Messenger</p>
            </div>
          </div>
        </section>

        <footer className="mt-20 text-center text-sm text-gray-500">© {new Date().getFullYear()} PHR for Elders — Designed for community care</footer>
      </main>
    </div>
  );
}

function FeatureCard({ title, desc }) {
  return (
    <div className="bg-white rounded-lg p-5 shadow-sm">
      <h4 className="font-semibold">{title}</h4>
      <p className="mt-2 text-sm text-gray-600">{desc}</p>
    </div>
  );
}
