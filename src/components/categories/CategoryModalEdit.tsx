"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { categoriesService } from "@/services/categoriesService";
import { useState } from "react";

export default function CategoryModalEdit({
  id,
  onClose,
}: {
  id: string;
  onClose: () => void;
}) {
  const queryClient = useQueryClient();

  const { data } = useQuery({
    queryKey: ["category", id],
    queryFn: () => categoriesService.getOne(id),
  });

  const [name, setName] = useState(data?.name || "");

  const mutation = useMutation({
    mutationFn: ({ id, payload }: any) => categoriesService.update(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      onClose();
    },
  });

  const handleSubmit = () => {
    mutation.mutate({ id, payload: { name } });
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
      <div className="bg-sidebar rounded-lg p-6 border border-border w-96">
        <h2 className="text-xl mb-4">Editar Categoría</h2>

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
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
}
