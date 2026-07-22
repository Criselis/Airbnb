"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icon from "@/components/icons/Icon";
import { categories } from "@/data/listings";

interface NavbarProps {
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
  showSearch?: boolean;
}

export default function Navbar({
  searchQuery = "",
  onSearchChange,
  showSearch = true,
}: NavbarProps) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowCategoryDropdown(false);
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredCategories = categories.filter((cat) =>
    cat.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCategorySelect = (categoryId: string) => {
    router.push(`/catalog?category=${categoryId}`);
    setShowCategoryDropdown(false);
    setSearchFocused(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between gap-4">
        {/* Logo - Airbnb style */}
        <Link href="/" className="flex items-center gap-1 shrink-0 hover:opacity-80 transition-opacity">
          <Icon name="casa-arbol" size={32} className="text-[#FF385C]" />
          <span className="font-bold text-xl text-[#FF385C] hidden sm:block tracking-tight">
            airbnb
          </span>
        </Link>

        {/* Search Pill - Airbnb style */}
        {showSearch && (
          <div ref={searchRef} className="hidden md:block relative">
            <button
              onClick={() => setSearchFocused(!searchFocused)}
              className="flex items-center gap-2 border border-gray-200 rounded-full px-4 py-2 shadow-sm hover:shadow-md transition-shadow bg-white"
            >
              <span className="text-sm font-medium text-gray-900 px-2 border-r border-gray-200">
                {searchQuery || "Cualquier lugar"}
              </span>
              <span className="text-sm font-medium text-gray-700 px-2 border-r border-gray-200">
                Cualquier semana
              </span>
              <span className="text-sm text-gray-500 px-2 flex items-center gap-2">
                {searchQuery ? (
                  <span className="max-w-24 truncate">{searchQuery}</span>
                ) : (
                  "Huéspedes"
                )}
                <span className="w-8 h-8 bg-[#FF385C] rounded-full flex items-center justify-center">
                  <Icon name="search" size={14} className="text-white" />
                </span>
              </span>
            </button>

            {/* Search Dropdown */}
            {searchFocused && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-96 bg-white rounded-2xl shadow-xl border border-gray-100 z-30 p-4">
                <div className="relative">
                  <Icon
                    name="search"
                    size={16}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    placeholder="Busca destinos o categorías..."
                    value={searchQuery}
                    onChange={(e) => {
                      onSearchChange?.(e.target.value);
                      setShowCategoryDropdown(e.target.value.length > 0);
                    }}
                    autoFocus
                    className="w-full py-3 pl-10 pr-4 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF385C] focus:border-transparent bg-gray-50"
                  />
                </div>

                {/* Quick categories */}
                {!showCategoryDropdown && (
                  <div className="mt-4">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                      Explora por categoría
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {categories.slice(0, 6).map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => handleCategorySelect(cat.id)}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors text-sm"
                        >
                          <Icon name={cat.icon} size={18} className="text-gray-600" />
                          <span className="font-medium">{cat.label}</span>
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => {
                        setSearchFocused(false);
                        router.push("/catalog");
                      }}
                      className="w-full mt-2 text-center text-sm text-[#FF385C] font-medium hover:underline py-2"
                    >
                      Ver todas las categorías →
                    </button>
                  </div>
                )}

                {/* Category search results */}
                {showCategoryDropdown && filteredCategories.length > 0 && (
                  <div className="mt-3 max-h-56 overflow-y-auto">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                      Categorías
                    </p>
                    {filteredCategories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => handleCategorySelect(cat.id)}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors text-sm"
                      >
                        <Icon name={cat.icon} size={18} className="text-gray-600" />
                        <span>{cat.label}</span>
                      </button>
                    ))}
                  </div>
                )}

                {showCategoryDropdown && filteredCategories.length === 0 && (
                  <div className="mt-3 text-center py-4">
                    <p className="text-sm text-gray-500">
                      No se encontraron categorías para &quot;{searchQuery}&quot;
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Mobile search */}
        {showSearch && (
          <div className="md:hidden flex-1 max-w-xs">
            <div className="relative">
              <input
                type="text"
                placeholder="Buscar..."
                value={searchQuery}
                onChange={(e) => onSearchChange?.(e.target.value)}
                className="w-full py-2 px-4 pr-10 rounded-full border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF385C] focus:border-transparent"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                <Icon name="search" size={16} />
              </span>
            </div>
          </div>
        )}

        {/* Right section - Airbnb style */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/catalog"
            className="hidden lg:flex items-center text-sm font-medium text-gray-700 hover:text-gray-900 px-4 py-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            Pon tu espacio en Airbnb
          </Link>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-2 border border-gray-200 rounded-full px-3 py-2 hover:shadow-md transition-shadow bg-white"
          >
            <Icon name="menu" size={16} className="text-gray-600" />
            <span className="w-7 h-7 bg-gray-500 rounded-full flex items-center justify-center text-white overflow-hidden">
              <Icon name="user" size={14} />
            </span>
          </button>

          {/* Dropdown menu */}
          {menuOpen && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setMenuOpen(false)}
              />
              <div className="absolute right-4 top-20 mt-1 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 z-20 py-2">
                <Link
                  href="/"
                  className="block px-5 py-3 text-sm font-medium hover:bg-gray-50"
                  onClick={() => setMenuOpen(false)}
                >
                  Inicio
                </Link>
                <Link
                  href="/catalog"
                  className="block px-5 py-3 text-sm font-medium hover:bg-gray-50"
                  onClick={() => setMenuOpen(false)}
                >
                  Catálogo
                </Link>
                <hr className="my-2 border-gray-100" />
                <button
                  className="block w-full text-left px-5 py-3 text-sm font-medium hover:bg-gray-50"
                  onClick={() => setMenuOpen(false)}
                >
                  Ayuda
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}