'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Shield, Fingerprint, ShieldAlert, Ghost, PowerOff, ArchiveX, ShieldCheck } from "lucide-react";
import * as React from "react";

const FINAL_METRICS = [
  { name: "Detección", value: "Incoherencia de Paridad (PUF)", icon: ShieldAlert },
  { name: "Identidad", value: "Firma de Resonancia de Silicio", icon: Fingerprint },
  { name: "Respuesta", value: "Desvío a Memoria Fantasma", icon: Ghost },
  { name: "Contramedida", value: "Activación Quantum Vanish", icon: PowerOff },
  { name: "Resultado", value: "Entropía Pura (Irrecuperable)", icon: ArchiveX },
  { name: "Rastro Forense", value: "Cero Evidencia Física", icon: ShieldCheck },
];

export default function AntiClonacionCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Shield className="text-accent"/>
            Anti-Clonación y Anti-Forense
        </CardTitle>
        <CardDescription>Garantiza que la información sea un "fantasma". Al detectar manipulación, activa el Quantum Vanish, un colapso de la estructura molecular digital que devuelve los datos a un estado de Entropía Pura, haciendo la recuperación físicamente imposible.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {FINAL_METRICS.map((metric) => (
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
