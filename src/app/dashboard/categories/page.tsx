// "use client";

// import { useEffect, useState } from "react";
// import { Button } from "@/components/ui/button";
// import { CategoryTable } from "./CategoryTable";
// import CategoryModal from "./CategoryModal";

// export default function CategoriesPage() {
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [modalOpen, setModalOpen] = useState(false);
//   const [editingCategory, setEditingCategory] = useState(null);

//   const loadCategories = async () => {
//     try {
//       const res = await fetch("http://localhost:4000/categories");
//       const data = await res.json();
//       setCategories(data);
//     } catch (error) {
//       console.error("Error cargando categorías", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadCategories();
//   }, []);

//   const openCreateModal = () => {
//     setEditingCategory(null);
//     setModalOpen(true);
//   };

//   const openEditModal = (category: any) => {
//     setEditingCategory(category);
//     setModalOpen(true);
//   };

//   return (
//     <div className="p-6">
//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-2xl font-semibold">Categorías</h1>
//         <Button onClick={openCreateModal}>Nueva Categoría</Button>
//       </div>

//       <CategoryTable 
//         categories={categories} 
//         loading={loading} 
//         onEdit={openEditModal}
//         onUpdated={loadCategories}
//       />

//       <CategoryModal
//         open={modalOpen}
//         onClose={() => setModalOpen(false)}
//         category={editingCategory}
//         onSaved={loadCategories}
//       />
//     </div>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { CategoryTable } from "./CategoryTable";
import CategoryModal from "./CategoryModal";

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  const loadCategories = async () => {
    try {
      const res = await fetch("http://localhost:4000/categories");
      const data = await res.json();
      setCategories(data);
    } catch (error) {
      console.error("Error cargando categorías", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-foreground">
          Categorías
        </h1>
        <Button onClick={() => { setEditingCategory(null); setModalOpen(true); }}>
          Nueva Categoría
        </Button>
      </div>

      <CategoryTable
        categories={categories}
        loading={loading}
        onEdit={(cat) => { setEditingCategory(cat); setModalOpen(true); }}
        onUpdated={loadCategories}
      />

      <CategoryModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        category={editingCategory}
        onSaved={loadCategories}
      />
    </div>
  );
}
