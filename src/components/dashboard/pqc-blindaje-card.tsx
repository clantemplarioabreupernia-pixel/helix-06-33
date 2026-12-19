// This is a new file: src/components/dashboard/pqc-blindaje-card.tsx
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BrainCircuit, ShieldAlert, ShieldCheck, KeyRound, Cpu, Zap } from "lucide-react";

const METRICS = [
    { name: "Estándar", value: "FIPS 203 (Kyber-1024)", icon: BrainCircuit },
    { name: "Problema Base", value: "LWE / SVP (Vector Más Corto)", icon: ShieldAlert },
    { name: "Inmunidad", value: "Algoritmo de Shor", icon: ShieldCheck },
    { name: "Mecanismo", value: "KEM (Encapsulación de Clave)", icon: KeyRound },
    { name: "Anclaje", value: "Ruido Térmico del Silicio", icon: Cpu },
    { name: "Respuesta", value: "Fractura de Reticulados", icon: Zap },
];

export default function PqcBlindajeCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
           <BrainCircuit className="text-accent"/>
           Blindaje Matemático PQC
        </CardTitle>
        <CardDescription>Criptografía de reticulados (FIPS 203) que garantiza la inmortalidad del dato frente a la computación cuántica.</CardDescription>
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
