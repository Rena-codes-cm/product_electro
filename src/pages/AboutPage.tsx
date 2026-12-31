import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductIllustration } from '../components/ProductIllustration';
import { STORE_CONFIG } from '../config/store';

const PRINCIPLES = [
  {
    number: '01',
    title: 'Quiet Utility',
    body: 'We choose objects that earn their place on your desk or nightstand. Matte finishes, muted brass accents, and balanced proportions replace loud plastics and distracting blinking lights.',
  },
  {
    number: '02',
    title: 'Straightforward Pricing',
    body: 'Every item carries a transparent price in Indian Rupees with no inflated countdown banners, artificial flash sales, or surprise checkout fees.',
  },
  {
    number: '03',
    title: 'Human Conversation',
    body: 'Instead of an automated payment gate, orders open directly in WhatsApp so you can confirm stock, delivery dates, and payment options with a real person.',
  },
];

export function AboutPage() {
  return (
    <div>
      <section className="border-b border-[#E5DFD5] dark:border-[#2D2C29]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-wider uppercase text-[#7E6230] dark:text-[#D1B681]">
              About {STORE_CONFIG.name}
            </p>
            <h1 className="mt-3 font-serif text-4xl font-medium leading-[1.15] tracking-tight text-[#1C1C1E] dark:text-[#F4F0E8] sm:text-5xl">
              Everyday technology, edited with restraint.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#57534E] dark:text-[#B5AEA2]">
              {STORE_CONFIG.name} began with a simple observation: most online electronics stores overwhelm you with hundreds of nearly identical items. We take the opposite approach—curating a compact collection of sixteen well-proportioned pieces across audio, wearables, charging, smart home, and desk accessories.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#57534E] dark:text-[#ABA499]">
              Every product shown in this storefront is part of our static demonstration catalogue with invented names and custom vector illustrations.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#E5DFD5] dark:border-[#2D2C29] bg-[#F2EEE7] dark:bg-[#1E1E21]">
              <div className="aspect-[4/3] w-full">
                <ProductIllustration
                  illustration="desk-lamp"
                  title="Halo Touch Ambient Lamp studio illustration"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-xl">
          <p className="text-xs font-medium tracking-wider uppercase text-[#7E6230] dark:text-[#D1B681]">
            How we curate
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#1C1C1E] dark:text-[#F4F0E8]">
            Three guiding principles
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
          {PRINCIPLES.map((item) => (
            <div key={item.number} className="border-t border-[#D8D0C2] dark:border-[#34322E] pt-6">
              <span className="font-serif text-sm text-[#7E6230] dark:text-[#D1B681] tabular-nums">
                {item.number}
              </span>
              <h3 className="mt-3 font-serif text-2xl font-medium text-[#1C1C1E] dark:text-[#F4F0E8]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#57534E] dark:text-[#ABA499]">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap items-center gap-4 border-t border-[#E5DFD5] dark:border-[#2D2C29] pt-10">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-lg bg-[#1C1C1E] dark:bg-[#F4F0E8] px-6 py-3.5 text-sm font-medium text-[#FAF8F5] dark:text-[#121214] hover:opacity-90 transition-opacity"
          >
            Browse the collection
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/contact"
            className="rounded-lg border border-[#D8D0C2] dark:border-[#3A3834] px-6 py-3.5 text-sm font-medium text-[#1C1C1E] dark:text-[#F4F0E8] hover:border-[#B8975A] transition-colors"
          >
            Get in touch
          </Link>
        </div>
      </section>
    </div>
  );
}
