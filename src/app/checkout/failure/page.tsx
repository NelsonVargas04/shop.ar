"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { X, ArrowLeft, RefreshCw } from "lucide-react";

export default function CheckoutFailurePage() {
  return (
    <div className="min-h-screen bg-gray-900">
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="w-24 h-24 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <X className="w-12 h-12 text-red-500" />
        </div>
        
        <h1 className="text-4xl font-black text-white mb-4">
          Pago Fallido
        </h1>
        
        <p className="text-gray-400 text-lg mb-8">
          Lo sentimos, el pago no pudo ser procesado.
          Por favor verificá tus datos e intentá nuevamente.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/checkout">
            <Button className="w-full sm:w-auto bg-gradient-primary hover:shadow-glow text-white font-bold py-3 px-8 rounded-xl flex items-center justify-center gap-2">
              <RefreshCw className="w-5 h-5" />
              Intentar de Nuevo
            </Button>
          </Link>
          <Link href="/">
            <Button 
              variant="outline"
              className="w-full sm:w-auto border-slate-600 text-white hover:bg-slate-800 py-3 px-8 rounded-xl flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-5 h-5" />
              Volver al Inicio
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
