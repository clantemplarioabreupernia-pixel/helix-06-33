'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Eye, Network, Zap, ShieldCheck, Activity, Cpu } from "lucide-react";
import * as React from "react";

const OMEGA_METRICS = [
  { name: "Capa Objetivo", value: "Transport Layer", icon: Network },
  { name: "Manejador", value: "Quota Handler (Wrapped)", icon: Cpu },
  { name: "Frecuencia Buffer", value: "9000 Hz", icon: Zap },
  { name: "Estado del Motor", value: "Sincronizado", icon: Activity },
  { name: "Integridad", value: "OMEGA_PATCH_V1", icon: ShieldCheck },
  { name: "Autor", value: "Javier Alberto Abreu Molina", icon: Eye },
];

export default function OmegaVisionCard() {
  return (
    <Card className="border-accent/50 shadow-md shadow-accent/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Eye className="text-accent animate-pulse"/>
            Omega Vision: Patch Status
        </CardTitle>
        <CardDescription>
          Módulo de sincronización de red. Inyecta un buffer de alta frecuencia (9000 Hz) para evitar el colapso del motor en la capa de transporte.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {OMEGA_METRICS.map((metric) => (
            <div key={metric.name} className="flex items-start gap-3 p-2 rounded-md bg-accent/5 border border-accent/10">
              <metric.icon className="size-5 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold leading-tight text-sm">{metric.value}</p>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{metric.name}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}