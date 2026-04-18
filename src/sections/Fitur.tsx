"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Tag from "@/components/Tag";
import FeatureCard from "@/components/FeatureCard";
import Button from "@/components/Button";
import ui5 from "@/assets/images/ui5.png";
import ui6 from "@/assets/images/ui6.png";
import ui7 from "@/assets/images/ui7.png";

const features = [
  {
    title: "Program Belajar",
    description: "Kursus video on-demand dan bootcamp intensif dengan silabus modul terstruktur dan sistem sertifikasi digital.",
    image: ui5,
  },
  {
    title: "Marketplace Aset Digital",
    description: "Jual-beli template desain, UI Kits, source code, dan dokumen bisnis dengan lisensi yang jelas.",
    image: ui6,
  },
  {
    title: "Manajemen Acara",
    description: "Daftar webinar, workshop, dan seminar. Akses rekaman video untuk acara yang telah berlalu.",
    image: ui7,
  },
];

export default function Faqs() {
  return (
    <section className="py-24" id="fitur">
      <div className="container">
        {/* Section title */}
        <div className="flex justify-center mb-6">
          <Tag>Fitur CreTechin</Tag>
        </div>

        {/* Section description */}
        <h2 className="text-6xl font-medium text-center mb-4 text-white">
          Ekosistem Terpadu untuk Talenta Digital
        </h2>
        <p className="text-lg text-white/50 text-center max-w-xl mx-auto mb-12">
          CreTechin menyediakan semua yang Anda butuhkan untuk berkembang
          di industri digital - dari pembelajaran hingga aset pendukung.
        </p>

        {/* 3 Feature Cards using FeatureCard component */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <FeatureCard
                title={feature.title}
                description={feature.description}
              >
                <div className="w-full h-full bg-neutral-800 flex items-center justify-center">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </FeatureCard>
            </motion.div>
          ))}
        </div>

        {/* Learn More Button */}
        <div className="flex justify-center mt-12">
          <Button variant="secondary">Pelajari Lebih Lanjut</Button>
        </div>
      </div>
    </section>
  );
}
