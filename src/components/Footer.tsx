"use client";

import { Container } from "./ui/Container";
import { Button } from "./ui/Button";
import { Mail, MapPin, Phone, Flame } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <Container className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Información */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Flame className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-white font-black text-lg">Shop.ar</h3>
            </div>
            <p className="text-gray-400 text-sm mb-8 leading-relaxed">
              Argentina's largest online store with thousands of quality products.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gray-400 text-sm hover:text-orange-400 transition">
                <MapPin className="w-4 h-4 text-orange-500 flex-shrink-0" />
                Buenos Aires, Argentina
              </div>
              <div className="flex items-center gap-3 text-gray-400 text-sm hover:text-orange-400 transition">
                <Phone className="w-4 h-4 text-orange-500 flex-shrink-0" />
                +54 (11) 1234-5678
              </div>
              <div className="flex items-center gap-3 text-gray-400 text-sm hover:text-orange-400 transition">
                <Mail className="w-4 h-4 text-orange-500 flex-shrink-0" />
                info@shop.ar
              </div>
            </div>
          </div>

          {/* Enlaces Rápidos */}
          <div>
            <h4 className="text-white font-bold mb-6">Categories</h4>
            <ul className="space-y-3">
              {[
                "Electronics",
                "Fashion",
                "Furniture",
                "Sports",
                "Home",
              ].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-gray-400 hover:text-orange-500 transition text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Información Legal */}
          <div>
            <h4 className="text-white font-bold mb-6">Information</h4>
            <ul className="space-y-3">
              {[
                "About Us",
                "Terms and Conditions",
                "Privacy Policy",
                "Returns & Exchanges",
                "FAQ",
              ].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-gray-400 hover:text-orange-500 transition text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold mb-6">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Subscribe to get exclusive deals and updates
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition"
              />
              <Button
                variant="default"
                className="bg-gradient-primary hover:shadow-glow text-white px-4 font-bold"
              >
                OK
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-500 text-sm text-center md:text-left">
              &copy; 2026 Shop.ar. All rights reserved. | Made with ❤️ in Argentina
            </p>
            <div className="flex gap-6">
              {[
                "Facebook",
                "Instagram",
                "Twitter",
                "LinkedIn",
              ].map((social) => (
                <Link
                  key={social}
                  href="#"
                  className="text-gray-500 hover:text-orange-500 transition text-sm font-medium"
                >
                  {social}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
