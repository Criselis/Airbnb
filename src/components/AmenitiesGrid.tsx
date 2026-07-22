import { Amenity } from "@/types";
import Icon from "@/components/icons/Icon";

interface AmenitiesGridProps {
  amenities: Amenity[];
}

export default function AmenitiesGrid({ amenities }: AmenitiesGridProps) {
  return (
    <div className="py-4 border-b border-gray-200">
      <h2 className="font-semibold text-lg text-gray-900 mb-3">
        Servicios
      </h2>
      <div className="grid grid-cols-2 gap-3">
        {amenities.map((amenity, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <Icon name={amenity.icon} size={20} className="text-gray-600 shrink-0" />
            <span className="text-sm text-gray-700">{amenity.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}