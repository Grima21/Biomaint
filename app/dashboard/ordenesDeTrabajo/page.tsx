"use client";

import { startTransition, useEffect, useState } from "react";
import { Plus } from "lucide-react";
import WorkOrden from "@/components/OT/OrdenesTrabajo";
import Modal from "@/components/ui/Modal";
import OtForm from "@/components/OT/OtForm";
import type { WorkOrderRow } from "@/feactures/work_orders/type";
import { getWorkOrders } from "@/feactures/work_orders/action";

export default function WorkOrdersClient() {
  const [isOpen, setIsOpen] = useState(false);
  const [orders, setOrders] = useState<WorkOrderRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    startTransition(async () => {
      try {
        const result = await getWorkOrders();

        if (!isMounted) return;

        if (!result.success) {
          setLoadError(result.message);
          return;
        }

        setOrders(result.orders);
      } catch (error) {
        console.error("Error al cargar órdenes de trabajo:", error);

        if (isMounted) {
          setLoadError("No se pudieron cargar las órdenes de trabajo.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Órdenes de Trabajo</h1>
          <p className="text-muted-foreground text-sm">
            Seguimiento de mantenimiento preventivo y correctivo
          </p>
        </div>

        <div className="sm:justify-self-end">
          <button
            onClick={() => setIsOpen(true)}
            className="bg-primary text-sm text-white rounded-lg shrink-0 px-4 py-2.5 inline-flex gap-2 whitespace-nowrap items-center justify-center sm:w-auto hover:bg-primary/85 transition-colors cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Nueva Orden
          </button>
        </div>
      </div>

      <div>
        {isLoading ? (
          <p className="mt-4">Cargando órdenes de trabajo...</p>
        ) : loadError ? (
          <p className="mt-4" role="alert">
            {loadError}
          </p>
        ) : orders.length === 0 ? (
          <p className="mt-4">No hay órdenes de trabajo para mostrar.</p>
        ) : (
          <WorkOrden workOrders={orders} />
        )}
      </div>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Nueva Orden"
      >
        <OtForm onClose={() => setIsOpen(false)} />
      </Modal>
    </section>
  );
}
