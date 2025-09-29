import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";

// Datos estáticos de ejemplo
const FACTURAS = [
  {
    id: 1,
    descripcion: "Alquiler Septiembre 2025",
    monto: 350.00,
    estado: "pendiente",
    fecha: "2025-09-01",
  },
  {
    id: 2,
    descripcion: "Servicios Agua Agosto 2025",
    monto: 25.00,
    estado: "pendiente",
    fecha: "2025-08-31",
  },
  {
    id: 3,
    descripcion: "Mantenimiento Julio 2025",
    monto: 50.00,
    estado: "pagada",
    fecha: "2025-07-15",
  },
];

export function FacturasPago() {
  const [seleccionadas, setSeleccionadas] = useState<number[]>([]);
  const [pagando, setPagando] = useState(false);
  const [pagadas, setPagadas] = useState<number[]>([]);
  const [mensaje, setMensaje] = useState<string>("");

  const pendientes = FACTURAS.filter(f => f.estado === "pendiente");

  const handleSeleccion = (id: number) => {
    setSeleccionadas(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handlePagar = () => {
    setPagando(true);
    setTimeout(() => {
      setPagadas(prev => [...prev, ...seleccionadas]);
      setMensaje(
        `Pago realizado correctamente. Se enviará comprobante por email. (${seleccionadas.length} factura${seleccionadas.length > 1 ? "s" : ""})`
      );
      setSeleccionadas([]);
      setPagando(false);
    }, 2000);
  };

  return (
    <div className="max-w-xl mx-auto bg-white rounded-xl shadow p-6 mt-8 font-sans">
      <h2 className="text-2xl font-bold text-[#0F6CBC] mb-4">Facturas Pendientes</h2>
      {pendientes.length === 0 ? (
        <p className="text-green-600 font-semibold">No tienes facturas pendientes.</p>
      ) : (
        <form className="space-y-4">
          {pendientes.map(f => (
            <div key={f.id} className="flex items-center justify-between border-b pb-2">
              <div className="flex items-center gap-3">
                <Checkbox
                  checked={seleccionadas.includes(f.id)}
                  onCheckedChange={() => handleSeleccion(f.id)}
                  disabled={pagando}
                />
                <div>
                  <div className="font-semibold text-gray-800">{f.descripcion}</div>
                  <div className="text-sm text-gray-500">Fecha: {f.fecha}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg text-gray-700">${f.monto.toFixed(2)}</span>
                <Badge className="bg-yellow-100 text-yellow-700 border-yellow-400">Pendiente</Badge>
              </div>
            </div>
          ))}
          <Button
            type="button"
            className="w-full mt-4 bg-[#0F6CBC] text-white font-bold py-2 rounded-full shadow"
            disabled={seleccionadas.length === 0 || pagando}
            onClick={handlePagar}
          >
            {pagando ? "Procesando pago..." : `Pagar ${seleccionadas.length} factura${seleccionadas.length > 1 ? "s" : ""}`}
          </Button>
        </form>
      )}
      {mensaje && (
        <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded text-green-700 text-center font-semibold">
          {mensaje}
        </div>
      )}
      <h3 className="mt-8 text-lg font-bold text-gray-700">Historial de Facturas</h3>
      <ul className="mt-2 space-y-2">
        {FACTURAS.map(f => (
          <li key={f.id} className="flex items-center justify-between border-b pb-2">
            <div>
              <span className="font-semibold text-gray-800">{f.descripcion}</span>
              <span className="ml-2 text-sm text-gray-500">{f.fecha}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg text-gray-700">${f.monto.toFixed(2)}</span>
              <Badge className={
                f.estado === "pendiente"
                  ? "bg-yellow-100 text-yellow-700 border-yellow-400"
                  : "bg-green-100 text-green-700 border-green-400"
              }>
                {pagadas.includes(f.id) || f.estado === "pagada" ? "Pagada" : "Pendiente"}
              </Badge>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
