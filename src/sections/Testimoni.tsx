"use client";

import { motion } from "framer-motion";
import Tag from "@/components/Tag";
import Avatar from "@/components/Avatar";
import Image from "next/image";
import avatarGwe from "@/assets/images/gwe.jpeg";
import avatarGus from "@/assets/images/gus.png";
import ui4 from "@/assets/images/ui4.png";
import ui4_1 from "@/assets/images/ui4_1.png";

export default function Testimonials() {
  return (
    <section className="py-24" id="testimonials">
      <div className="container max-w-6xl">
        {/* Section title */}
        <div className="flex justify-center mb-6">
          <Tag>Testimonials CreTechin</Tag>
        </div>

        {/* Testimonial 1 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text content */}
            <div>
              <h3 className="text-3xl md:text-4xl font-medium text-white mb-4">
                Jembatani Teori dan Praktik
              </h3>
              <p className="text-lg text-white/60 leading-relaxed mb-6">
                CreTechin telah mengubah cara saya belajar. Kursus-kursusnya
                terstruktur dengan baik dan instrukturnya adalah ahli dari industri.
                Saya sekarang memiliki portofolio yang menjual.
              </p>
              <div className="flex items-center gap-4">
                <Avatar className="border-orange-400">
                  <Image
                    src={avatarGwe}
                    alt="Vito Aditya"
                    className="w-full h-full object-cover"
                  />
                </Avatar>
                <div>
                  <p className="font-medium text-white">Vito Aditya</p>
                  <p className="text-sm text-white/50">Frontend Developer</p>
                </div>
              </div>
            </div>

            {/* Right: Image placeholder */}
            <div className="relative">
              {/* TODO: Ganti dengan screenshot/testimoni pengguna */}
              <div className="bg-neutral-800 rounded-xl overflow-hidden border border-white/10">
                <div className="aspect-[4/3]">
                  <Image
                    src={ui4}
                    alt="Gambar Testimoni"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              {/* Accent card */}
              <div className="absolute -bottom-4 -right-4 bg-neutral-800 rounded-lg p-4 border border-white/10">
                {/* TODO: Ganti dengan gambar kedua */}
                <div className="w-32 h-20 overflow-hidden">
                  <Image
                    src={ui4_1}
                    alt="Gambar 2"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Testimonial 2 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-neutral-900 rounded-3xl p-8 md:p-12"
        >
          <div className="flex flex-col items-center text-center">
            {/* Avatar */}
            <Avatar className="border-orange-400 mb-6">
              <Image
                src={avatarGus}
                alt="Gustavo Fring"
                className="w-full h-full object-cover"
              />
            </Avatar>

            {/* Quote */}
            <blockquote className="text-xl md:text-2xl text-white/80 max-w-3xl leading-relaxed mb-6">
              "Pendekatan terpadu dalam pembelajaran dan mendapatkan sertifikat
              telah membantu tim saya berkembang lebih cepat dari sebelumnya.
              CreTechin adalah platform yang tepat untuk talenta digital Indonesia."
            </blockquote>

            {/* Name and Role */}
            <p className="text-lg font-medium text-white">
              Gustavo Fring
            </p>
            <p className="text-white/50">CEO of Los Pollos Hermanos</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
