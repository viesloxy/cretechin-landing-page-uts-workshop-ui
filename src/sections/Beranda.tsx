"use client";

import { useEffect } from "react";
import { motion, useAnimate } from "framer-motion";
import Image from "next/image";
import Button from "@/components/Button";
import Tag from "@/components/Tag";
import LogoApp from "@/assets/images/Logo CreTechin Application.png";
import cursorYouImg from "@/assets/images/cursor-you.svg";
import ui1 from "@/assets/images/ui1.png";

export default function Hero() {
  const [leftScope, leftAnimate] = useAnimate();
  const [rightScope, rightAnimate] = useAnimate();

  useEffect(() => {
    leftAnimate([
      [leftScope.current, { opacity: 1 }, { duration: 0.5 }],
      [leftScope.current, { y: 0, x: 0 }, { duration: 0.5 }],
    ]);

    rightAnimate([
      [rightScope.current, { opacity: 1 }, { duration: 0.5, delay: 0.3 }],
      [rightScope.current, { x: 0, y: 0 }, { duration: 0.5 }],
    ]);
  }, []);

  return (
    <section
      className="py-24 overflow-x-clip"
      id="home"
      style={{ cursor: `url(${cursorYouImg.src}), auto` }}
    >
      <div className="container relative">
        {/* Left Draggable Logo */}
        <motion.div
          ref={leftScope}
          initial={{ opacity: 0, y: 80, x: -80 }}
          drag
          className="absolute -left-20 top-32 hidden lg:block z-10"
        >
          <Image
            src={LogoApp}
            alt="CreTechin App"
            className="w-32 h-auto"
            draggable="false"
          />
        </motion.div>

        {/* Right Draggable Logo */}
        <motion.div
          ref={rightScope}
          initial={{ opacity: 0, x: 80, y: 80 }}
          drag
          className="absolute -right-20 top-48 hidden lg:block z-10"
        >
          <Image
            src={LogoApp}
            alt="CreTechin App"
            className="w-32 h-auto"
            draggable="false"
          />
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-center lg:justify-start mb-6">
              <Tag>Platform Pembelajaran Digital Indonesia</Tag>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-medium lg:text-left text-center mt-6">
              Buka Potensi Digital Anda
            </h1>
            <p className="text-xl text-white/50 mt-8 mx-auto lg:mx-0 lg:text-left text-center max-w-xl">
              CreTechin adalah platform EdTech terintegrasi yang menjembatani kesenjangan
              antara teori akademik dan kebutuhan industri. Pelajari keterampilan Kreatif,
              Teknologi, dan Bisnis di satu tempat.
            </p>
            <div className="flex justify-center lg:justify-start gap-4 mt-8">
              <Button variant="primary">Mulai Sekarang</Button>
              <Button variant="secondary">Pelajari Lebih Lanjut</Button>
            </div>
          </motion.div>

          {/* Right: App Screenshot */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Browser mockup frame */}
            <div className="bg-white rounded-lg border border-neutral-800 overflow-hidden shadow-2xl relative z-10">
              {/* Browser dots */}
              <div className="bg-neutral-800 px-4 py-3 flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              {/* Image */}
              <div className="aspect-video bg-neutral-800">
                <Image
                  src={ui1}
                  alt="UI CreTechin"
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
