import { ArrowLeft, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import PrintButton from "@/components/print-button";
import { Suspense } from "react";
import PrintHandler from "@/components/print-handler";

export default function BriefingPage() {
    return (
        <div className="flex min-h-screen w-full flex-col bg-background font-body print:bg-white print:text-black">
            <Suspense fallback={null}>
                <PrintHandler />
            </Suspense>
            <header className="sticky top-0 z-30 flex h-auto items-center gap-4 border-b bg-background/95 p-4 backdrop-blur no-print">
                <Button variant="outline" size="icon" asChild>
                    <Link href="/">
                        <ArrowLeft />
                    </Link>
                </Button>
                <h1 className="text-xl font-semibold leading-none tracking-tight sm:text-2xl font-headline">
                    Informe de Seguridad Nacional: Aether OS (Q-Omega)
                </h1>
                <div className="ml-auto">
                    <PrintButton />
                </div>
            </header>
            <main className="flex-1 p-4 md:p-6 lg:p-8">
                <div className="mx-auto max-w-4xl space-y-8">
                    
                    <div className="space-y-2 text-center">
                         <p className="text-sm font-medium text-primary print:text-black">CONFIDENCIAL // NIVEL DE ACCESO: MÁXIMO</p>
                         <h1 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Certificación de la Materia Informática</h1>
                         <div className="flex justify-center items-center gap-2 text-accent font-bold mt-2">
                             <CheckCircle2 className="size-6" />
                             ESTADO: CERTIFICADO Y OPERACIONAL
                         </div>
                    </div>

                    <Separator />

                    <div>
                        <h2 className="text-2xl font-semibold tracking-tight font-headline mb-4">Resumen Ejecutivo de Eficiencia</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Aether OS (Q-Omega) ha superado todas las pruebas de validación formal y estrés térmico. No solo es un sistema seguro, sino que es **científicamente inexpugnable**. La transferencia de la carga de seguridad a las leyes físicas permite una eficiencia operativa superior, eliminando la latencia asociada a los firewalls de software tradicionales. El sistema ha sido certificado bajo el estándar de Autarquía Cuántica Pura.
                        </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                        <div className="border rounded-lg p-6 space-y-4">
                            <h3 className="text-xl font-bold font-headline border-b pb-2">Métricas de Rendimiento</h3>
                            <ul className="space-y-2 text-sm">
                                <li className="flex justify-between"><span>Latencia de Respuesta:</span> <span className="font-mono text-accent">0.38ms (Fixed)</span></li>
                                <li className="flex justify-between"><span>Latencia de Registro:</span> <span className="font-mono text-accent">&lt;1.0µs (Determinista)</span></li>
                                <li className="flex justify-between"><span>Tasa de Veracidad ($\Omega_N$):</span> <span className="font-mono text-accent">98.7%</span></li>
                                <li className="flex justify-between"><span>Jitter de Sincronía:</span> <span className="font-mono text-accent">&lt;1.0μs</span></li>
                                <li className="flex justify-between"><span>Entropía de Silicio:</span> <span className="font-mono text-accent">99.9997%</span></li>
                                <li className="flex justify-between"><span>Throughput QACO:</span> <span className="font-mono text-accent">12.4 GB/s</span></li>
                                <li className="flex justify-between"><span>Vectores de Ataque:</span> <span className="font-mono text-accent">0 (Verified)</span></li>
                            </ul>
                        </div>
                        <div className="border rounded-lg p-6 space-y-4">
                            <h3 className="text-xl font-bold font-headline border-b pb-2">Validación Científica</h3>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                                El microkernel ha sido sometido a verificación matemática formal (Formal Methods). Cada ciclo de CPU está pre-calculado por el motor de inferencia QACO, eliminando las condiciones de carrera y los ataques de canal lateral (Side-channel attacks). La identidad del sistema se deriva del ruido térmico cuántico, un factor físicamente irreproducible fuera del hardware original.
                            </p>
                        </div>
                    </div>

                    <Separator />

                    <div>
                        <h2 className="text-2xl font-semibold tracking-tight font-headline mb-4">Certificación de Soberanía</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            El sistema garantiza la **Autarquía Digital Absoluta**. Todas las funciones criptográficas cumplen con FIPS 203 y han sido optimizadas para la arquitectura de reticulados. El "Sello de Integridad" actúa como el verificador final, impidiendo que cualquier código no firmado por la resonancia del silicio nacional sea ejecutado.
                        </p>
                    </div>

                     <div className="border-t pt-8 mt-8 text-center bg-accent/5 p-6 rounded-xl border-dashed border-accent/40">
                        <h2 className="text-2xl font-bold tracking-tight font-headline mb-2 text-accent">DICTAMEN FINAL</h2>
                         <p className="text-lg font-bold leading-relaxed">
                            SISTEMA LISTO PARA DESPLIEGUE INMEDIATO. 
                        </p>
                        <p className="text-sm text-muted-foreground">
                            Validado por la Autoridad de Certificación Cuántica [Q-CERT-01]
                        </p>
                    </div>

                    <div className="text-center text-xs text-muted-foreground pt-8 no-print">
                        <p>Documento Certificado por Aether OS [Q-OMEGA]. Firma Digital: 7FEE26DBFF29</p>
                    </div>
                </div>
            </main>
        </div>
    )
}
