"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import CategoryFilters from "@/components/CategoryFilters";
import ListingGrid from "@/components/ListingGrid";
import ResultsHeader from "@/components/ResultsHeader";
import MapArea from "@/components/MapArea";
import Loader from "@/components/Loader";
import Footer from "@/components/Footer";
import { listings } from "@/data/listings";
import { SortOption } from "@/types";

function CatalogContent() {
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState(searchParams.get("category") || "");
  const [sortOption, setSortOption] = useState<SortOption>("default");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Sync category from URL when it changes
  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) {
      setActiveCategory(cat);
    }
  }, [searchParams]);

  let filteredListings = listings.filter((listing) => {
    const matchesCategory =
      !activeCategory || listing.category === activeCategory;
    const matchesSearch =
      !searchQuery ||
      listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      listing.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sort
  if (sortOption === "price-asc") {
    filteredListings = [...filteredListings].sort((a, b) => a.price - b.price);
  } else if (sortOption === "price-desc") {
    filteredListings = [...filteredListings].sort(
      (a, b) => b.price - a.price
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <CategoryFilters
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />
      <main className="flex-1">
        <ResultsHeader
          total={filteredListings.length}
          sortOption={sortOption}
          onSortChange={setSortOption}
        />
        {loading ? (
          <Loader />
        ) : (
          <div className="flex flex-col md:flex-row gap-6 max-w-7xl mx-auto px-4 py-6">
            <div className="flex-1">
              <ListingGrid listings={filteredListings} />
            </div>
            <div className="w-full md:w-80 lg:w-96 shrink-0">
              <div className="md:sticky md:top-24">
                <MapArea />
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense fallback={<Loader />}>
      <CatalogContent />
    </Suspense>
  );
}