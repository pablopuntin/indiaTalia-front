// //refactor
// "use client";

// import { useState } from "react";
// import { SidebarItem } from "./SidebarItem";
// import {
//   Menu,
//   Folder,
//   Home,
//   Box,
//   ShoppingCart,
//   CreditCard,
//   Wallet,
//   Receipt,
//   BarChart,
// } from "lucide-react";

// export default function Sidebar() {
//   const [open, setOpen] = useState(true);

//   return (
//     <div
//       className={`h-screen bg-sidebar border-r border-border shadow-sm transition-all duration-300 ${
//         open ? "w-64" : "w-20"
//       } flex flex-col`}
//     >
//       {/* Top section */}
//       <div className="p-4 flex items-center justify-between">
//         {open && <h2 className="text-lg font-semibold text-text">Panel</h2>}
//         <button onClick={() => setOpen(!open)}>
//           <Menu className="text-icon" />
//         </button>
//       </div>

//       {/* Items */}
//       <nav className="flex flex-col p-2 gap-2">
//         <SidebarItem
//           href="/dashboard/categories"
//           icon={Folder}
//           label="Categorías"
//           open={open}
//         />
//         <SidebarItem href="/dashboard" icon={Home} label="Inicio" open={open} />
//         <SidebarItem
//           href="/dashboard/products"
//           icon={Box}
//           label="Productos"
//           open={open}
//         />
//         <SidebarItem
//           href="/dashboard/orders"
//           icon={ShoppingCart}
//           label="Ventas"
//           open={open}
//         />
//         <SidebarItem
//           href="/dashboard/payments"
//           icon={CreditCard}
//           label="Pagos"
//           open={open}
//         />
//         <SidebarItem href="/dashboard/cash" icon={Wallet} label="Caja" open={open} />
//         <SidebarItem
//           href="/dashboard/expenses"
//           icon={Receipt}
//           label="Gastos"
//           open={open}
//         />
//         <SidebarItem
//           href="/dashboard/reports"
//           icon={BarChart}
//           label="Reportes"
//           open={open}
//         />
//       </nav>
//     </div>
//   );
// }

//responsive
"use client";

import { SidebarItem } from "./SidebarItem";
import {
  Menu,
  Folder,
  Home,
  Box,
  ShoppingCart,
  CreditCard,
  Wallet,
  Receipt,
  BarChart,
} from "lucide-react";

export default function Sidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <>
      {/* Sidebar panel */}
      <div
        className={`
          fixed inset-y-0 left-0 z-30 bg-sidebar border-r border-border shadow-sm flex flex-col transition-transform duration-300
          w-64
          md:static md:translate-x-0
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Top section */}
        <div className="p-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-text">Panel</h2>
          {/* Close button only on mobile */}
          <button className="md:hidden" onClick={onClose} aria-label="Cerrar sidebar">
            <Menu className="text-icon" />
          </button>
        </div>

        {/* Items */}
        <nav className="flex flex-col p-2 gap-2">
          <SidebarItem href="/dashboard/categories" icon={Folder} label="Categorías" open={true} />
          <SidebarItem href="/dashboard" icon={Home} label="Inicio" open={true} />
          <SidebarItem href="/dashboard/products" icon={Box} label="Productos" open={true} />
          <SidebarItem href="/dashboard/orders" icon={ShoppingCart} label="Ventas" open={true} />
          <SidebarItem href="/dashboard/payments" icon={CreditCard} label="Pagos" open={true} />
          <SidebarItem href="/dashboard/cash" icon={Wallet} label="Caja" open={true} />
          <SidebarItem href="/dashboard/expenses" icon={Receipt} label="Gastos" open={true} />
          <SidebarItem href="/dashboard/reports" icon={BarChart} label="Reportes" open={true} />
        </nav>
      </div>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
    </>
  );
}
