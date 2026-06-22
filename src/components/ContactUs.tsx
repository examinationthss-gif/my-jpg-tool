import React, { useState } from 'react';
import { Mail, MessageSquare, AlertCircle, CheckCircle2, RefreshCw } from 'lucide-react';

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validations
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill out all required fields before sending.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    
    // Simulate real high-speed API call
    setTimeout(() => {
      setStatus('success');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    }, 1200);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 mt-4 animate-in fade-in duration-200" id="contact-us-view">
      
      {/* Contact Header */}
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-brand">Get in Touch</span>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
          Contact Support & Feedback
        </h1>
        <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
          Have questions regarding our client-side canvas technology, a feature proposal, or a security audit? Shoot us a message. We usually respond within 24 hours.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
        
        {/* Support channels cards column (4 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-gray-100 bg-white p-6 dark:border-gray-800 dark:bg-[#151515]">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 dark:bg-orange-500/10 text-orange-600 mb-4">
              <Mail className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">Contact Form Support</h3>
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              For all questions, feature requests, bug reports, and partnership inquiries, please use the secure contact form.
            </p>
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 font-medium">
              We typically respond within 24–48 hours.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 dark:border-gray-800 dark:bg-[#151515]">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 dark:bg-orange-500/10 text-orange-600 mb-4">
              <MessageSquare className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">Community Support</h3>
            <p className="text-xs text-orange-600 font-semibold bg-orange-50 dark:bg-orange-500/10 px-2 py-0.5 rounded max-w-max my-2">Coming Soon</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              We are building a dedicated community support center where users will be able to:
            </p>
            <ul className="mt-2 text-xs text-gray-500 dark:text-gray-400 gap-1 flex flex-col font-medium pl-1">
              <li className="flex items-center gap-1.5">• Request new tools</li>
              <li className="flex items-center gap-1.5">• Suggest features</li>
              <li className="flex items-center gap-1.5">• Report bugs</li>
              <li className="flex items-center gap-1.5">• Share feedback</li>
              <li className="flex items-center gap-1.5">• Vote on future updates</li>
            </ul>
            <p className="mt-3 text-xs text-gray-500 dark:text-gray-400 italic">
              Until then, please use the contact form below.
            </p>
          </div>
        </div>

        {/* Validated Contact Form Column (7 cols) */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm dark:border-gray-800 dark:bg-[#151515]">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Contact Our Team</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Get Help & Support • Send Us a Message</p>

            {status === 'success' && (
              <div className="mb-6 rounded-xl bg-emerald-50 dark:bg-emerald-950/10 border border-emerald-200 dark:border-emerald-900/30 p-4 text-emerald-800 dark:text-emerald-400 flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-emerald-500" />
                <div>
                  <h4 className="font-bold text-sm">Message Sent Successfully!</h4>
                  <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-500 leading-normal">
                    Thank you for contacting My JPG Tool. Our friendly support team will review your message and reach back within 24 hours.
                  </p>
                </div>
              </div>
            )}

            {status === 'error' && (
              <div className="mb-6 rounded-xl bg-rose-50 dark:bg-rose-950/10 border border-rose-200 dark:border-rose-900/30 p-4 text-rose-855 dark:text-rose-455 flex items-start gap-3">
                <AlertCircle className="h-5 w-5 shrink-0 mt-0.5 text-rose-500" />
                <div>
                  <h4 className="font-bold text-sm text-rose-800 dark:text-rose-400">Please check your inputs</h4>
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-500">{errorMessage}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-1.5 text-left">
                  <label htmlFor="name" className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                    Your Name <span className="text-brand">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-200 bg-gray-50/50 px-4 py-2.5 text-sm transition focus:border-brand focus:bg-white focus:outline-none dark:border-gray-800 dark:bg-[#1A1A1A] dark:focus:border-brand dark:focus:bg-[#121212] dark:text-white"
                    placeholder="Your Name"
                    disabled={status === 'submitting'}
                    required
                  />
                </div>
                <div className="space-y-1.5 text-left">
                  <label htmlFor="email" className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                    Email Address <span className="text-brand">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-200 bg-gray-50/50 px-4 py-2.5 text-sm transition focus:border-brand focus:bg-white focus:outline-none dark:border-gray-800 dark:bg-[#1A1A1A] dark:focus:border-brand dark:focus:bg-[#121212] dark:text-white"
                    placeholder="your@email.com"
                    disabled={status === 'submitting'}
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5 text-left">
                <label htmlFor="subject" className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-200 bg-gray-50/50 px-4 py-2.5 text-sm transition focus:border-brand focus:bg-white focus:outline-none dark:border-gray-800 dark:bg-[#1A1A1A] dark:focus:border-brand dark:focus:bg-[#121212] dark:text-white"
                  placeholder="Tool Issue / Feature Suggestion"
                  disabled={status === 'submitting'}
                />
              </div>

              <div className="space-y-1.5 text-left">
                <label htmlFor="message" className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Message <span className="text-brand">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full rounded-lg border border-gray-200 bg-gray-50/50 px-4 py-2.5 text-sm transition focus:border-brand focus:bg-white focus:outline-none dark:border-gray-800 dark:bg-[#1A1A1A] dark:focus:border-brand dark:focus:bg-[#121212] dark:text-white resize-none"
                  placeholder="Tell us how we can help..."
                  disabled={status === 'submitting'}
                  required
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full h-11 items-center justify-center rounded-lg bg-orange-600 px-4 text-sm font-semibold text-white shadow-md shadow-orange-600/10 transition-colors hover:bg-orange-700 hover:shadow-orange-600/20 disabled:opacity-50 cursor-pointer flex gap-2"
              >
                {status === 'submitting' ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <span>Send Message</span>
                )}
              </button>
            </form>
          </div>
        </div>

      </div>

    </div>
  );
}
