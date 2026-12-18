"use client";

import { File, Download } from "lucide-react";
export default function EquipmentDocs() {
  const documentos = [
    {
      label: "Manual de usuario Mindray",
      date: "2025-01-15",
      documentType: "PDF",
    },
    {
      label: "Guía de mantenimiento Mindray",
      date: "2025-02-03",
      documentType: "PDF",
    },
    {
      label: "Certificado de calibración Mindray",
      date: "2025-02-18",
      documentType: "PDF",
    },
    {
      label: "Manual técnico Mindray",
      date: "2025-03-10",
      documentType: "PDF",
    },
    {
      label: "Hoja de especificaciones Mindray",
      date: "2025-04-22",
      documentType: "PDF",
    },
    {
      label: "Hoja de especificaciones Mindray",
      date: "2025-04-22",
      documentType: "PDF",
    },
  ];

  return (
    <div className="shadow-retool-sm p-4 bg-card border border-border rounded-xl ">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-7 h-7 flex items-center justify-center bg-primary/10">
          <File className="w-4 h-4 text-primary" />
        </div>
        <h3 className="text-sm font-semibold text-foreground">
          Identificación de la Unidad
        </h3>
        <span className="ml-auto text-right text-muted-foreground tracking-wide uppercase font-medium text-[10px]">
          6 adjuntos
        </span>
      </div>

      <ul>
        {documentos.map((documento, index) => (
          <li key={index} className="border border-border px-2 rounded-lg">
            <div className="flex items-center gap-2 mt-4">
              <div className="bg-primary/10 flex items-center justify-center w-8 h-8 rounded-lg">
                <File className="w-4 h-4 text-primary " />
              </div>
              <p className="text-foreground font-medium text-sm  truncate ">
                {documento.label}
              </p>
            </div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex gap-4">
                <span className="flex text-muted-foreground text-xs">
                  Fecha de carga: {documento.date}
                </span>
                <span className="flex text-muted-foreground    text-xs">
                  Tipo de documento: {documento.documentType}
                </span>
              </div>
              <button className="cursor-pointer shrink-0 hover:bg-primary/10 transition-colors ease-in roudned-lg">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
