import { Listing } from "@/types";
import Icon from "@/components/icons/Icon";

interface ListingHeaderProps {
  listing: Listing;
}

export default function ListingHeader({ listing }: ListingHeaderProps) {
  return (
    <div className="mb-4">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
        {listing.title}
      </h1>
      <div className="flex items-center gap-2 mt-2 text-sm">
        <div className="flex items-center gap-1">
          <Icon name="star" size={16} className="text-amber-500" />
          <span className="font-semibold">{listing.rating}</span>
        </div>
        <span className="text-gray-300">·</span>
        <span className="text-gray-600 underline">{listing.location}</span>
      </div>
    </div>
  );
}