"use client";

import Image from "next/image";
import Link from "next/link";
import { Instagram, Send } from "lucide-react";

export default function Home() {
  return (
    <main style={{ minHeight: "100vh" }}>
      {/* Navigation Bar */}
      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 40px",
        backgroundColor: "#fff",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
        position: "sticky",
        top: 0,
        zIndex: 1000
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <Image src="/logo.png" alt="Logo" width={40} height={40} style={{ borderRadius: "50%" }} />
          <span style={{ fontWeight: "bold", color: "var(--primary-maroon)", fontSize: "1.2rem" }}>رُبى النُّفوس</span>
        </div>
        <div style={{ display: "flex", gap: "25px", alignItems: "center" }}>
          <Link href="/programs" style={{ color: "var(--primary-maroon)", fontWeight: "bold", fontSize: "1.1rem" }}>
            برامجنا
          </Link>
          <a href="https://www.instagram.com/rouba.enoufous/" target="_blank" style={{ color: "var(--primary-maroon)" }}>
            <Instagram size={22} />
          </a>
          <a href="https://t.me/roubaenoufous" target="_blank" style={{ color: "var(--primary-maroon)" }}>
            <Send size={22} />
          </a>
        </div>
      </nav>

      <div className="container" style={{ padding: "60px 20px" }}>
        {/* Hero Section */}
        <header style={{ textAlign: "center" }}>
          <Image
            src="/logo.png"
            alt="Rouba Logo"
            width={200}
            height={200}
            className="logo"
            style={{ borderRadius: "50%", border: "4px solid var(--primary-maroon)", backgroundColor: "#fff", padding: "5px" }}
          />
          <h1 style={{ marginTop: "30px", fontSize: "3.5rem", color: "var(--primary-maroon)" }}>رُبى النُّفوس</h1>

          <div style={{ margin: "30px 0", fontStyle: "italic", fontSize: "1.6rem", color: "var(--accent-gold)", fontWeight: "bold" }}>
            "الأم مـــدرسـة إذا أعــددتــها أعـددت شـعباً طـيّب الأعـراق"
          </div>

          <p style={{ fontSize: "1.3rem", color: "var(--text-dark)", maxWidth: "850px", margin: "20px auto", textAlign: "justify", lineHeight: "1.9", opacity: 0.9 }}>
            إيمانًا منّا بأن إصلاح الأمّة إنّما يكون بإعداد جيلٍ من النساء الصالحات، جئناكُم بـ"رُبى النّفوس"، مشروع تربويّ هدفُه الإسهام في بناء الفتاة الجامعيّة على مستوى إيمانِها وفِكرِها وعِلمِها بوسائل مختلفة كالمُلتَقيَات والبرامِج والأنشطة والمُحاضرات.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px", margin: "50px 0" }}>
            <div className="glass-card" style={{ padding: "20px", color: "var(--primary-maroon)", fontWeight: "bold", fontSize: "1.2rem", background: "#fff" }}>1- مسار إيماني تزكوي</div>
            <div className="glass-card" style={{ padding: "20px", color: "var(--primary-maroon)", fontWeight: "bold", fontSize: "1.2rem", background: "#fff" }}>2- مسار علمي ثقافي</div>
            <div className="glass-card" style={{ padding: "20px", color: "var(--primary-maroon)", fontWeight: "bold", fontSize: "1.2rem", background: "#fff" }}>3- مسار حفظ القرآن</div>
            <div className="glass-card" style={{ padding: "20px", color: "var(--primary-maroon)", fontWeight: "bold", fontSize: "1.2rem", background: "#fff" }}>4- مسار أنشطة تكميلية</div>
          </div>
        </header>

        {/* Main Actions */}
        <section style={{ display: "flex", justifyContent: "center", marginTop: "40px" }}>
          <a
            href="https://docs.google.com/forms/your-form-link"
            target="_blank"
            rel="noopener noreferrer"
            className="premium-btn"
            style={{ fontSize: "1.5rem", padding: "18px 60px", boxShadow: "0 10px 30px rgba(110, 19, 19, 0.2)" }}
          >
            سجلي معنا الآن 🌱
          </a>
        </section>
      </div>

      {/* Footer */}
      <footer style={{ textAlign: "center", padding: "60px 20px", borderTop: "1px solid rgba(110, 19, 19, 0.1)", marginTop: "60px", color: "var(--primary-maroon)", fontWeight: "bold" }}>
        &copy; {new Date().getFullYear()} مجلس رُبى النُّفوس. جميع الحقوق محفوظة.
      </footer>

      <style jsx>{`
        .logo {
          animation: fadeInDown 1s ease-out;
        }
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .social-link:hover {
          color: var(--text-white);
          transform: scale(1.1);
        }
      `}</style>
    </main>
  );
}
