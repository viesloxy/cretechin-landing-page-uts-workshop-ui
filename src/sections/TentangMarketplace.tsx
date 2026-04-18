"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Tag from "@/components/Tag";
import ui3 from "@/assets/images/ui3.png";

export default function Introduction() {
  return (
    <section className="py-24" id="tentang">
      <div className="container">
        {/* Section title */}
        <div className="flex justify-center mb-6">
          <Tag>Marketplace</Tag>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Feature image placeholder */}
            <div className="bg-neutral-800 rounded-lg border border-white/10 overflow-hidden aspect-video">
              <Image
                src={ui3}
                alt="Marketplace CreTechin"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Right: Text content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-medium text-white mb-6">
              Marketplace Aset Digital
            </h2>
            <p className="text-lg text-white/60 leading-relaxed mb-8">
              Beli dan jual template desain, UI Kits, source code, hingga dokumen
              bisnis dengan detail lisensi dan pratinjau visual yang jelas. Semua
              aset yang Anda butuhkan untuk memulai proyek tersedia di satu tempat.
            </p>

            {/* Benefits */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-[#FFFF00]" />
                <span className="text-white">Template Desain Profesional</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-[#FFFF00]" />
                <span className="text-white">UI Kits & Source Code</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-[#FFFF00]" />
                <span className="text-white">Dokumen Bisnis</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
