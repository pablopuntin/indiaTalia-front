// "use client";

// import { Button } from "@/components/ui/button";

// export function CategoryTable({ categories, loading, onEdit, onUpdated }) {
//   if (loading) return <p>Cargando...</p>;

//   const deleteCategory = async (id: number) => {
//     if (!confirm("¿Eliminar categoría?")) return;
//     await fetch(`http://localhost:4000/categories/${id}`, {
//       method: "DELETE",
//     });
//     onUpdated();
//   };

//   return (
//     <table className="min-w-full bg-white rounded-lg shadow">
//       <thead className="bg-gray-100">
//         <tr>
//           <th className="p-3 text-left">ID</th>
//           <th className="p-3 text-left">Nombre</th>
//           <th className="p-3 text-left">Acciones</th>
//         </tr>
//       </thead>

//       <tbody>
//         {categories.map((cat: any) => (
//           <tr key={cat.id} className="border-t">
//             <td className="p-3">{cat.id}</td>
//             <td className="p-3">{cat.name}</td>
//             <td className="p-3 flex gap-3">
//               <Button variant="outline" onClick={() => onEdit(cat)}>
//                 Editar
//               </Button>
//               <Button variant="destructive" onClick={() => deleteCategory(cat.id)}>
//                 Eliminar
//               </Button>
//             </td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   );
// }

"use client";

import { Button } from "@/components/ui/button";

export function CategoryTable({ categories, loading, onEdit, onUpdated }) {
  if (loading) return <p className="text-muted-foreground">Cargando...</p>;

  const deleteCategory = async (id) => {
    if (!confirm("¿Eliminar categoría?")) return;

    await fetch(`http://localhost:4000/categories/${id}`, {
      method: "DELETE",
    });

    onUpdated();
  };

  return (
    <table className="min-w-full bg-card text-foreground rounded-lg border border-border">
      <thead className="bg-secondary">
        <tr>
          <th className="p-3 text-left">ID</th>
          <th className="p-3 text-left">Nombre</th>
          <th className="p-3 text-left">Acciones</th>
        </tr>
      </thead>

      <tbody>
        {categories.map((cat) => (
          <tr
            key={cat.id}
            className="border-t border-border hover:bg-muted/30 transition"
          >
            <td className="p-3">{cat.id}</td>
            <td className="p-3">{cat.name}</td>
            <td className="p-3 flex gap-3">
              <Button variant="outline" onClick={() => onEdit(cat)}>
                Editar
              </Button>
              <Button
                variant="destructive"
                onClick={() => deleteCategory(cat.id)}
              >
                Eliminar
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
