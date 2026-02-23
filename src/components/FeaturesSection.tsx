"use client";

import { Container } from "./ui/Container";
import { Button } from "./ui/Button";
import {
  Truck,
  ShieldCheck,
  RotateCw,
  Headphones,
  CreditCard,
  Clock,
} from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Fast Shipping",
    description: "Delivery in 24-48 hours nationwide",
  },
  {
    icon: ShieldCheck,
    title: "100% Secure",
    description: "Protected purchase with SSL encryption",
  },
  {
    icon: RotateCw,
    title: "Returns",
    description: "Free returns and exchanges",
  },
  {
    icon: CreditCard,
    title: "Multiple Payments",
    description: "Card, transfer, MercadoPago",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Chat and email always available",
  },
  {
    icon: Headphones,
    title: "Customer Service",
    description: "Professional team ready to help",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 bg-slate-800/30 border-t border-slate-700/50">
      <Container>
        <div className="mb-16">
          <h2 className="text-3xl font-black text-white mb-4">
            Why buy at Shop.ar?
          </h2>
          <p className="text-gray-400 text-lg">
            We give you all the guarantees to make your purchase safe and comfortable
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={feature.title}
                className="p-7 rounded-xl bg-slate-900/50 border border-slate-700/50 hover:border-orange-500/30 transition-all duration-300 group"
              >
                <div className="mb-5">
                  <div className="inline-flex p-3.5 bg-orange-500/10 rounded-lg group-hover:bg-orange-500/20 transition-colors duration-300">
                    <IconComponent className="w-6 h-6 text-orange-500" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-orange-400 transition">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
