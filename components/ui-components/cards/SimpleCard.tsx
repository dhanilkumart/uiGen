"use client";

import { fontClass } from "@/components/editor/FontControl";

export interface SimpleCardProps {
  title: string;
  description: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  borderRadius: number;
  shadow: string;
  padding: number;
  fontFamily: string;
  width: number;
}

export function SimpleCard(props: SimpleCardProps) {
  return (
    <div
      className={fontClass(props.fontFamily)}
      style={{
        background: props.bgColor,
        color: props.textColor,
        border: `1px solid ${props.borderColor}`,
        borderRadius: props.borderRadius,
        boxShadow: props.shadow,
        padding: props.padding,
        width: props.width,
      }}
    >
      <h3 className="text-[18px] font-semibold mb-2 leading-tight">
        {props.title}
      </h3>
      <p className="text-[14px] opacity-70 leading-relaxed">
        {props.description}
      </p>
    </div>
  );
}
