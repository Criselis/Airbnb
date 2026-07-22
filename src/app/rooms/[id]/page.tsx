"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import ImageGallery from "@/components/ImageGallery";
import ListingHeader from "@/components/ListingHeader";
import HostInfo from "@/components/HostInfo";
import AmenitiesGrid from "@/components/AmenitiesGrid";
import BookingCard from "@/components/BookingCard";
import BackButton from "@/components/BackButton";
import Icon from "@/components/icons/Icon";
import Footer from "@/components/Footer";
import { listings } from "@/data/listings";

export default function RoomDetailPage() {
  const params = useParams();
  const [loading, setLoading] = useState(true);

  const listing = listings.find((l) => l.id === params.id);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar showSearch={false} />
        <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-6">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/4" />
            <div className="aspect-4/3 md:aspect-3/1 bg-gray-200 rounded-xl" />
            <div className="h-8 bg-gray-200 rounded w-3/4" />
            <div className="h-4 bg-gray-200 rounded w-1/2" />
            <div className="grid grid-cols-2 gap-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-6 bg-gray-200 rounded" />
              ))}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar showSearch={false} />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <Icon name="casa-arbol" size={48} className="block mb-4 mx-auto text-gray-300" />
            <h1 className="text-xl font-semibold text-gray-900">
              Propiedad no encontrada
            </h1>
            <p className="text-gray-500 mt-2">
              La propiedad que buscas no existe o ha sido eliminada.
            </p>
            <BackButton />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar showSearch={false} />
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-6">
        <div className="mb-4">
          <BackButton />
        </div>

        <ImageGallery images={listing.images} title={listing.title} />

        <div className="mt-6 flex flex-col md:flex-row gap-8">
          {/* Left column - Details */}
          <div className="flex-1">
            <ListingHeader listing={listing} />
            <HostInfo host={listing.host} />
            <p className="py-4 text-gray-700 text-sm leading-relaxed border-b border-gray-200">
              {listing.description}
            </p>
            <AmenitiesGrid amenities={listing.amenities} />
          </div>

          {/* Right column - Booking */}
          <div className="w-full md:w-80 shrink-0">
            <div className="md:sticky md:top-24">
              <BookingCard listing={listing} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}