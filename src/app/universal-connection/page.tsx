import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Rss } from "lucide-react";

export default function UniversalConnectionPage() {
    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center bg-black text-[#00ffcc] font-code p-4">
            <div className="text-center space-y-8 p-8 border-2 border-dashed border-[#00ffcc]/50 rounded-xl max-w-lg">
                <h1 className="text-3xl font-bold">NODO OMEGA ACTIVADO</h1>
                <p>Has establecido un Túnel Soberano. Desde aquí puedes acceder a herramientas que operan fuera de la red convencional.</p>
                
                <Button asChild className="bg-accent text-accent-foreground font-bold hover:bg-accent/80">
                    <Link href="/browser">
                        <Rss className="mr-2" />
                        Acceder al Navegador de Resonancia Anímica
                    </Link>
                </Button>
                
                <p className="text-sm opacity-70 mt-4">Sello de Autoría: Protegido por Hermes.</p>
            </div>
        </div>
    );
}
