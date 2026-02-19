import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { supabase } from "@/lib/supabase";

export const revalidate = 0; // Disable caching for real-time updates

export default async function ProgramsPage() {
    const { data: programs, error } = await supabase
        .from('programs')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error("Error fetching programs:", error);
    }

    return (
        <main className="container" style={{ padding: "40px 0" }}>
            <header style={{ marginBottom: "40px", textAlign: "center" }}>
                <Link href="/" style={{ color: "var(--primary-maroon)", display: "flex", alignItems: "center", justifyContent: "center", gap: "5px", marginBottom: "10px", fontWeight: "bold" }}>
                    <span>العودة للرئيسية</span>
                    <ChevronRight size={20} />
                </Link>
                <h1 style={{ fontSize: "2.5rem", color: "var(--primary-maroon)" }}>برامجنا وأنشطتنا</h1>
                <p style={{ color: "var(--text-dark)", opacity: 0.8 }}>اكتشفي برامجنا التربوية المصممة لترقية الروح والعقل 🕌</p>
            </header>

            <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "25px" }}>
                {programs && programs.length > 0 ? (
                    programs.map((program) => (
                        <div key={program.id} className="glass-card" style={{ display: "flex", flexDirection: "column", gap: "15px", borderBottom: `4px solid ${program.theme_color || 'var(--primary-maroon)'}`, background: "#fff" }}>
                            <div style={{ width: "100%", height: "200px", backgroundColor: "#fcf3e6", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                                {program.image_url ? (
                                    <img src={program.image_url} alt={program.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                ) : (
                                    <span style={{ fontSize: "3rem" }}>🌱</span>
                                )}
                            </div>
                            <h2 style={{ fontSize: "1.5rem", color: "var(--primary-maroon)" }}>{program.title}</h2>
                            <p style={{ opacity: 0.9, color: "var(--text-dark)" }}>{program.description}</p>
                            <Link
                                href={`/programs/${program.id}`}
                                className="premium-btn"
                                style={{
                                    marginTop: "auto",
                                    textAlign: "center",
                                    borderRadius: "5px",
                                    fontWeight: "bold"
                                }}
                            >
                                عرض المجالس التفصيلية
                            </Link>
                        </div>
                    ))
                ) : (
                    <div style={{ textAlign: "center", gridColumn: "1 / -1", padding: "40px", opacity: 0.6 }}>
                        لا يوجد برامج حالياً. تفضلي بزيارة لوحة الأدمن لإضافة برامج 🕌
                    </div>
                )}
            </section>
        </main>
    );
}
