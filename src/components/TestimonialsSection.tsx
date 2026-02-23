"use client";

import { Container } from "./ui/Container";

const testimonials = [
  {
    name: "Maria Garcia",
    role: "Customer since 2023",
    comment: "Excellent service, fast delivery and quality products. Highly recommended!",
    rating: 5,
    avatar: "MG",
  },
  {
    name: "Juan Lopez",
    role: "Verified Customer",
    comment:
      "Shop.ar is my favorite store. I always find what I'm looking for at a great price.",
    rating: 5,
    avatar: "JL",
  },
  {
    name: "Carolina Fernandez",
    role: "Customer since 2022",
    comment: "The best customer service of all the online stores I know.",
    rating: 5,
    avatar: "CF",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 border-t border-slate-700/50">
      <Container>
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-black text-white mb-4">
            What our customers say
          </h2>
          <p className="text-gray-400 text-lg">
            Thousands of satisfied customers across Argentina
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="p-7 bg-slate-900/50 rounded-xl border border-slate-700/50 hover:border-orange-500/30 transition-all duration-300 group"
            >
              {/* Stars */}
              <div className="flex items-center gap-1 mb-5">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-orange-500 text-lg">
                    ★
                  </span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-300 mb-6 italic leading-relaxed">
                "{testimonial.comment}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-6 border-t border-slate-700/50">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">
                    {testimonial.avatar}
                  </span>
                </div>
                <div>
                  <p className="text-white font-bold text-sm">{testimonial.name}</p>
                  <p className="text-gray-500 text-xs">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
