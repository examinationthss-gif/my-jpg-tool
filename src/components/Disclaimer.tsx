import React from 'react';
import { AlertTriangle, ShieldAlert } from 'lucide-react';

export default function Disclaimer() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 mt-4 animate-in fade-in duration-200" id="disclaimer-view">
      
      {/* Disclaimer Title Header */}
      <div className="border-b border-gray-100 dark:border-gray-800 pb-8 text-center sm:text-left">
        <span className="text-xs font-bold uppercase tracking-widest text-[#F59E0B]">Legal Notice & Terms</span>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white flex items-center justify-center sm:justify-start gap-2.5">
          <AlertTriangle className="h-8 w-8 text-[#F59E0B]" />
          <span>Disclaimer of Liability</span>
        </h1>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Last Updated: June 22, 2026 // Standard terms of use for My JPG Tool
        </p>
      </div>

      {/* Structured Legal Articles */}
      <div className="mt-12 space-y-8 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
        
        <section className="space-y-3">
          <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white">
            1. Service Provided "As-Is"
          </h2>
          <p>
            All utility programs, converters, analyzers, sliders, and tools available on **My JPG Tool** (the "Service") are provided on an "as-is" and "as-available" basis without any warranties of any kind, whether express or implied.
          </p>
          <p>
            While we apply comprehensive unit test systems to ensure our conversion formulas and metadata strippers function with complete mathematical precision, we do not guarantee that the result files are entirely free from orientation modifications, compression artifacts, or color gamut variances. You assume full responsibility for confirming the technical specifications of your download before submitting assets to professional workflows (such as expensive physical print processes or active web deploys).
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white">
            2. Local Execution Notice
          </h2>
          <p>
            The Service does not maintain active network processes to store or back up your historical edits. Because files processed in our workspace exist only inside your physical computer's ephemeral system memory loops, **closing your browser viewport or reloading your window instantly clears all states and outputs.**
          </p>
          <p>
            My JPG Tool is not liable for data loss, unsaved progress, or accidental tab closures resulting in the loss of unsaved files. It is the user's sole responsibility to ensure all edited images are saved and downloaded explicitly.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white">
            3. Limitation of Liability
          </h2>
          <p>
            Under no circumstances shall My JPG Tool, its authors, hosts, developers, or affiliates be held liable for any damages whatsoever, including but not limited to direct, indirect, incidental, special, consequential, or exemplary damages, or damages for loss of profits, business interruptions, brand damage, or personal data compromises, arising out of or in connection with the use, inability to use, or performance metrics of these free tools.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white">
            4. External References & APIs
          </h2>
          <p>
            Any links to external documentation resources, standards portals, or design articles are supplied purely for educational and contextual purposes. We do not endorse, monitor, or execute authority over third-party platforms, and we make no guarantees regarding their security settings or compliance metrics.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white">
            5. Intellectual Integrity & Regulatory Compliance
          </h2>
          <p>
            Users are strictly forbidden from uploading files containing malicious viruses, trojans, or scripts that seek to overrun local device security models. You must have adequate copyrights or user licenses for any image submitted to our canvas converters. We decline any responsibility or legal weight pertaining to trademark or copyright litigation arising from unapproved client modifications.
          </p>
        </section>

      </div>

    </div>
  );
}
