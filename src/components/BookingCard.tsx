"use client";

import { useState } from "react";
import { Listing } from "@/types";
import Icon from "@/components/icons/Icon";

interface BookingCardProps {
  listing: Listing;
}

export default function BookingCard({ listing }: BookingCardProps) {
  const [guests, setGuests] = useState(1);

  const total = listing.price * 1; // 1 night for simplicity

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-6">
      <div className="flex items-baseline gap-1 mb-4">
        <span className="text-2xl font-bold">${listing.price}</span>
        <span className="text-gray-500">/ noche</span>
      </div>

      {/* Rating */}
      <div className="flex items-center gap-1 mb-4 text-sm">
        <Icon name="star" size={16} className="text-amber-500" />
        <span className="font-semibold">{listing.rating}</span>
        <span className="text-gray-500"> · {listing.rating >= 4.5 ? "Excelente" : "Bueno"}</span>
      </div>

      {/* Guests selector */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Huéspedes
        </label>
        <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
          <button
            onClick={() => setGuests(Math.max(1, guests - 1))}
            disabled={guests <= 1}
            className="px-4 py-2 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center"
          >
            <Icon name="minus" size={16} />
          </button>
          <span className="flex-1 text-center font-medium">{guests}</span>
          <button
            onClick={() => setGuests(Math.min(listing.maxGuests, guests + 1))}
            disabled={guests >= listing.maxGuests}
            className="px-4 py-2 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center"
          >
            <Icon name="plus" size={16} />
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-1">
          Máximo {listing.maxGuests} huéspedes
        </p>
      </div>

      {/* Total */}
      <div className="flex justify-between items-center py-3 border-t border-gray-200 mb-4">
        <span className="font-semibold">Total</span>
        <span className="font-bold text-lg">${total}</span>
      </div>

      {/* Reserve button */}
      <button className="w-full py-3 bg-[#FF385C] text-white font-semibold rounded-lg hover:bg-[#E31C5F] transition-colors">
        Reservar
      </button>
    </div>
  );
}