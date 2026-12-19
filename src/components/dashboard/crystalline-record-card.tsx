"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Cpu, Lock, ShieldOff, Waves, Server, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const VERIFICATION_STEPS = [
    { name: "Principio", value: "Computación Cuántica Ciega (BQC)", icon: Cpu },
    { name: "Mecanismo", value: "Procesamiento Sobre Cifrado", icon: Lock },
    { name: "Estado en CPU", value: "Cero Texto Claro", icon: ShieldOff },
    { name: "Dato en Tránsito", value: "Ruido Matemático Abstracto", icon: Waves },
    { name: "Examen del Motor", value: "Procesador Lógico Vacío", icon: Server },
    { name: "Resultado", value: "Soberanía de la Inteligencia", icon: ShieldCheck },
];

export default function SigiloInmutableCard({ className }: { className?: string }) {

  return (
    <Card className={cn(className)}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Cpu className="text-accent" />
              Anti-Espionaje: IA Soberana
            </CardTitle>
            <CardDescription>Protege la inteligencia mediante la "IA que no ve". El motor procesa órdenes mediante Computación Ciega (BQC), realizando cálculos sobre datos cifrados sin que el "texto claro" exista nunca en la CPU.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {VERIFICATION_STEPS.map((step) => (
            <div key={step.name} className="flex items-start gap-3">
              <step.icon className="size-5 text-muted-foreground flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold leading-tight">{step.value}</p>
                <p className="text-xs text-muted-foreground">{step.name}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
