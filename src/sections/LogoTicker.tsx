"use client";

import Image from "next/image";
import { Fragment } from "react";
import { motion } from "framer-motion";
import logoFacebook from "@/assets/images/Platform=Facebook, Color=Negative.svg";
import logoX from "@/assets/images/Platform=X (Twitter), Color=Negative.svg";
import logoInstagram from "@/assets/images/Platform=Instagram, Color=Negative.svg";
import logoTikTok from "@/assets/images/Platform=TikTok, Color=Negative.svg";
import logoThreads from "@/assets/images/Platform=Threads, Color=Negative.svg";
import logoYouTube from "@/assets/images/Platform=YouTube, Color=Negative.svg";

const logos = [
  { name: "Facebook", image: logoFacebook },
  { name: "X (Twitter)", image: logoX },
  { name: "Instagram", image: logoInstagram },
  { name: "TikTok", image: logoTikTok },
  { name: "Threads", image: logoThreads },
  { name: "YouTube", image: logoYouTube },
];

export default function LogoTicker() {
  return (
    <section className="py-24 overflow-x-clip">
      <div className="container">
        <h3 className="text-center text-white/50 text-xl">
          Terintegrasi Dengan Platform Populer
        </h3>
        <div className="flex overflow-hidden mt-12 [mask-image:linear-gradient(to_right,transparent_0%,black_10%,black_90%,transparent_100%)]">
          <motion.div
            animate={{
              x: "-50%",
            }}
            transition={{ duration: 35, ease: "linear", repeat: Infinity }}
            className="flex flex-none gap-24 pr-24"
          >
            {Array.from({ length: 2 }).map((_, i) => (
              <Fragment key={i}>
                {logos.map((logo) => (
                  <div key={logo.name} className="flex items-center">
                    <Image
                      src={logo.image}
                      alt={logo.name}
                      className="w-12 h-12 brightness-0 invert opacity-60"
                    />
                  </div>
                ))}
              </Fragment>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
