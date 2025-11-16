//responsive
import { Menu } from "lucide-react";


export default function Topbar({ onSidebarToggle }: { onSidebarToggle: () => void }) {
  return (
    <header className="flex items-center justify-between p-4 border-b border-border bg-background">
      <button
        className="md:hidden p-2 rounded hover:bg-gray-200"
        onClick={onSidebarToggle}
        aria-label="Toggle sidebar"
      >
        {/* Icono hamburguesa */}
        <Menu />
      </button>

      <h1 className="text-lg font-semibold">Dashboard</h1>
    </header>
  );
}
