"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import CategoryFilters from "@/components/CategoryFilters";
import ListingGrid from "@/components/ListingGrid";
import SectionCarousel from "@/components/SectionCarousel";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import Icon from "@/components/icons/Icon";
import { listings, categories } from "@/data/listings";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const filteredListings = listings.filter((listing) => {
    const matchesCategory =
      !activeCategory || listing.category === activeCategory;
    const matchesSearch =
      !searchQuery ||
      listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      listing.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Group listings by category for carousels
  const topRated = [...listings].sort((a, b) => b.rating - a.rating).slice(0, 6);
  const beachListings = listings.filter((l) => l.category === "playa");
  const mansionListings = listings.filter((l) => l.category === "mansiones");
  const cabinListings = listings.filter((l) => l.category === "cabanas");

  // Get the active category label
  const activeCategoryLabel = activeCategory
    ? categories.find((c) => c.id === activeCategory)?.label
    : "";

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
        {loading ? (
          <Loader />
        ) : activeCategory ? (
          <>
            <div className="max-w-7xl mx-auto px-4 pt-6 pb-2">
              <h1 className="text-2xl font-bold text-gray-900">
                {activeCategoryLabel}
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                {filteredListings.length} propiedades encontradas
              </p>
            </div>
            {filteredListings.length === 0 ? (
              <div className="max-w-7xl mx-auto px-4 py-16 text-center">
                <Icon name="search" size={48} className="block mb-4 mx-auto text-gray-300" />
                <h2 className="text-xl font-semibold text-gray-900">
                  No se encontraron propiedades en esta categoría
                </h2>
                <p className="text-gray-500 mt-2">
                  Intenta con otra categoría
                </p>
              </div>
            ) : (
              <ListingGrid listings={filteredListings} />
            )}
          </>
        ) : (
          <>
            {/* Hero Section - Airbnb style */}
            <div className="max-w-7xl mx-auto px-4 pt-6 pb-2">
              <div className="bg-gradient-to-r from-[#FF385C] to-[#D91B4B] rounded-2xl p-8 md:p-12 text-white">
                <h1 className="text-3xl md:text-4xl font-bold leading-tight">
                  Encuentra el alojamiento perfecto para tu viaje
                </h1>
                <p className="text-lg text-white/80 mt-3 max-w-xl">
                  Desde cabañas acogedoras hasta mansiones de lujo. Explora
                  alojamientos únicos en los mejores destinos.
                </p>
                <div className="mt-6 flex gap-3">
                  <button
                    onClick={() => {
                      const firstCat = categories[0];
                      setActiveCategory(firstCat.id);
                    }}
                    className="bg-white text-[#FF385C] font-semibold px-6 py-2.5 rounded-full text-sm hover:bg-white/90 transition-colors"
                  >
                    Explorar alojamientos
                  </button>
                </div>
              </div>
            </div>

            {/* Top Rated Carousel */}
            <SectionCarousel
              title="Los favoritos de los huéspedes"
              subtitle="Los alojamientos mejor calificados en Airbnb"
              listings={topRated}
              linkText="Ver todo"
              linkHref="/catalog"
            />

            {/* Beach Carousel */}
            {beachListings.length > 0 && (
              <SectionCarousel
                title="Escapadas a la playa"
                subtitle="Relájate frente al mar"
                listings={beachListings}
                linkText="Ver todo"
                linkHref="/catalog?category=playa"
              />
            )}

            {/* Mansions Carousel */}
            {mansionListings.length > 0 && (
              <SectionCarousel
                title="Mansiones de lujo"
                subtitle="Experiencias exclusivas"
                listings={mansionListings}
                linkText="Ver todo"
                linkHref="/catalog?category=mansiones"
              />
            )}

            {/* Cabins Carousel */}
            {cabinListings.length > 0 && (
              <SectionCarousel
                title="Escapadas a la naturaleza"
                subtitle="Desconéctate en una cabaña"
                listings={cabinListings}
                linkText="Ver todo"
                linkHref="/catalog?category=cabanas"
              />
            )}

            {/* All listings grid */}
            <div className="max-w-7xl mx-auto px-4 pt-8 pb-2">
              <h2 className="text-2xl font-bold text-gray-900">
                Todos los alojamientos
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {listings.length} propiedades disponibles
              </p>
            </div>
            <ListingGrid listings={listings} />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
