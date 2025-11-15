"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { categoriesService } from "@/services/categoriesService";
import { useState } from "react";

export default function CategoryModalCreate({ onClose }: { onClose: () => void }) {
  const queryClient = useQueryClient();
  const [name, setName] = useState("");

  const mutation = useMutation({
    mutationFn: categoriesService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      onClose();
    },
  });

  const handleSubmit = () => mutation.mutate({ name });

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
      <div className="bg-sidebar rounded-lg p-6 border border-border w-96">
        <h2 className="text-xl mb-4">Nueva Categoría</h2>

        <input
          className="w-full p-2 mb-4 bg-background border border-border rounded"
          placeholder="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-3 py-1 bg-gray-700 rounded">
            Cancelar
          </button>

          <button
            onClick={handleSubmit}
            className="px-3 py-1 bg-primary text-white rounded"
          >
            Crear
          </button>
        </div>
      </div>
    </div>
  );
}
