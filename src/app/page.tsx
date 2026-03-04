import Image from "next/image";
import {
  Instagram,
  Youtube,
  Twitter,
  Rss,
  GraduationCap,
  Briefcase,
  Mail,
  MessageSquare
} from "lucide-react";

export default function Home() {
  const links = [
    { name: "내 블로그", url: "#", icon: <Rss size={20} /> },
    { name: "온라인 강의", url: "#", icon: <GraduationCap size={20} /> },
    { name: "포트폴리오", url: "#", icon: <Briefcase size={20} /> },
    { name: "뉴스레터 구독", url: "#", icon: <Mail size={20} /> },
    { name: "문의하기", url: "#", icon: <MessageSquare size={20} /> },
  ];

  return (
    <main className="w-full max-w-[400px] mx-auto px-6 py-12 flex flex-col items-center min-h-screen">
      {/* Profile Section */}
      <div className="flex flex-col items-center mb-8">
        <div className="relative w-24 h-24 mb-4 rounded-full overflow-hidden border-4 border-white shadow-xl">
          <Image
            src="/images/profile.jpg"
            alt="김바이브"
            fill
            className="object-cover"
            priority
          />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">김바이브</h1>
        <p className="text-sm text-white/80 text-center leading-relaxed">
          바이브코딩으로 세상을 바꾸는 1인 창업가
        </p>
      </div>

      {/* Social Media Icons */}
      <div className="flex gap-6 mb-10">
        <a href="#" className="text-white/80 hover:text-white transition-colors p-2 hover:scale-110 duration-200">
          <Instagram size={28} />
        </a>
        <a href="#" className="text-white/80 hover:text-white transition-colors p-2 hover:scale-110 duration-200">
          <Youtube size={28} />
        </a>
        <a href="#" className="text-white/80 hover:text-white transition-colors p-2 hover:scale-110 duration-200">
          <Twitter size={28} />
        </a>
      </div>

      {/* Link Buttons */}
      <div className="w-full flex flex-col gap-4 mb-12">
        {links.map((link, index) => (
          <a
            key={index}
            href={link.url}
            className="w-full py-4 px-6 bg-white text-[#1a1a2e] flex items-center justify-center gap-3 font-semibold rounded-2xl shadow-lg hover:scale-[1.03] transition-transform duration-200 active:scale-[0.98]"
          >
            {link.icon}
            <span>{link.name}</span>
          </a>
        ))}
      </div>

      {/* Footer */}
      <footer className="mt-auto pt-8 flex flex-col items-center gap-2">
        <p className="text-white/40 text-[10px] font-light tracking-widest uppercase">
          © 2026 김바이브. All rights reserved.
        </p>
        <p className="text-white/20 text-[10px] font-light">
          Made with Antigravity
        </p>
      </footer>
    </main>
  );
}

