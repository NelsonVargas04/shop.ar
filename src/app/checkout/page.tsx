"use client";

import { useState, useEffect } from "react";
import { useCart } from "@/features/cart/hooks";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { CreditCard, Lock, Check, Truck, ArrowLeft, ShoppingBag } from "lucide-react";
import Link from "next/link";

export default function CheckoutPage() {
  const { items, subtotal, tax, shipping, total, clearCart } = useCart();
  const [mounted, setMounted] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"card" | "mercadopago">("card");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isMercadoPagoLoading, setIsMercadoPagoLoading] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    // Shipping
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    // Card
    cardNumber: "",
    cardName: "",
    expiryDate: "",
    cvv: "",
  });

  // Validation errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    // Format card number with spaces
    if (name === "cardNumber") {
      const cleaned = value.replace(/\D/g, "");
      const formatted = cleaned.replace(/(\d{4})/g, "$1 ").trim();
      setFormData(prev => ({ ...prev, [name]: formatted.slice(0, 19) }));
      return;
    }
    
    // Format expiry date
    if (name === "expiryDate") {
      const cleaned = value.replace(/\D/g, "");
      if (cleaned.length >= 2) {
        setFormData(prev => ({ ...prev, [name]: `${cleaned.slice(0,2)}/${cleaned.slice(2,4)}` }));
      } else {
        setFormData(prev => ({ ...prev, [name]: cleaned }));
      }
      return;
    }
    
    // Format CVV
    if (name === "cvv") {
      const cleaned = value.replace(/\D/g, "");
      setFormData(prev => ({ ...prev, [name]: cleaned.slice(0, 4) }));
      return;
    }
    
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    const newErrors: Record<string, string> = {};
    
    // Shipping validation
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email format";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    if (!formData.address.trim()) newErrors.address = "Address is required";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.state.trim()) newErrors.state = "State is required";
    if (!formData.postalCode.trim()) newErrors.postalCode = "Postal code is required";
    
    // Card validation (only if card payment method)
    if (paymentMethod === "card") {
      if (!formData.cardNumber.trim()) newErrors.cardNumber = "Card number is required";
      else if (formData.cardNumber.replace(/\s/g, "").length < 16) newErrors.cardNumber = "Invalid card number";
      if (!formData.cardName.trim()) newErrors.cardName = "Cardholder name is required";
      if (!formData.expiryDate.trim()) newErrors.expiryDate = "Expiry date is required";
      else if (!/^\d{2}\/\d{2}$/.test(formData.expiryDate)) newErrors.expiryDate = "Use MM/YY format";
      if (!formData.cvv.trim()) newErrors.cvv = "CVV is required";
      else if (formData.cvv.length < 3) newErrors.cvv = "Invalid CVV";
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setErrors({});
    
    // If MercadoPago, redirect to their checkout
    if (paymentMethod === "mercadopago") {
      setIsMercadoPagoLoading(true);
      try {
        const response = await fetch("/api/create-preference", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            items: items.map((item) => ({
              id: item.productId,
              name: item.name,
              price: item.price,
              quantity: item.quantity,
              image: item.image,
            })),
            customer: {
              name: formData.name,
              email: formData.email,
              phone: formData.phone,
              address: formData.address,
              city: formData.city,
              state: formData.state,
              postalCode: formData.postalCode,
            },
          }),
        });

        const data = await response.json();

        if (data.init_point) {
          // Clear cart and redirect to MercadoPago
          clearCart();
          window.location.href = data.init_point;
        } else {
          throw new Error(data.error || "Failed to create preference");
        }
      } catch (error: any) {
        console.error("Error creating preference:", error);
        alert("Error connecting to MercadoPago. Please try again.");
      } finally {
        setIsMercadoPagoLoading(false);
      }
      return;
    }
    
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsProcessing(false);
    setOrderComplete(true);
    clearCart();
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="animate-pulse text-gray-400">Loading...</div>
      </div>
    );
  }

  if (items.length === 0 && !orderComplete) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center px-4">
          <ShoppingBag className="w-20 h-20 text-slate-700 mx-auto mb-6" />
          <h1 className="text-2xl font-black text-white mb-4">Your cart is empty</h1>
          <p className="text-gray-400 mb-8">Add some products to your cart before checking out</p>
          <Link href="/">
            <Button className="bg-gradient-primary hover:shadow-glow text-white font-bold py-3 px-8 rounded-xl">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-gray-900">
        <div className="max-w-2xl mx-auto px-4 py-16 text-center">
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-green-500" />
          </div>
          <h1 className="text-3xl font-black text-white mb-4">Order Confirmed!</h1>
          <p className="text-gray-400 mb-2">Thank you for your purchase</p>
          <p className="text-gray-500 text-sm mb-8">Order #MP{Date.now().toString().slice(-8)}</p>
          <Link href="/">
            <Button className="bg-gradient-primary hover:shadow-glow text-white font-bold py-3 px-8 rounded-xl">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Back Link */}
        <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-orange-400 transition mb-6">
          <ArrowLeft className="w-4 h-4" />
          Continue Shopping
        </Link>

        <h1 className="text-3xl font-black text-white mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Forms */}
          <div className="lg:col-span-2 space-y-6">
            {/* Shipping Information */}
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <Truck className="w-6 h-6 text-orange-500" />
                <h2 className="text-xl font-bold text-white">Shipping Information</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="text-sm text-gray-400 mb-2 block">Full Name</label>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    className={`bg-slate-700/50 ${errors.name ? 'border-red-500' : 'border-slate-600'} text-white`}
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Email</label>
                  <Input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                    className={`bg-slate-700/50 ${errors.email ? 'border-red-500' : 'border-slate-600'} text-white`}
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Phone</label>
                  <Input
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+54 9 11 1234 5678"
                    className={`bg-slate-700/50 ${errors.phone ? 'border-red-500' : 'border-slate-600'} text-white`}
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>
                <div className="md:col-span-2">
                  <label className="text-sm text-gray-400 mb-2 block">Address</label>
                  <Input
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Av. Corrientes 1234"
                    className={`bg-slate-700/50 ${errors.address ? 'border-red-500' : 'border-slate-600'} text-white`}
                  />
                  {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">City</label>
                  <Input
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="Buenos Aires"
                    className={`bg-slate-700/50 ${errors.city ? 'border-red-500' : 'border-slate-600'} text-white`}
                  />
                  {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">State/Province</label>
                  <Input
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    placeholder="CABA"
                    className={`bg-slate-700/50 ${errors.state ? 'border-red-500' : 'border-slate-600'} text-white`}
                  />
                  {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state}</p>}
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Postal Code</label>
                  <Input
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleInputChange}
                    placeholder="C1043"
                    className={`bg-slate-700/50 ${errors.postalCode ? 'border-red-500' : 'border-slate-600'} text-white`}
                  />
                  {errors.postalCode && <p className="text-red-500 text-xs mt-1">{errors.postalCode}</p>}
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <CreditCard className="w-6 h-6 text-orange-500" />
                <h2 className="text-xl font-bold text-white">Payment Method</h2>
              </div>

              {/* Payment Options */}
              <div className="flex gap-4 mb-6">
                <button
                  onClick={() => setPaymentMethod("card")}
                  className={`flex-1 p-4 rounded-xl border-2 transition ${
                    paymentMethod === "card"
                      ? "border-orange-500 bg-orange-500/10"
                      : "border-slate-600 hover:border-slate-500"
                  }`}
                >
                  <CreditCard className="w-8 h-8 text-white mx-auto mb-2" />
                  <p className="text-white font-medium text-sm">Credit/Debit Card</p>
                </button>
                <button
                  onClick={() => setPaymentMethod("mercadopago")}
                  className={`flex-1 p-4 rounded-xl border-2 transition ${
                    paymentMethod === "mercadopago"
                      ? "border-orange-500 bg-orange-500/10"
                      : "border-slate-600 hover:border-slate-500"
                  }`}
                >
                  <div className="w-8 h-8 bg-blue-500 rounded mx-auto mb-2 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">MP</span>
                  </div>
                  <p className="text-white font-medium text-sm">MercadoPago</p>
                </button>
              </div>

              {/* Card Form */}
              {paymentMethod === "card" && (
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-gray-400 mb-2 block">Card Number</label>
                    <Input
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      placeholder="1234 5678 9012 3456"
                      className={`bg-slate-700/50 ${errors.cardNumber ? 'border-red-500' : 'border-slate-600'} text-white`}
                    />
                    {errors.cardNumber && <p className="text-red-500 text-xs mt-1">{errors.cardNumber}</p>}
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 mb-2 block">Cardholder Name</label>
                    <Input
                      name="cardName"
                      value={formData.cardName}
                      onChange={handleInputChange}
                      placeholder="JOHN DOE"
                      className={`bg-slate-700/50 ${errors.cardName ? 'border-red-500' : 'border-slate-600'} text-white`}
                    />
                    {errors.cardName && <p className="text-red-500 text-xs mt-1">{errors.cardName}</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-400 mb-2 block">Expiry Date</label>
                      <Input
                        name="expiryDate"
                        value={formData.expiryDate}
                        onChange={handleInputChange}
                        placeholder="MM/YY"
                        className={`bg-slate-700/50 ${errors.expiryDate ? 'border-red-500' : 'border-slate-600'} text-white`}
                      />
                      {errors.expiryDate && <p className="text-red-500 text-xs mt-1">{errors.expiryDate}</p>}
                    </div>
                    <div>
                      <label className="text-sm text-gray-400 mb-2 block">CVV</label>
                      <Input
                        name="cvv"
                        type="password"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        placeholder="123"
                        className={`bg-slate-700/50 ${errors.cvv ? 'border-red-500' : 'border-slate-600'} text-white`}
                      />
                      {errors.cvv && <p className="text-red-500 text-xs mt-1">{errors.cvv}</p>}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-gray-500 text-xs mt-4">
                    <Lock className="w-4 h-4" />
                    <span>Your payment information is secure and encrypted</span>
                  </div>
                </div>
              )}

              {/* MercadoPago */}
              {paymentMethod === "mercadopago" && (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-2xl">MP</span>
                  </div>
                  <p className="text-gray-400 mb-4">
                    Serás redirigido a MercadoPago para completar tu pago de forma segura
                  </p>
                  <div className="flex items-center gap-2 text-gray-500 text-xs mt-4 justify-center">
                    <Lock className="w-4 h-4" />
                    <span>Pago seguro con MercadoPago</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 sticky top-24">
              <h2 className="text-xl font-bold text-white mb-6">Order Summary</h2>

              {/* Items */}
              <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.productId} className="flex gap-3">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-700 flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium truncate">{item.name}</p>
                      <p className="text-gray-500 text-xs">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-orange-400 font-bold text-sm">
                      ${(item.price * item.quantity).toLocaleString("es-AR")}
                    </p>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-3 border-t border-slate-700 pt-4">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span>${subtotal.toLocaleString("es-AR")}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Tax (21%)</span>
                  <span>${tax.toLocaleString("es-AR")}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? "text-green-500" : ""}>
                    {shipping === 0 ? "Free" : `$${shipping}`}
                  </span>
                </div>
                <div className="flex justify-between text-white font-bold text-lg pt-3 border-t border-slate-700">
                  <span>Total</span>
                  <span className="text-orange-400">${total.toLocaleString("es-AR")}</span>
                </div>
              </div>

              {/* Submit Button */}
              <Button
                onClick={handleSubmit}
                disabled={isProcessing || isMercadoPagoLoading}
                className="w-full mt-6 bg-gradient-primary hover:shadow-glow text-white font-bold py-4 flex items-center justify-center gap-2 transition-all duration-300 rounded-xl text-lg"
              >
                {isProcessing || isMercadoPagoLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    {isMercadoPagoLoading ? "Redirecting to MercadoPago..." : "Processing..."}
                  </>
                ) : paymentMethod === "mercadopago" ? (
                  <>
                    <Lock className="w-5 h-5" />
                    Pagar con MercadoPago
                  </>
                ) : (
                  <>
                    <Lock className="w-5 h-5" />
                    Pagar ${total.toLocaleString("es-AR")}
                  </>
                )}
              </Button>

              <p className="text-gray-500 text-xs text-center mt-4">
                By completing this purchase you agree to our Terms of Service
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
