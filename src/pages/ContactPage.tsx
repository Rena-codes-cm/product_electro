import { Check, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import React, { useState } from 'react';
import { STORE_CONFIG } from '../config/store';
import { buildWhatsAppUrl } from '../utils/format';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const whatsappGreeting = buildWhatsAppUrl(
    `Hello ${STORE_CONFIG.name}, I have a question about your products.`,
  );

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-[#E5DFD5] dark:border-[#2D2C29] pb-8">
        <p className="text-xs font-medium tracking-wider uppercase text-[#7E6230] dark:text-[#D1B681]">
          We&apos;re here to help
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-[#1C1C1E] dark:text-[#F4F0E8]">
          Contact Us
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#57534E] dark:text-[#ABA499]">
          Questions about specifications, bulk desk orders, or shipping timelines? Reach us directly on WhatsApp or by email.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Direct Contact Details */}
        <div className="space-y-8 lg:col-span-5">
          <div className="space-y-5">
            <div className="flex items-start gap-3.5">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#7E6230] dark:text-[#D1B681]" aria-hidden="true" />
              <div>
                <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#6B655D] dark:text-[#ABA499]">
                  Studio Address
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-[#1C1C1E] dark:text-[#F4F0E8]">
                  {STORE_CONFIG.addressLine1}
                  <br />
                  {STORE_CONFIG.addressLine2}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#7E6230] dark:text-[#D1B681]" aria-hidden="true" />
              <div>
                <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#6B655D] dark:text-[#ABA499]">
                  Phone & WhatsApp
                </h2>
                <p className="mt-1 text-sm tabular-nums text-[#1C1C1E] dark:text-[#F4F0E8]">
                  {STORE_CONFIG.phone}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#7E6230] dark:text-[#D1B681]" aria-hidden="true" />
              <div>
                <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#6B655D] dark:text-[#ABA499]">
                  Email
                </h2>
                <a
                  href={`mailto:${STORE_CONFIG.email}`}
                  className="mt-1 block text-sm text-[#1C1C1E] dark:text-[#F4F0E8] hover:text-[#7E6230] dark:hover:text-[#D1B681] transition-colors"
                >
                  {STORE_CONFIG.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#7E6230] dark:text-[#D1B681]" aria-hidden="true" />
              <div>
                <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#6B655D] dark:text-[#ABA499]">
                  Support Hours
                </h2>
                <p className="mt-1 text-sm text-[#1C1C1E] dark:text-[#F4F0E8]">
                  {STORE_CONFIG.hours}
                </p>
              </div>
            </div>
          </div>

          <a
            href={whatsappGreeting}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#1C1C1E] dark:bg-[#F4F0E8] px-6 py-3.5 text-sm font-medium text-[#FAF8F5] dark:text-[#121214] hover:opacity-90 transition-opacity"
          >
            <MessageCircle className="h-4 w-4" />
            Chat on WhatsApp
          </a>
        </div>

        {/* Visual Enquiry Form (Demo) */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[#E5DFD5] dark:border-[#2D2C29] bg-[#F2EEE7]/50 dark:bg-[#17171A] p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-medium text-[#1C1C1E] dark:text-[#F4F0E8]">
              Send a message
            </h2>
            <p className="mt-1.5 text-xs text-[#6B655D] dark:text-[#ABA499]">
              Demonstration form — submissions are not transmitted over a server. Use WhatsApp above for instant enquiries.
            </p>

            {submitted ? (
              <div className="mt-8 flex items-start gap-3 rounded-xl border border-[#B8975A]/50 bg-[#FAF8F5] dark:bg-[#121214] p-5 text-sm text-[#1C1C1E] dark:text-[#F4F0E8]">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7E6230] dark:text-[#D1B681]" />
                <div>
                  <p className="font-medium">Demo message received</p>
                  <p className="mt-1 text-xs text-[#57534E] dark:text-[#ABA499]">
                    No email was sent since this is a static storefront preview.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-3 text-xs font-medium text-[#7E6230] dark:text-[#D1B681] hover:underline cursor-pointer"
                  >
                    Send another note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#ABA499]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-lg border border-[#D8D0C2] dark:border-[#34322E] bg-[#FAF8F5] dark:bg-[#121214] px-4 py-3 text-sm text-[#1C1C1E] dark:text-[#F4F0E8] placeholder:text-[#8A8378] focus:border-[#B8975A] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#ABA499]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-lg border border-[#D8D0C2] dark:border-[#34322E] bg-[#FAF8F5] dark:bg-[#121214] px-4 py-3 text-sm text-[#1C1C1E] dark:text-[#F4F0E8] placeholder:text-[#8A8378] focus:border-[#B8975A] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#ABA499]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="How can we assist you?"
                    className="mt-2 w-full rounded-lg border border-[#D8D0C2] dark:border-[#34322E] bg-[#FAF8F5] dark:bg-[#121214] px-4 py-3 text-sm text-[#1C1C1E] dark:text-[#F4F0E8] placeholder:text-[#8A8378] focus:border-[#B8975A] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="rounded-lg bg-[#1C1C1E] dark:bg-[#F4F0E8] px-6 py-3 text-sm font-medium text-[#FAF8F5] dark:text-[#121214] hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Submit enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
