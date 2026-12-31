import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-28 text-center sm:px-6">
      <p className="font-serif text-lg text-[#7E6230] dark:text-[#D1B681] tabular-nums">404</p>
      <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#1C1C1E] dark:text-[#F4F0E8]">
        Page not found
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-[#57534E] dark:text-[#ABA499]">
        The page you are looking for does not exist or may have moved. Head back home or explore the gadget catalogue.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg bg-[#1C1C1E] dark:bg-[#F4F0E8] px-6 py-3 text-sm font-medium text-[#FAF8F5] dark:text-[#121214] hover:opacity-90 transition-opacity"
        >
          <ArrowLeft className="h-4 w-4" />
          Return home
        </Link>
        <Link
          to="/shop"
          className="rounded-lg border border-[#D8D0C2] dark:border-[#3A3834] px-6 py-3 text-sm font-medium text-[#1C1C1E] dark:text-[#F4F0E8] hover:border-[#B8975A] transition-colors"
        >
          Browse shop
        </Link>
      </div>
    </div>
  );
}
