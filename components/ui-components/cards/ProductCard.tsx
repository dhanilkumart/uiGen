"use client";

import { ShoppingCart } from "lucide-react";
import { fontClass } from "@/components/editor/FontControl";

export interface ProductCardProps {
  name: string;
  price: string;
  description: string;
  buttonText: string;
  imageFrom: string;
  imageTo: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  buttonColor: string;
  buttonText_color: string;
  borderRadius: number;
  fontFamily: string;
}

export function ProductCard(p: ProductCardProps) {
  return (
    <div
      className={fontClass(p.fontFamily)}
      style={{
        background: p.bgColor,
        color: p.textColor,
        border: `1px solid ${p.borderColor}`,
        borderRadius: p.borderRadius,
        width: 280,
        overflow: "hidden",
        boxShadow: "0 8px 30px rgba(0,0,0,0.06)",
      }}
    >
      <div
        className="h-[180px] flex items-center justify-center text-white/80"
        style={{
          background: `linear-gradient(135deg, ${p.imageFrom}, ${p.imageTo})`,
        }}
      >
        <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-[28px] font-bold">
          {p.name[0]}
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-[16px] font-semibold mb-1">{p.name}</h3>
        <p className="text-[12px] opacity-60 mb-3 line-clamp-2">
          {p.description}
        </p>
        <div className="flex items-center justify-between gap-3">
          <span className="text-[20px] font-bold">{p.price}</span>
          <button
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-[12px] font-medium"
            style={{ background: p.buttonColor, color: p.buttonText_color }}
          >
            <ShoppingCart size={12} />
            {p.buttonText}
          </button>
        </div>
      </div>
    </div>
  );
}
