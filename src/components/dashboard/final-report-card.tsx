
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FileText, ShieldCheck, Zap, BrainCircuit, Power, GitBranch } from "lucide-react";

const REPORT_ITEMS = [
  {
    icon: ShieldCheck,
    title: "Autarquía Pura y Soberanía",
    description: "Independencia total de software de terceros. El Sello [7FEE26DBFF29] ancla la confianza al ADN del silicio, garantizando que el hardware es la identidad.",
  },
  {
    icon: BrainCircuit,
    title: "Seguridad Cuántica y Física",
    description: "Blindaje PQC (FIPS 203), IA Ciega (BQC), Invisibilidad Espectral por absorción de O₂, y el protocolo Anti-Forense Quantum Vanish.",
  },
  {
    icon: Zap,
    title: "Rendimiento Táctico QACO",
    description: "Respuesta a amenazas en 0.38ms mediante el motor de Inferencia de Enjambre Cuántico, que colapsa la probabilidad en la acción óptima.",
  },
  {
    icon: GitBranch,
    title: "Innovación: Materia Informática",
    description: "La seguridad es una propiedad física intrínseca, no una capa de software. El dato es un estado energético, invisible sin la resonancia del Sello.",
  },
  {
    icon: Power,
    title: "Estado Final del Sistema",
    description: "OPERACIONAL. Huella de 2GB. Cero superficie de ataque. Listo para despliegue en entornos de máxima seguridad nacional.",
  },
];

export default function FinalReportCard() {
  return (
    <Card className="lg:col-span-3">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <FileText className="text-accent"/>
            Informe Técnico Final: Aether OS (Q-Omega)
        </CardTitle>
        <CardDescription>Este informe consolida las capacidades, innovaciones y el estado final del sistema, validando su Autarquía Cuántica.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {REPORT_ITEMS.map((item) => (
            <div key={item.title} className="flex items-start gap-4">
              <item.icon className="size-6 text-muted-foreground flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold leading-tight">{item.title}</p>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
