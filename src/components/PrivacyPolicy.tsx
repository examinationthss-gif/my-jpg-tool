import React from 'react';
import { ShieldAlert, Fingerprint, RefreshCw, KeyRound } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 mt-4 animate-in fade-in duration-200" id="privacy-policy-view">
      
      {/* Policy Title Header */}
      <div className="border-b border-gray-100 dark:border-gray-800 pb-8 text-center sm:text-left">
        <span className="text-xs font-bold uppercase tracking-widest text-brand">Secure Environment Standards</span>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
          Data Security & Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Last Updated: June 22, 2026 // Effective immediately for all browser nodes
        </p>
      </div>

      {/* Visual Privacy Principles Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
        <div className="flex flex-col items-center p-6 border border-gray-100 dark:border-gray-800 rounded-xl bg-gray-50/50 dark:bg-card-dark/30 text-center">
          <ShieldAlert className="h-8 w-8 text-brand" />
          <h3 className="mt-3 text-sm font-bold text-gray-900 dark:text-white">Zero Server Stream</h3>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Your photos are parsed solely in your local viewport canvas. Zero network transfers.</p>
        </div>
        <div className="flex flex-col items-center p-6 border border-gray-100 dark:border-gray-800 rounded-xl bg-gray-50/50 dark:bg-card-dark/30 text-center">
          <Fingerprint className="h-8 w-8 text-brand" />
          <h3 className="mt-3 text-sm font-bold text-gray-900 dark:text-white">No Telemetry Tracking</h3>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">We do not store cookies, configure user profiles, or log camera IP coordinates.</p>
        </div>
        <div className="flex flex-col items-center p-6 border border-gray-100 dark:border-gray-800 rounded-xl bg-gray-50/50 dark:bg-card-dark/30 text-center">
          <RefreshCw className="h-8 w-8 text-brand" />
          <h3 className="mt-3 text-sm font-bold text-gray-900 dark:text-white">Ephemeral Memory</h3>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">All local image assets evaporate completely the millisecond you close your browser tab.</p>
        </div>
      </div>

      {/* Detailed Legal and Technical Statement */}
      <div className="mt-12 space-y-8 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
        
        <section className="space-y-3">
          <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded bg-brand/10 text-brand text-xs font-mono">1</span>
            Declaration of absolute privacy
          </h2>
          <p>
            This policy outlines how **My JPG Tool** (the "Platform") manages your image files. In short: **We do not collect them**.
          </p>
          <p>
            Unlike typical online image converters that stream your uploaded payloads up to a centralized cloud architecture for server processing, all tools present on My JPG Tool operate locally on your physical client processor (e.g. your device). Your file transfers stay strictly offline in the browser sandbox memory blocks.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded bg-brand/10 text-brand text-xs font-mono">2</span>
            Methodological File Isolation
          </h2>
          <p>
            When registering files via drag-and-drop or browsing, the process leverages the standard browser **FileReader API**. The data is fed directly into a localized HTML5 **CanvasRenderingContext2D** object in the current instance window.
          </p>
          <p>
            At no point is any content or secondary file streams transmitted to our domain API or external servers. No user records or analytics identifiers are associated with individual processing units.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded bg-brand/10 text-brand text-xs font-mono">3</span>
            Analytical Cookies & Web Tracking
          </h2>
          <p>
            We choose **not** to deploy invasive advertising or marketing tags (such as Facebook Pixel or tracking beacons) that track you across external resources. We may aggregate extremely high-level, anonymous visitor traffic statistics (such as page loads) for host platform capacity audits, without collecting specific user data.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded bg-brand/10 text-brand text-xs font-mono">4</span>
            Enterprise and Intellectual Property Alignment
          </h2>
          <p>
            Corporate users, artists, government operators, and design teams retain 100% intellectual property ownership of all assets generated or processed. Because no items are saved, duplicated, or cached anywhere on My JPG Tool, using these suites creates zero risk of corporate espionage, leaks, or visual infringement.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded bg-brand/10 text-brand text-xs font-mono">5</span>
            Contact Privacy Officer
          </h2>
          <p>
            If you have questions regarding the browser-level sandbox security or need clarification regarding the local file execution, you are welcome to send an email inquiry using our dedicated contact form or write us at <span className="font-mono text-brand">privacy@myjpgtool.com</span>. We will respond promptly within standard business hours.
          </p>
        </section>

      </div>

    </div>
  );
}
