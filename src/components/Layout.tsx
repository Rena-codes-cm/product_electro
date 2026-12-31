import { Outlet } from 'react-router-dom';
import { Footer } from './Footer';
import { Header } from './Header';
import { ScrollToTop } from './ScrollToTop';
import { Toast } from './Toast';

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] dark:bg-[#121214] text-[#1C1C1E] dark:text-[#F4F0E8]">
      <button
        type="button"
        onClick={() => {
          const main = document.getElementById('main-content');
          main?.focus();
          main?.scrollIntoView({ behavior: 'smooth' });
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#1C1C1E] focus:px-4 focus:py-2 focus:text-sm focus:text-[#FAF8F5]"
      >
        Skip to main content
      </button>
      <ScrollToTop />
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      <Footer />
      <Toast />
    </div>
  );
}
