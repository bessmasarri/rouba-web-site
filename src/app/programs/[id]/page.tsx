import Link from "next/link";
import { ArrowRight, Calendar, User } from "lucide-react";
import { supabase } from "@/lib/supabase";

export const revalidate = 0;

export default async function ProgramDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    // Fetch program info
    const { data: program, error: pError } = await supabase
        .from('programs')
        .select('*')
        .eq('id', id)
        .single();

    // Fetch majalis for this program
    const { data: majalis, error: mError } = await supabase
        .from('majalis')
        .select('*')
        .eq('program_id', id)
        .order('session_date', { ascending: true });

    if (pError || !program) return (
        <div className="container" style={{ padding: "100px 0", textAlign: "center" }}>
            <h1 style={{ color: "var(--primary-maroon)" }}>البرنامج غير موجود 🕌</h1>
            <Link href="/programs" className="secondary-btn" style={{ marginTop: "20px" }}>العودة للبرامج</Link>
        </div>
    );

    return (
        <main style={{ minHeight: "100vh", backgroundColor: "var(--bg-beige)" }}>
            <div className="container" style={{ padding: "60px 20px" }}>
                <Link href="/programs" style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--primary-maroon)", marginBottom: "40px", fontWeight: "bold" }}>
                    <ArrowRight size={24} />
                    <span>العودة للبرامج</span>
                </Link>

                <header style={{ marginBottom: "60px", textAlign: "center" }}>
                    <h1 style={{ fontSize: "3.5rem", color: "var(--primary-maroon)", marginBottom: "10px" }}>{program.title} 🕌</h1>
                    <div style={{ width: "80px", height: "4px", backgroundColor: "var(--accent-gold)", margin: "0 auto" }}></div>
                </header>

                <section style={{ display: "grid", gap: "30px" }}>
                    {majalis && majalis.length > 0 ? (
                        majalis.map((majlis) => (
                            <div key={majlis.id} className="glass-card" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "30px", padding: "0", overflow: "hidden", background: "#fff" }}>
                                <div style={{ width: "100%", height: "250px", backgroundColor: "#fcf3e6", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                                    {majlis.image_url ? (
                                        <img src={majlis.image_url} alt={majlis.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                    ) : (
                                        <span style={{ fontSize: "5rem" }}>🌱</span>
                                    )}
                                </div>
                                <div style={{ padding: "30px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                                    <h2 style={{ fontSize: "2rem", marginBottom: "15px", color: "var(--primary-maroon)" }}>{majlis.title}</h2>
                                    <div style={{ display: "flex", gap: "20px", marginBottom: "15px", opacity: 0.8, fontSize: "1rem" }}>
                                        <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                                            <Calendar size={18} color="var(--accent-gold)" />
                                            <span>{majlis.session_date}</span>
                                        </div>
                                        <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                                            <User size={18} color="var(--accent-gold)" />
                                            <span style={{ fontWeight: "bold" }}>{majlis.professor}</span>
                                        </div>
                                    </div>

                                    {majlis.professor_info && (
                                        <div style={{ marginBottom: "15px", padding: "10px", backgroundColor: "var(--bg-beige)", borderRadius: "8px", borderRight: "4px solid var(--accent-gold)", fontSize: "0.95rem", opacity: 0.9 }}>
                                            <div style={{ fontWeight: "bold", fontSize: "0.80rem", color: "var(--accent-gold)", marginBottom: "3px" }}>عن المحاضر:</div>
                                            {majlis.professor_info}
                                        </div>
                                    )}

                                    <p style={{ fontSize: "1.1rem", lineHeight: "1.7", color: "var(--text-dark)", marginBottom: "20px" }}>
                                        {majlis.description}
                                    </p>

                                    {majlis.registration_url && (
                                        <a
                                            href={majlis.registration_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="premium-btn"
                                            style={{ width: "fit-content", padding: "8px 25px" }}
                                        >
                                            رابط التسجيل للحضور 🌱
                                        </a>
                                    )}
                                </div>
                            </div>
                        ))
                    ) : (
                        <div style={{ textAlign: "center", padding: "40px", opacity: 0.6 }}>
                            لا توجد مجالس مضافة لهذا البرنامج بعد.
                        </div>
                    )}
                </section>

                <footer style={{ marginTop: "80px", textAlign: "center", borderTop: "1px solid rgba(110,19,19,0.1)", padding: "40px" }}>
                    <p style={{ color: "var(--primary-maroon)", fontWeight: "bold" }}>للمزيد من المعلومات، يرجى متابعتنا على وسائل التواصل الاجتماعي 🌱</p>
                </footer>
            </div>
        </main>
    );
}
