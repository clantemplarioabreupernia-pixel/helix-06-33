import { ArrowLeft, BrainCircuit, Cpu, Fingerprint, Ghost, Layers, ShieldCheck, Swords, WifiOff, Zap, Atom, Timer } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import PrintButton from "@/components/print-button";
import { Suspense } from "react";
import PrintHandler from "@/components/print-handler";

const Philosophy = [
    {
        title: "Invulnerabilidad por Diseño",
        description: "La seguridad no es un parche de software, sino una propiedad fundamental derivada de las leyes de la física y la química. La arquitectura está diseñada para ser intrínsecamente segura, no reactivamente defendida.",
        icon: ShieldCheck,
    },
    {
        title: "Autarquía Tecnológica",
        description: "Independencia total de infraestructuras externas, nubes de terceros y software convencional. La soberanía del dato es absoluta, residiendo únicamente en el hardware controlado.",
        icon: Swords,
    },
    {
        title: "La Materia como Escudo",
        description: "Se utilizan las propiedades físicas del silicio, el oxígeno atmosférico y la termodinámica como los mecanismos de defensa definitivos, convirtiendo los ciberataques tradicionales en un problema de física, no de código.",
        icon: Layers,
    },
]

const Pillars = [
    {
        title: "Pilar I: Datos Fantasma y Ocultamiento Atómico",
        icon: Ghost,
        description: "La información existe como un estado energético, no como un archivo. Reside en la 'Banda de Valencia' del silicio, invisible para el sistema, y solo se materializa en la 'Banda de Conducción' mediante una resonancia específica del Sello de Integridad. Esto anula las técnicas de volcado de memoria.",
    },
    {
        title: "Pilar II: Anti-Clonación y Sello de Integridad Física",
        icon: Fingerprint,
        description: "La identidad del sistema está anclada al 'ADN del hardware': el ruido térmico y las imperfecciones únicas del procesador, encapsuladas en el Sello [7FEE26DBFF29]. Cualquier intento de clonación o migración resulta en la autodestrucción lógica del sistema.",
    },
    {
        title: "Pilar III: Invisibilidad Espectral y Firewall Atmosférico",
        icon: WifiOff,
        description: "Las comunicaciones operan en la Banda V (60 GHz), donde la señal es absorbida por el oxígeno molecular del aire. Esto crea una 'Burbuja de Datos' de corto alcance, haciendo que la interceptación remota sea físicamente imposible. La atmósfera es el firewall.",
    },
    {
        title: "Pilar IV: Anti-Espionaje y Computación Cuántica Ciega (BQC)",
        icon: Cpu,
        description: "La IA Soberana procesa inteligencia estratégica sobre 'sombras matemáticas' cifradas. Nunca accede al texto claro, garantizando que si el motor es comprometido, el atacante solo encontrará ruido abstracto, no secretos de estado.",
    },
    {
        title: "Pilar V: Criptografía Post-Cuántica y Fractura Geométrica",
        icon: BrainCircuit,
        description: "Se implementa el estándar FIPS 203 (Kyber-1024), basado en criptografía de reticulados. Es resistente a los algoritmos cuánticos (Shor). El protocolo Quantum Vanish fractura estos reticulados, convirtiendo los datos residuales en un puzzle matemático irresoluble.",
    },
    {
        title: "Pilar VI: Respuesta Instantánea y Sincronización de Enjambre",
        icon: Zap,
        description: "El motor QACO (Quantum Ant Colony Optimization) responde a amenazas en 0.38ms, colapsando la probabilidad en la defensa óptima. Un 'Enjambre de Drones' (procesos lógicos) distribuye las tareas para eliminar puntos únicos de fallo y garantizar la resiliencia.",
    },
]

