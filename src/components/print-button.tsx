'use client';

import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";

export default function PrintButton() {
    const handlePrint = () => {
        try {
            window.print();
        } catch (error) {
            console.error('Error in window.print:', error);
        }
    };

    return (
        <Button onClick={handlePrint}>
            <Printer className="mr-2 size-4" />
            Imprimir / Guardar PDF
        </Button>
    );
}
