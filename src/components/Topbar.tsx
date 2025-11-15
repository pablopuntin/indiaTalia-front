// export default function Topbar() {
//   return (
//     <div className="h-14 bg-topbar border-b border-border shadow-sm flex items-center justify-between px-4">

//       <input
//         type="text"
//         placeholder="Buscar..."
//         className="bg-hover px-3 py-2 rounded-lg outline-none w-64 border border-border"

//       />

//       <div className="flex items-center gap-3">
//         <span className="font-medium">Administrador</span>
//         <div className="w-10 h-10 rounded-full bg-gray-300" />
//       </div>
//     </div>
//   );
// }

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