const AdvancedSecurity = [
    {
        title: "Aislamiento de Silicio y Pulso de 1µs",
        description: "Modo de ultra-latencia (1µs) para procesos críticos como la Fidelidad de Cristal, logrado mediante el bloqueo del hilo del SO (`LockOSThread`) para anular el 'jitter' del planificador anfitrión.",
        icon: Cpu,
    },
    {
        title: "Temporización de Alta Precisión (Pulso 0.4ms)",
        description: "Para garantizar la 'Frecuencia de la Libertad', el sistema integra un reloj de alta resolución a nivel de kernel (C/Rust via PyO3). Este pulso anula las fluctuaciones del planificador del SO anfitrión, asegurando una orquestación temporal determinista.",
        icon: Timer,
    },
    {
        title: "Compresión Atómica (Orbitales de Espín Digital)",
        description: "La estructura de archivos se organiza como Orbitales Atómicos. Aplicando el Principio de Exclusión de Pauli, se almacenan datos opuestos (0/1) en el mismo registro físico mediante 'Espín Digital', reduciendo volúmenes de 20GB a 2GB.",
        icon: Atom,
    },
]

export default function ArchitecturePage() {
    return (
        <div className="flex min-h-screen w-full flex-col bg-background font-headline print:bg-white print:text-black">
            <Suspense fallback={null}>
                <PrintHandler />
            </Suspense>
            <header className="sticky top-0 z-30 flex h-auto items-center gap-4 border-b bg-background/95 p-4 backdrop-blur no-print">
                <Button variant="outline" size="icon" asChild>
                    <Link href="/">
                        <ArrowLeft />
                    </Link>
                </Button>
                <h1 className="text-xl sm:text-2xl font-semibold leading-none tracking-tight">
                    Plano Arquitectónico y Filosofía de Diseño
                </h1>
                <div className="ml-auto">
                    <PrintButton />
                </div>
            </header>
            <main className="flex-1 p-4 md:p-6 lg:p-8">
                <div className="grid auto-rows-max items-start gap-6">

                    <Card>
                        <CardHeader>
                            <CardTitle>Filosofía de Diseño: Invulnerabilidad por Principio</CardTitle>
                            <CardDescription>
                                Aether OS no se defiende; es, por naturaleza, inexpugnable. Su seguridad no reside en código, sino en las leyes fundamentales del universo.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-6 md:grid-cols-3">
                            {Philosophy.map((item) => (
                                <div key={item.title} className="flex flex-col items-start gap-2 rounded-lg border p-4">
                                     <item.icon className="size-8 text-accent mb-2" />
                                    <h3 className="text-lg font-semibold">{item.title}</h3>
                                    <p className="text-sm text-muted-foreground">{item.description}</p>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Plano Arquitectónico: Los 6 Pilares de la Autarquía Cuántica</CardTitle>
                             <CardDescription>
                                La arquitectura de Aether OS se fundamenta en seis pilares interconectados que garantizan la soberanía absoluta del dato a nivel físico, lógico y cuántico.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-6 lg:grid-cols-2">
                           {Pillars.map((pillar) => (
                               <div key={pillar.title} className="flex items-start gap-4">
                                    <pillar.icon className="size-8 text-accent flex-shrink-0 mt-1" />
                                    <div>
                                        <h3 className="font-semibold text-lg">{pillar.title}</h3>
                                        <p className="text-sm text-muted-foreground">{pillar.description}</p>
                                    </div>
                               </div>
                           ))}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Especificaciones de Seguridad Avanzada</CardTitle>
                            <CardDescription>
                                Mecanismos de bajo nivel que garantizan la integridad física y temporal del sistema Q-Omega.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-6 md:grid-cols-2">
                           {AdvancedSecurity.map((spec) => (
                               <div key={spec.title} className="flex items-start gap-4">
                                    <spec.icon className="size-8 text-accent flex-shrink-0 mt-1" />
                                    <div>
                                        <h3 className="font-semibold text-lg">{spec.title}</h3>
                                        <p className="text-sm text-muted-foreground">{spec.description}</p>
                                    </div>
                               </div>
                           ))}
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    )
}
