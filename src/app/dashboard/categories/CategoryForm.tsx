// "use client";

// import { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";

// export default function CategoryForm({ category, onClose, onSaved }) {
//   const [name, setName] = useState(category?.name || "");
//   const [saving, setSaving] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSaving(true);

//     const method = category ? "PUT" : "POST";
//     const url = category
//       ? `http://localhost:4000/categories/${category.id}`
//       : "http://localhost:4000/categories";

//     await fetch(url, {
//       method,
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ name }),
//     });

//     setSaving(false);
//     onSaved();
//     onClose();
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-4">
//       <Input
//         placeholder="Nombre de la categoría"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//         required
//       />

//       <Button type="submit" disabled={saving}>
//         {saving ? "Guardando..." : "Guardar"}
//       </Button>
//     </form>
//   );
// }

//con descripcion e imagen
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function CategoryForm({ category, onClose, onSaved }) {
  const [name, setName] = useState(category?.name || "");
  const [description, setDescription] = useState(category?.description || "");
  const [imgURL, setImgURL] = useState(category?.imgURL || "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const method = category ? "PUT" : "POST";
    const url = category
      ? `http://localhost:4000/categories/${category.id}`
      : "http://localhost:4000/categories";

    // Construir el body, solo con campos válidos
    const body = {
      name,
      ...(description.trim() !== "" && { description: description.trim() }),
      ...(imgURL.trim() !== "" && { imgURL: imgURL.trim() }),
    };

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        // Leer el error devuelto por backend (si hay)
        const errorData = await res.json();
        setError(errorData.message || "Error guardando la categoría");
        setSaving(false);
        return;
      }

      onSaved();
      onClose();
    } catch (err) {
      setError("Error de conexión. Intenta de nuevo.");
      console.error("Error guardando categoría:", err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        placeholder="Nombre de la categoría"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <Textarea
        placeholder="Descripción (opcional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={3}
      />

      <Input
        placeholder="URL de la imagen (opcional)"
        value={imgURL}
        onChange={(e) => setImgURL(e.target.value)}
      />

      {error && (
        <p role="alert" className="text-red-600 text-sm">
          {error}
        </p>
      )}

      <Button type="submit" disabled={saving}>
        {saving ? "Guardando..." : "Guardar"}
      </Button>
    </form>
  );
}
