'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { DatabaseZap, Cpu, Thermometer, Timer, ShieldCheck, Layers } from "lucide-react";
import { cn } from "@/lib/utils";

const REGISTRY_STEPS = [
    { name: "Pulso de Registro", value: "1µs (Ultra-Latencia)", icon: Timer },
    { name: "Aislamiento de Kernel", value: "runtime.LockOSThread()", icon: Cpu },
    { name: "Gobernador Térmico", value: "runtime.Gosched() / 1ms", icon: Thermometer },
    { name: "Frecuencia de Sello", value: "1 Sello / 1M Ciclos", icon: ShieldCheck },
    { name: "Tecnología", value: "Sello de Hermes (SHA-256)", icon: Layers },
    { name: "Resultado", value: "Registro Criptográfico Inmutable", icon: DatabaseZap },
];

export default function RegistroInmutableCard({ className }: { className?: string }) {

  return (
    <Card className={cn(className)}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <DatabaseZap className="text-accent" />
              El Registro Inmutable (Nivel 3)
            </CardTitle>
            <CardDescription>Asegura la integridad de los datos mediante un pulso de 1µs y sellado criptográfico periódico (Sello de Hermes), creando un registro a prueba de manipulaciones.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {REGISTRY_STEPS.map((step) => (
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
