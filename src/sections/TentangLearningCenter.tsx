"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Tag from "@/components/Tag";
import Button from "@/components/Button";
import ui2 from "@/assets/images/ui2.png";

export default function Features() {
  return (
    <section className="py-24" id="tentang">
      <div className="container">
        {/* Section title */}
        <div className="flex justify-center mb-6">
          <Tag>Learning Center</Tag>
        </div>

        {/* Feature with browser mockup */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-medium text-white mb-6">
              Learning Center Terpadu
            </h2>
            <p className="text-lg text-white/60 leading-relaxed mb-8">
              Dapatkan akses ke kursus video on-demand dan bootcamp intensif dengan
              silabus modul terstruktur. Lacak progres belajar Anda dan dapatkan
              sertifikat digital setelah menyelesaikan kursus.
            </p>
            <Button variant="secondary">Pelajari Lebih Lanjut</Button>
          </motion.div>

          {/* Right: Browser mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Browser mockup frame - TODO: Ganti dengan screenshot UI CreTechin */}
            <div className="bg-white rounded-lg border border-neutral-800 overflow-hidden shadow-2xl relative z-10">
              {/* Browser dots */}
              <div className="bg-neutral-800 px-4 py-3 flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              {/* Image placeholder */}
              <div className="aspect-video bg-neutral-800 flex items-center justify-center">
                <Image
                  src={ui2}
                  alt="UI CreTechin - Learning Center"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
