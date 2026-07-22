"use client";

import Link from "next/link";
import { Listing } from "@/types";
import Icon from "@/components/icons/Icon";

interface ListingCardProps {
  listing: Listing;
}

export default function ListingCard({ listing }: ListingCardProps) {
  return (
    <Link href={`/rooms/${listing.id}`} className="group block">
      <div className="rounded-xl overflow-hidden card-hover">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-gray-100 rounded-xl">
          <img
            src={listing.images[0]}
            alt={listing.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Favorite badge */}
          {listing.rating >= 4.8 && (
            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1 text-xs font-semibold text-gray-800 shadow-sm animate-fade-in-up">
              Favorito entre huéspedes
            </div>
          )}

          {/* Heart button */}
          <button
            className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-white/70 hover:bg-white transition-all duration-200 heart-btn"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            aria-label="Guardar en favoritos"
          >
            <Icon name="heart" size={18} className="text-gray-700" />
          </button>
        </div>

        {/* Info */}
        <div className="pt-2">
          <div className="flex items-start justify-between">
            <h3 className="font-semibold text-sm truncate flex-1 text-gray-900">
              {listing.location}
            </h3>
            <div className="flex items-center gap-1 text-sm shrink-0 ml-2">
              <Icon name="star" size={12} className="text-amber-500" />
              <span className="font-semibold">{listing.rating}</span>
            </div>
          </div>
          <p className="text-sm text-gray-500 truncate mt-0.5">
            {listing.title}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            <span className="font-semibold text-gray-900">
              ${listing.price}
            </span>{" "}
            noche
          </p>
        </div>
      </div>
    </Link>
  );
}