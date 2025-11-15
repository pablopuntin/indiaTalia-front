// import Sidebar from "@/components/Sidebar";
// import Topbar from "@/components/Topbar";

// export default function DashboardLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <div className="flex h-screen bg-background text-foreground">
//       {/* Sidebar */}
//       <Sidebar />

//       {/* Contenido principal */}
//       <div className="flex-1 flex flex-col">
//         <Topbar />

//         <main className="flex-1 p-6 overflow-y-auto">
//           {children}
//         </main>
//       </div>
//     </div>
//   );
// }


//responsive
"use client";
import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-background text-foreground">
      {/* Sidebar */}
      {/* En pantallas md+ está siempre visible, en pantallas pequeñas se muestra si sidebarOpen es true */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-30 w-64 bg-background border-r border-border
          transform transition-transform duration-300 ease-in-out
          md:static md:translate-x-0
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <Sidebar />
      </aside>

      {/* Overlay para cerrar sidebar en pantallas pequeñas */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Contenido principal */}
      <div className="flex-1 flex flex-col md:ml-64">
        {/* Pasamos la función para abrir el sidebar al Topbar */}
        <Topbar onSidebarToggle={() => setSidebarOpen(!sidebarOpen)} />

        <main className="flex-1 p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
