"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Clock, ArrowLeft, HelpCircle } from "lucide-react";

export default function CheckoutPendingPage() {
  return (
    <div className="min-h-screen bg-gray-900">
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="w-24 h-24 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <Clock className="w-12 h-12 text-yellow-500" />
        </div>
        
        <h1 className="text-4xl font-black text-white mb-4">
          Pago Pendiente
        </h1>
        
        <p className="text-gray-400 text-lg mb-8">
          Tu pago está siendo procesado.
          Te notificaremos cuando sea confirmado.
        </p>
        
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 mb-8 text-left">
          <h3 className="text-white font-bold mb-4 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-orange-500" />
            ¿Qué puedo hacer?
          </h3>
          <ul className="text-gray-400 text-sm space-y-3">
            <li>• Esperá a que el pago sea procesado automáticamente</li>
            <li>• Revisá tu correo electrónico para confirmaciones</li>
            <li>• Si usaste efectivo, dirigite al punto de pago indicado</li>
            <li>• Podés contactarnos si tenés alguna consulta</li>
          </ul>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button className="w-full sm:w-auto bg-gradient-primary hover:shadow-glow text-white font-bold py-3 px-8 rounded-xl flex items-center justify-center gap-2">
              <ArrowLeft className="w-5 h-5" />
              Volver al Inicio
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
