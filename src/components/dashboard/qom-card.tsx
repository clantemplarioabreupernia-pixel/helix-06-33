import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Swords, ShieldCheck, HardDrive, ShieldAlert, Unlink, Zap, Power } from "lucide-react";

const FINAL_METRICS = [
  { name: "Nivel de Soberanía", icon: ShieldCheck, value: "Autarquía Pura" },
  { name: "Huella Sistémica", icon: HardDrive, value: "2 GB" },
  { name: "Superficie de Ataque", icon: ShieldAlert, value: "0 Vectores" },
  { name: "Dependencias Externas", icon: Unlink, value: "0" },
  { name: "Rendimiento QACO", icon: Zap, value: ">10k ops/s" },
  { name: "Estado Final", icon: Power, value: "OPERACIONAL" },
];

export default function AutarquiaSistemaCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Swords className="text-accent"/>
            Autarquía del Sistema
        </CardTitle>
        <CardDescription>Estado final del sistema operativo soberano.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
            {FINAL_METRICS.map((metric) => (
            <div key={metric.name} className="flex items-center gap-2">
                <metric.icon className="size-4 text-muted-foreground" />
                <div>
                    <p className="font-semibold">{metric.value}</p>
                    <p className="text-xs text-muted-foreground">{metric.name}</p>
                </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
