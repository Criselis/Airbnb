import Icon from "@/components/icons/Icon";

export default function MapArea() {
  return (
    <div className="w-full h-64 md:h-full bg-gray-100 rounded-xl flex items-center justify-center border border-gray-200">
      <div className="text-center px-4">
        <Icon name="map-pin" size={40} className="block mb-2 mx-auto text-gray-400" />
        <p className="text-sm text-gray-500">
          Mapa interactivo próximamente
        </p>
        <p className="text-xs text-gray-400 mt-1">
          Las propiedades se mostrarán en el mapa
        </p>
      </div>
    </div>
  );
}