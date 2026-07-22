"use client";

import { useRouter } from "next/navigation";
import Icon from "@/components/icons/Icon";

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
    >
      <Icon name="arrow-left" size={16} />
      <span>Volver</span>
    </button>
  );
}