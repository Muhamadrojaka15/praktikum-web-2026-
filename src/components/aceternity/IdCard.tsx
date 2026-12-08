"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

type IdCardProps = {
  name: string;
  badge: string;
  tag: string;
  date: string;
  photo: string;
};

/** Kartu ID gantung dari portofolio lama, kini dianimasikan dengan Motion. */
export function IdCard({ name, badge, tag, date, photo }: IdCardProps) {
  const reduce = useReducedMotion();
  return (
    <div className="relative mx-auto flex h-[430px] w-[220px] justify-center" aria-label={`Kartu ID ${name}`}>
      <motion.div
        className="flex origin-top flex-col items-center"
        animate={reduce ? undefined : { rotate: [-3.5, 3.5, -3.5] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div
          className="h-24 w-5 rounded-b-sm"
          style={{
            background:
              "repeating-linear-gradient(#0f1a3a,#0f1a3a 14px,#1d3a8a 14px,#1d3a8a 17px)",
          }}
        />
        <div className="h-3 w-9 rounded-md bg-slate-400" />
        <div className="relative w-[200px] rounded-2xl bg-white p-3.5 text-slate-900 shadow-[0_0_60px_rgba(29,99,255,0.45),0_20px_40px_rgba(0,0,0,0.3)]">
          <span className="absolute right-3 top-3 rounded-lg bg-primary px-2 py-0.5 text-[11px] font-bold text-white">
            {tag}
          </span>
          <div className="mx-auto mt-5 h-[130px] w-[100px] overflow-hidden rounded-xl bg-slate-200">
            <Image
              src={photo}
              alt={`Foto ${name}`}
              width={321}
              height={480}
              className="h-full w-full object-cover"
              priority
            />
          </div>
          <p className="mt-3 font-display text-lg font-extrabold leading-tight">{name}</p>
          <p className="mt-2 bg-slate-900 px-2 py-1 text-center text-[10px] font-bold tracking-wide text-white">
            {badge} · {date}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
