import Image from "next/image";
import LogoWithText from "@/assets/images/Logo CreTechin With Teks.png";

const footerLinks = [
  { href: "#", label: "Kontak" },
  { href: "#", label: "Kebijakan Privasi" },
  { href: "#", label: "Syarat & Ketentuan" },
];

const productLinks = [
  { label: "Learning Center", href: "#" },
  { label: "Marketplace Aset", href: "#" },
  { label: "Acara", href: "#" },
  { label: "Komunitas", href: "#" },
];

const companyLinks = [
  { label: "Tentang Kami", href: "#" },
  { label: "Karir", href: "#" },
  { label: "Blog", href: "#" },
  { label: "Bantuan", href: "#" },
];

export default function Footer() {
  return (
    <section className="py-24">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Logo and description */}
          <div>
            <Image src={LogoWithText} alt="CreTechin logo" className="h-8 mb-6" width={135} height={32} />
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              CreTechin adalah platform EdTech terintegrasi yang menjembatani
              kesenjangan antara teori akademik dan kebutuhan industri. Pelajari
              keterampilan Kreatif, Teknologi, dan Bisnis untuk membangun
              portofolio profesional Anda.
            </p>
            <span className="text-white/50 text-sm">© 2024 — 2025 CreTechin</span>
          </div>

          {/* Product links */}
          <div>
            <h4 className="text-white font-bold mb-4">Product</h4>
            <ul className="space-y-2">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-white/50 text-sm hover:text-white transition">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h4 className="text-white font-bold mb-4">Company</h4>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-white/50 text-sm hover:text-white transition">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom links */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <nav className="flex gap-6">
                {footerLinks.map((link) => (
                  <a
                    href={link.href}
                    key={link.href}
                    className="text-white/50 text-sm hover:text-white transition"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
