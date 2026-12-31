import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../data/products';
import type { ProductCategory } from '../types';

type SortOption = 'featured' | 'best-sellers' | 'new-arrivals' | 'price-asc' | 'price-desc' | 'name-asc';

type PriceRange = 'all' | 'under-3500' | '3500-8000' | 'over-8000';

const PRICE_RANGES: Array<{ value: PriceRange; label: string }> = [
  { value: 'all', label: 'All prices' },
  { value: 'under-3500', label: 'Under ₹3,500' },
  { value: '3500-8000', label: '₹3,500 – ₹8,000' },
  { value: 'over-8000', label: 'Over ₹8,000' },
];

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = searchParams.get('category');
  const validCategory: ProductCategory | 'All' = PRODUCT_CATEGORIES.includes(
    initialCategory as ProductCategory,
  )
    ? (initialCategory as ProductCategory)
    : 'All';

  const initialQuery = searchParams.get('q') ?? '';
  const initialSort = (searchParams.get('sort') as SortOption) || 'featured';

  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'All'>(validCategory);
  const [priceRange, setPriceRange] = useState<PriceRange>('all');
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);
  const [searchQuery, setSearchQuery] = useState(initialQuery);

  // Sync with header search / footer category links when URL changes
  useEffect(() => {
    const paramCat = searchParams.get('category');
    setSelectedCategory(
      PRODUCT_CATEGORIES.includes(paramCat as ProductCategory)
        ? (paramCat as ProductCategory)
        : 'All',
    );
    const paramQuery = searchParams.get('q');
    if (paramQuery !== null) {
      setSearchQuery(paramQuery);
    }
    const paramSort = searchParams.get('sort') as SortOption | null;
    if (paramSort) {
      setSortBy(paramSort);
    }
  }, [searchParams]);

  const handleCategorySelect = (category: ProductCategory | 'All') => {
    setSelectedCategory(category);
    const next = new URLSearchParams(searchParams);
    if (category === 'All') {
      next.delete('category');
    } else {
      next.set('category', category);
    }
    setSearchParams(next, { replace: true });
  };

  const resetAllFilters = () => {
    setSelectedCategory('All');
    setPriceRange('all');
    setSortBy('featured');
    setSearchQuery('');
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matches = PRODUCTS.filter((product) => {
      if (selectedCategory !== 'All' && product.category !== selectedCategory) {
        return false;
      }

      if (priceRange === 'under-3500' && product.price >= 3500) {
        return false;
      }
      if (priceRange === '3500-8000' && (product.price < 3500 || product.price > 8000)) {
        return false;
      }
      if (priceRange === 'over-8000' && product.price <= 8000) {
        return false;
      }

      if (q) {
        const haystack = `${product.name} ${product.category} ${product.finish} ${product.shortTagline}`.toLowerCase();
        if (!haystack.includes(q)) {
          return false;
        }
      }

      return true;
    });

    const sorted = [...matches];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'best-sellers':
        sorted.sort((a, b) => Number(Boolean(b.bestSeller)) - Number(Boolean(a.bestSeller)));
        break;
      case 'new-arrivals':
        sorted.sort((a, b) => Number(Boolean(b.newArrival)) - Number(Boolean(a.newArrival)));
        break;
      default:
        break;
    }

    return sorted;
  }, [selectedCategory, priceRange, sortBy, searchQuery]);

  const hasActiveFilters =
    selectedCategory !== 'All' || priceRange !== 'all' || searchQuery.trim().length > 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-[#E5DFD5] dark:border-[#2D2C29] pb-8">
        <p className="text-xs font-medium tracking-wider uppercase text-[#7E6230] dark:text-[#D1B681]">
          Complete catalogue
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-[#1C1C1E] dark:text-[#F4F0E8]">
          Shop Easy Gadgets
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#57534E] dark:text-[#ABA499]">
          Filter across Audio, Wearables, Charging, Smart Home, and Desk Accessories. Every price is listed in Indian Rupees (₹).
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="group"
        aria-label="Filter by category"
        className="mt-8 flex flex-wrap items-center gap-2"
      >
        {(['All', ...PRODUCT_CATEGORIES] as Array<ProductCategory | 'All'>).map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => handleCategorySelect(category)}
              className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#1C1C1E] text-[#FAF8F5] dark:bg-[#F4F0E8] dark:text-[#121214]'
                  : 'border border-[#E5DFD5] dark:border-[#2D2C29] text-[#4F4B45] dark:text-[#B9B2A7] hover:border-[#B8975A] hover:text-[#1C1C1E] dark:hover:text-[#F4F0E8]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Search, Price, Sort Toolbar */}
      <div className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-[#E5DFD5] dark:border-[#2D2C29] bg-[#F2EEE7]/50 dark:bg-[#17171A] p-4 sm:grid-cols-12 sm:items-center">
        <div className="relative sm:col-span-5">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B655D] dark:text-[#ABA499]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search by name, finish, or category..."
            aria-label="Search products"
            className="w-full rounded-lg border border-[#D8D0C2] dark:border-[#34322E] bg-[#FAF8F5] dark:bg-[#121214] py-2.5 pl-10 pr-9 text-sm text-[#1C1C1E] dark:text-[#F4F0E8] placeholder:text-[#8A8378] focus:border-[#B8975A] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search query"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6B655D] hover:text-[#1C1C1E] dark:hover:text-[#F4F0E8] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="sm:col-span-3">
          <label htmlFor="price-filter" className="sr-only">
            Filter by price
          </label>
          <select
            id="price-filter"
            value={priceRange}
            onChange={(event) => setPriceRange(event.target.value as PriceRange)}
            className="w-full rounded-lg border border-[#D8D0C2] dark:border-[#34322E] bg-[#FAF8F5] dark:bg-[#121214] px-3 py-2.5 text-sm text-[#1C1C1E] dark:text-[#F4F0E8] focus:border-[#B8975A] focus:outline-none"
          >
            {PRICE_RANGES.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-4 flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-[#6B655D] dark:text-[#ABA499] shrink-0 hidden sm:block" aria-hidden="true" />
          <label htmlFor="sort-order" className="sr-only">
            Sort products
          </label>
          <select
            id="sort-order"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value as SortOption)}
            className="w-full rounded-lg border border-[#D8D0C2] dark:border-[#34322E] bg-[#FAF8F5] dark:bg-[#121214] px-3 py-2.5 text-sm text-[#1C1C1E] dark:text-[#F4F0E8] focus:border-[#B8975A] focus:outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="best-sellers">Sort: Best Sellers First</option>
            <option value="new-arrivals">Sort: New Arrivals First</option>
            <option value="price-asc">Sort: Price Low to High</option>
            <option value="price-desc">Sort: Price High to Low</option>
            <option value="name-asc">Sort: Name A to Z</option>
          </select>
        </div>
      </div>

      {/* Results count & reset */}
      <div className="mt-6 flex items-center justify-between gap-4 text-xs text-[#6B655D] dark:text-[#ABA499]">
        <p className="tabular-nums">
          Showing {filteredProducts.length} of {PRODUCTS.length} products
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetAllFilters}
            className="font-medium text-[#7E6230] dark:text-[#D1B681] hover:underline cursor-pointer"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Product Grid or Empty State */}
      {filteredProducts.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-[#E5DFD5] dark:border-[#2D2C29] bg-[#F2EEE7]/40 dark:bg-[#17171A] px-6 py-16 text-center">
          <h2 className="font-serif text-2xl font-medium text-[#1C1C1E] dark:text-[#F4F0E8]">
            No matching gadgets found
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#57534E] dark:text-[#ABA499]">
            Try widening your price filter, selecting another category, or clearing your search term.
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-6 rounded-lg bg-[#1C1C1E] dark:bg-[#F4F0E8] px-5 py-2.5 text-sm font-medium text-[#FAF8F5] dark:text-[#121214] hover:opacity-90 transition-opacity cursor-pointer"
          >
            Show all products
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
