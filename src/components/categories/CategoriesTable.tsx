"use client";

import { useQuery } from "@tanstack/react-query";
import { categoriesService } from "@/services/categoriesService";
import { useState } from "react";

import CategoryModalCreate from "./CategoryModalCreate";
import CategoryModalEdit from "./CategoryModalEdit";

export default function CategoriesTable() {
  const { data, isLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: categoriesService.getAll,
  });

  const [openCreate, setOpenCreate] = useState(false);
  const [openEdit, setOpenEdit] = useState<{ open: boolean; id: string | null }>({
    open: false,
    id: null,
  });

  if (isLoading) return <p>Cargando categorías...</p>;

  return (
    <div>
      {/* botón crear */}
      <button
        className="mb-4 px-4 py-2 bg-primary text-white rounded hover:bg-hover"
        onClick={() => setOpenCreate(true)}
      >
        Nueva Categoría
      </button>

      <div className="overflow-x-auto bg-sidebar border border-border rounded-lg">
        <table className="min-w-full text-sm">
          <thead className="border-b border-border">
            <tr>
              <th className="p-3 text-left">Nombre</th>
              <th className="p-3 text-left">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {data?.map((cat: any) => (
              <tr key={cat.id} className="border-b border-border hover:bg-hover">
                <td className="p-3">{cat.name}</td>

                <td className="p-3 flex gap-2">
                  {/* Ver productos */}
                  <a
                    href={`/dashboard/categories/${cat.id}/products`}
                    className="px-3 py-1 bg-primary text-white rounded hover:bg-hover"
                  >
                    Productos
                  </a>

                  {/* Editar */}
                  <button
                    className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-hover"
                    onClick={() => setOpenEdit({ open: true, id: cat.id })}
                  >
                    Editar
                  </button>

                  {/* Eliminar como placeholder */}
                  <button className="px-3 py-1 bg-red-600 text-white rounded opacity-60 cursor-not-allowed">
                    Eliminar (pronto)
                  </button>

                  {/* Placeholder para otras funciones */}
                  <button className="px-3 py-1 bg-gray-700 text-white rounded opacity-50 cursor-not-allowed">
                    Imagen (pronto)
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modales */}
      {openCreate && <CategoryModalCreate onClose={() => setOpenCreate(false)} />}
      {openEdit.open && (
        <CategoryModalEdit id={openEdit.id!} onClose={() => setOpenEdit({ open: false, id: null })} />
      )}
    </div>
  );
}
