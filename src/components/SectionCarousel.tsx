"use client";

import { useRef } from "react";
import Link from "next/link";
import { Listing } from "@/types";
import ListingCard from "./ListingCard";
import Icon from "@/components/icons/Icon";

interface SectionCarouselProps {
  title: string;
  subtitle?: string;
  listings: Listing[];
  linkText?: string;
  linkHref?: string;
}

export default function SectionCarousel({
  title,
  subtitle,
  listings,
  linkText,
  linkHref,
}: SectionCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.6;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-end justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
          {subtitle && (
            <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
          )}
        </div>
        {linkText && linkHref && (
          <Link
            href={linkHref}
            className="hidden sm:block text-sm font-semibold text-gray-900 underline hover:text-gray-600 transition-colors"
          >
            {linkText}
          </Link>
        )}
      </div>

      {/* Carousel */}
      <div className="relative group">
        {/* Left Arrow */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 z-10 w-8 h-8 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:shadow-xl"
          aria-label="Anterior"
        >
          <Icon name="chevron-left" size={16} className="text-gray-700" />
        </button>

        {/* Scrollable container */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide smooth-scroll pb-2"
        >
          {listings.map((listing) => (
            <div
              key={listing.id}
              className="min-w-[280px] sm:min-w-[300px] flex-shrink-0"
            >
              <ListingCard listing={listing} />
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 z-10 w-8 h-8 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:shadow-xl"
          aria-label="Siguiente"
        >
          <Icon name="chevron-right" size={16} className="text-gray-700" />
        </button>
      </div>

      {/* Mobile "Ver todo" link */}
      {linkText && linkHref && (
        <div className="sm:hidden mt-3 text-center">
          <Link
            href={linkHref}
            className="text-sm font-semibold text-gray-900 underline"
          >
            {linkText}
          </Link>
        </div>
      )}
    </section>
  );
}