'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Ghost, Layers, Zap, ShieldOff, Fingerprint, ShieldCheck, Waves } from "lucide-react";
import * as React from "react";

const METRICS = [
  { name: "Principio", value: "Química de Estado Sólido", icon: Layers },
  { name: "Mecanismo", value: "Salto de Banda (Valencia → Conducción)", icon: Zap },
  { name: "Estado Inerte", value: "Invisibilidad Física (Banda de Valencia)", icon: ShieldOff },
  { name: "Activación", value: "Resonancia del Sello de Integridad", icon: Fingerprint },
  { name: "Acceso no autorizado", value: "Retorna Ruido Térmico", icon: Waves },
  { name: "Estatus", value: "Protección a Nivel Atómico", icon: ShieldCheck },
];

export default function OcultamientoAtomicoCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Ghost className="text-accent"/>
            Datos Fantasma y Teoría de Bandas
        </CardTitle>
        <CardDescription>La información es un estado energético. Los datos residen en la Banda de Valencia, invisibles, y solo se activan por resonancia del Sello de Integridad.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {METRICS.map((metric) => (
            <div key={metric.name} className="flex items-start gap-3">
              <metric.icon className="size-5 text-muted-foreground flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold leading-tight">{metric.value}</p>
                <p className="text-xs text-muted-foreground">{metric.name}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
