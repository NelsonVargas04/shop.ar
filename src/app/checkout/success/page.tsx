"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/features/cart/hooks";
import { Button } from "@/components/ui/Button";
import { Check, ArrowLeft, Home, ShoppingBag } from "lucide-react";

export default function CheckoutSuccessPage() {
  const { clearCart } = useCart();
  const [orderId, setOrderId] = useState<string>("");
  const [paymentId, setPaymentId] = useState<string>("");

  useEffect(() => {
    // Get payment info from URL params
    const params = new URLSearchParams(window.location.search);
    const externalRef = params.get("external_reference");
    const paymentIdParam = params.get("payment_id");
    const collectionId = params.get("collection_id");

    if (externalRef) {
      setOrderId(externalRef.replace("ORDER_", ""));
    }
    if (paymentIdParam) {
      setPaymentId(paymentIdParam);
    }

    // Clear the cart after successful payment
    clearCart();
  }, [clearCart]);

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check className="w-12 h-12 text-green-500" />
        </div>
        
        <h1 className="text-4xl font-black text-white mb-4">
          ¡Pago Exitoso!
        </h1>
        
        <p className="text-gray-400 text-lg mb-2">
          Gracias por tu compra
        </p>
        
        {(orderId || paymentId) && (
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 mb-8">
            <p className="text-gray-500 text-sm mb-2">Detalles de tu orden</p>
            {orderId && (
              <p className="text-white">
                <span className="text-gray-400">Orden: </span>
                #{orderId}
              </p>
            )}
            {paymentId && (
              <p className="text-white">
                <span className="text-gray-400">Pago: </span>
                {paymentId}
              </p>
            )}
          </div>
        )}
        
        <p className="text-gray-500 text-sm mb-8">
          Te hemos enviado un correo electrónico con los detalles de tu compra.
          El pedido será procesado y enviado en breve.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button className="w-full sm:w-auto bg-gradient-primary hover:shadow-glow text-white font-bold py-3 px-8 rounded-xl flex items-center justify-center gap-2">
              <Home className="w-5 h-5" />
              Volver al Inicio
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
