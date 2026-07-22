import { Host } from "@/types";

interface HostInfoProps {
  host: Host;
}

export default function HostInfo({ host }: HostInfoProps) {
  return (
    <div className="flex items-center gap-3 py-4 border-b border-gray-200">
      <img
        src={host.avatar}
        alt={host.name}
        className="w-12 h-12 rounded-full object-cover"
      />
      <div>
        <p className="font-semibold text-gray-900">Anfitrión: {host.name}</p>
        <p className="text-sm text-gray-500">{host.experience}</p>
      </div>
    </div>
  );
}