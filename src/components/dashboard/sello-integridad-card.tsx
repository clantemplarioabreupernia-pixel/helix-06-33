// This is a new file: src/components/dashboard/sello-integridad-card.tsx
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Fingerprint, ShieldCheck, Cpu, PowerOff, ShieldAlert, GitBranch } from "lucide-react";

const METRICS = [
    { name: "Principio", value: "Firma de Resonancia de Silicio", icon: Fingerprint },
    { name: "Identidad", value: "ADN del Hardware (Ruido Térmico)", icon: Cpu },
    { name: "Verificación", value: "Por Ciclo de Reloj (0.38ms)", icon: ShieldCheck },
    { name: "Respuesta a Manipulación", value: "Activación Quantum Vanish", icon: PowerOff },
    { name: "Resultado", value: "Inviabilidad de Clonación", icon: ShieldAlert },
    { name: "Estatus", value: "Auto-Certificación ENS-ALTO", icon: GitBranch },
];

export default function SelloIntegridadCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
           <Fingerprint className="text-accent"/>
           Sello de Integridad Física
        </CardTitle>
        <CardDescription>Anclaje de confianza (Root of Trust) que vincula el código al ADN térmico del hardware, garantizando la identidad inmutable del sistema.</CardDescription>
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
