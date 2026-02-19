"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Edit2, Trash2, Home, Layout, X, Save, Calendar, User, ArrowRight, ExternalLink } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function AdminDashboard() {
    const [programs, setPrograms] = useState<any[]>([]);
    const [majalis, setMajalis] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeView, setActiveView] = useState<'programs' | 'majalis'>('programs');
    const [selectedProgram, setSelectedProgram] = useState<any>(null);

    const [isProgramModalOpen, setIsProgramModalOpen] = useState(false);
    const [isMajlisModalOpen, setIsMajlisModalOpen] = useState(false);
    const [uploading, setUploading] = useState(false);

    const [currentProgram, setCurrentProgram] = useState<any>({ title: '', description: '', theme_color: '#6e1313', image_url: '' });
    const [currentMajlis, setCurrentMajlis] = useState<any>({ title: '', description: '', professor: '', professor_info: '', session_date: '', registration_url: '', image_url: '' });

    useEffect(() => {
        fetchPrograms();
    }, []);

    async function uploadImage(file: File) {
        try {
            setUploading(true);
            const fileExt = file.name.split('.').pop();
            const fileName = `${Math.random()}.${fileExt}`;
            const filePath = `${fileName}`;

            let { error: uploadError } = await supabase.storage
                .from('images')
                .upload(filePath, file);

            if (uploadError) {
                throw uploadError;
            }

            const { data } = supabase.storage.from('images').getPublicUrl(filePath);
            return data.publicUrl;
        } catch (error: any) {
            alert('Error uploading image: ' + error.message);
            return null;
        } finally {
            setUploading(false);
        }
    }

    async function fetchPrograms() {
        setLoading(true);
        const { data, error } = await supabase
            .from('programs')
            .select('*')
            .order('created_at', { ascending: false });

        if (data) setPrograms(data);
        setLoading(false);
    }

    async function fetchMajalis(programId: string) {
        setLoading(true);
        const { data, error } = await supabase
            .from('majalis')
            .select('*')
            .eq('program_id', programId)
            .order('session_date', { ascending: true });

        if (data) setMajalis(data);
        setLoading(false);
    }

    // --- Program Operations ---
    async function handleSaveProgram() {
        if (!currentProgram.title) return alert("يرجى إدخال عنوان البرنامج");
        if (uploading) return alert("يرجى الانتظار حتى ينتهي رفع الصورة");

        // التنظيف من الحقول التي لا تقبلها القاعدة عند الإضافة
        const { id, created_at, ...cleanData } = currentProgram;

        const { error } = currentProgram.id
            ? await supabase.from('programs').update(cleanData).eq('id', currentProgram.id)
            : await supabase.from('programs').insert([cleanData]);

        if (!error) {
            setIsProgramModalOpen(false);
            fetchPrograms();
            setCurrentProgram({ title: '', description: '', theme_color: '#6e1313', image_url: '' });
        } else {
            console.error("Save Error:", error);
            alert("خطأ في الحفظ (تأكد من تفعيل صلاحيات الكتابة في Supabase): " + error.message);
        }
    }

    async function handleDeleteProgram(id: string) {
        if (confirm("هل أنت متأكد من حذف هذا البرنامج؟ سيتم حذف جميع المجالس التابعة له أيضاً.")) {
            const { error } = await supabase.from('programs').delete().eq('id', id);
            if (!error) fetchPrograms();
        }
    }

    // --- Majlis Operations ---
    async function handleSaveMajlis() {
        if (!currentMajlis.title) return alert("يرجى إدخال عنوان المجلس");
        if (uploading) return alert("يرجى الانتظار حتى ينتهي رفع الصورة");

        const { id, created_at, ...cleanData } = currentMajlis;
        const majlisData = { ...cleanData, program_id: selectedProgram.id };

        const { error } = currentMajlis.id
            ? await supabase.from('majalis').update(cleanData).eq('id', currentMajlis.id)
            : await supabase.from('majalis').insert([majlisData]);

        if (!error) {
            setIsMajlisModalOpen(false);
            fetchMajalis(selectedProgram.id);
            setCurrentMajlis({ title: '', description: '', professor: '', professor_info: '', session_date: '', registration_url: '', image_url: '' });
        } else {
            console.error("Save Error:", error);
            alert("خطأ في الحفظ: " + error.message);
        }
    }

    async function handleDeleteMajlis(id: string) {
        if (confirm("هل أنت متأكد من حذف هذا المجلس؟")) {
            const { error } = await supabase.from('majalis').delete().eq('id', id);
            if (!error) fetchMajalis(selectedProgram.id);
        }
    }

    const navigateToMajalis = (program: any) => {
        setSelectedProgram(program);
        setActiveView('majalis');
        fetchMajalis(program.id);
    };

    const backToPrograms = () => {
        setActiveView('programs');
        setSelectedProgram(null);
        setMajalis([]);
    };

    return (
        <main className="container" style={{ padding: "40px 0" }}>
            <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px" }}>
                <h1 style={{ fontSize: "2rem", color: "var(--primary-maroon)" }}>
                    {activeView === 'programs' ? 'لوحة التحكم - إدارة البرامج 🕌' : `إدارة مجالس: ${selectedProgram?.title} 🌱`}
                </h1>
                <div style={{ display: "flex", gap: "10px" }}>
                    {activeView === 'majalis' && (
                        <button onClick={backToPrograms} className="secondary-btn" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                            <ArrowRight size={18} /> العودة للبرامج
                        </button>
                    )}
                    <Link href="/" className="premium-btn" style={{ padding: "8px 16px", display: "flex", alignItems: "center", gap: "5px", background: "rgba(110, 19, 19, 0.1)", color: "var(--primary-maroon)" }}>
                        <Home size={18} /> الرئيسية
                    </Link>
                    <Link href="/programs" className="premium-btn" style={{ padding: "8px 16px", display: "flex", alignItems: "center", gap: "5px", background: "rgba(110, 19, 19, 0.1)", color: "var(--primary-maroon)" }}>
                        <Layout size={18} /> العرض العام
                    </Link>
                </div>
            </nav>

            {activeView === 'programs' ? (
                <>
                    <section style={{ marginBottom: "30px" }}>
                        <button
                            onClick={() => { setCurrentProgram({ title: '', description: '', theme_color: '#6e1313', image_url: '' }); setIsProgramModalOpen(true); }}
                            className="premium-btn"
                            style={{ display: "flex", alignItems: "center", gap: "8px" }}
                        >
                            <Plus size={20} /> إضافة برنامج جديد 🌱
                        </button>
                    </section>

                    {loading ? <div style={{ textAlign: "center", padding: "40px" }}>جاري التحميل...</div> : (
                        <div className="glass-card" style={{ background: "#fff" }}>
                            <table style={{ width: "100%", borderCollapse: "collapse", color: "var(--text-dark)" }}>
                                <thead>
                                    <tr style={{ borderBottom: "2px solid var(--primary-maroon)", textAlign: "right" }}>
                                        <th style={{ padding: "15px" }}>العنوان</th>
                                        <th style={{ padding: "15px" }}>الوصف</th>
                                        <th style={{ padding: "15px" }}>الإجراءات</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {programs.map((program) => (
                                        <tr key={program.id} style={{ borderBottom: "1px solid rgba(110, 19, 19, 0.1)" }}>
                                            <td style={{ padding: "15px", fontWeight: "bold" }}>{program.title}</td>
                                            <td style={{ padding: "15px", opacity: 0.8 }}>{program.description}</td>
                                            <td style={{ padding: "15px", display: "flex", gap: "10px" }}>
                                                <button onClick={() => navigateToMajalis(program)} title="إدارة المجالس" style={{ color: "var(--accent-gold)", cursor: "pointer", background: "none", border: "none" }}>
                                                    <Layout size={20} />
                                                </button>
                                                <button onClick={() => { setCurrentProgram(program); setIsProgramModalOpen(true); }} style={{ color: "var(--primary-maroon)", cursor: "pointer", background: "none", border: "none" }}>
                                                    <Edit2 size={20} />
                                                </button>
                                                <button onClick={() => handleDeleteProgram(program.id)} style={{ color: "#ff4d4d", cursor: "pointer", background: "none", border: "none" }}>
                                                    <Trash2 size={20} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </>
            ) : (
                <>
                    <section style={{ marginBottom: "30px" }}>
                        <button
                            onClick={() => { setCurrentMajlis({ title: '', description: '', professor: '', professor_info: '', session_date: '', registration_url: '', image_url: '' }); setIsMajlisModalOpen(true); }}
                            className="premium-btn"
                            style={{ display: "flex", alignItems: "center", gap: "8px" }}
                        >
                            <Plus size={20} /> إضافة مجلس جديد 🌱
                        </button>
                    </section>

                    {loading ? <div style={{ textAlign: "center", padding: "40px" }}>جاري التحميل...</div> : (
                        <div className="glass-card" style={{ background: "#fff" }}>
                            <table style={{ width: "100%", borderCollapse: "collapse", color: "var(--text-dark)" }}>
                                <thead>
                                    <tr style={{ borderBottom: "2px solid var(--primary-maroon)", textAlign: "right" }}>
                                        <th style={{ padding: "15px" }}>المجلس</th>
                                        <th style={{ padding: "15px" }}>الأستاذة</th>
                                        <th style={{ padding: "15px" }}>التاريخ</th>
                                        <th style={{ padding: "15px" }}>الإجراءات</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {majalis.map((majlis) => (
                                        <tr key={majlis.id} style={{ borderBottom: "1px solid rgba(110, 19, 19, 0.1)" }}>
                                            <td style={{ padding: "15px", fontWeight: "bold" }}>{majlis.title}</td>
                                            <td style={{ padding: "15px" }}>{majlis.professor}</td>
                                            <td style={{ padding: "15px" }}>{majlis.session_date}</td>
                                            <td style={{ padding: "15px", display: "flex", gap: "10px" }}>
                                                <button onClick={() => { setCurrentMajlis(majlis); setIsMajlisModalOpen(true); }} style={{ color: "var(--accent-gold)", cursor: "pointer", background: "none", border: "none" }}>
                                                    <Edit2 size={20} />
                                                </button>
                                                <button onClick={() => handleDeleteMajlis(majlis.id)} style={{ color: "#ff4d4d", cursor: "pointer", background: "none", border: "none" }}>
                                                    <Trash2 size={20} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </>
            )}

            {/* Program Modal */}
            {isProgramModalOpen && (
                <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
                    <div className="glass-card" style={{ background: "#fff", width: "100%", maxWidth: "500px", padding: "40px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
                            <h2 style={{ color: "var(--primary-maroon)" }}>{currentProgram.id ? 'تعديل البرنامج' : 'إضافة برنامج جديد'}</h2>
                            <button onClick={() => setIsProgramModalOpen(false)} style={{ background: "none", border: "none", cursor: "pointer" }}><X size={24} /></button>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                            <label>عنوان البرنامج</label>
                            <input type="text" value={currentProgram.title} onChange={(e) => setCurrentProgram({ ...currentProgram, title: e.target.value })} style={{ padding: "8px", border: "1px solid #ddd", borderRadius: "5px" }} />
                            <label>الوصف</label>
                            <textarea value={currentProgram.description} onChange={(e) => setCurrentProgram({ ...currentProgram, description: e.target.value })} style={{ padding: "8px", border: "1px solid #ddd", borderRadius: "5px", minHeight: "80px" }} />
                            <label>صورة البرنامج (اختياري)</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={async (e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                        const url = await uploadImage(file);
                                        if (url) setCurrentProgram({ ...currentProgram, image_url: url });
                                    }
                                }}
                                style={{ padding: "8px", border: "1px solid #ddd", borderRadius: "5px" }}
                            />
                            {currentProgram.image_url && (
                                <div style={{ marginTop: "10px" }}>
                                    <img src={currentProgram.image_url} alt="Preview" style={{ width: "100%", maxHeight: "150px", objectFit: "cover", borderRadius: "8px" }} />
                                    <div style={{ fontSize: "0.8rem", color: "green", marginTop: "5px" }}>✅ جاهز للحفظ</div>
                                </div>
                            )}
                            {uploading && <div style={{ fontSize: "0.8rem", color: "orange" }}>⏳ جاري الرفع...</div>}
                            <label>لون التنسيق</label>
                            <input type="color" value={currentProgram.theme_color} onChange={(e) => setCurrentProgram({ ...currentProgram, theme_color: e.target.value })} style={{ width: "100%", height: "40px", border: "none" }} />
                            <button
                                onClick={handleSaveProgram}
                                className="premium-btn"
                                style={{ marginTop: "15px", opacity: uploading ? 0.5 : 1 }}
                                disabled={uploading}
                            >
                                {uploading ? 'جاري الرفع...' : 'حفظ'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Majlis Modal */}
            {isMajlisModalOpen && (
                <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
                    <div className="glass-card" style={{ background: "#fff", width: "100%", maxWidth: "600px", padding: "40px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
                            <h2 style={{ color: "var(--primary-maroon)" }}>{currentMajlis.id ? 'تعديل المجلس' : 'إضافة مجلس جديد'}</h2>
                            <button onClick={() => setIsMajlisModalOpen(false)} style={{ background: "none", border: "none", cursor: "pointer" }}><X size={24} /></button>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
                            <div style={{ display: "flex", flexDirection: "column", gap: "5px", gridColumn: "1 / -1" }}>
                                <label>عنوان المجلس</label>
                                <input type="text" value={currentMajlis.title} onChange={(e) => setCurrentMajlis({ ...currentMajlis, title: e.target.value })} style={{ padding: "8px", border: "1px solid #ddd", borderRadius: "5px" }} />
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "5px", gridColumn: "1 / -1" }}>
                                <label>الوصف</label>
                                <textarea value={currentMajlis.description} onChange={(e) => setCurrentMajlis({ ...currentMajlis, description: e.target.value })} style={{ padding: "8px", border: "1px solid #ddd", borderRadius: "5px" }} />
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                                <label>اسم مقدم المجلس</label>
                                <input type="text" value={currentMajlis.professor} onChange={(e) => setCurrentMajlis({ ...currentMajlis, professor: e.target.value })} style={{ padding: "8px", border: "1px solid #ddd", borderRadius: "5px" }} />
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                                <label>التاريخ</label>
                                <input type="date" value={currentMajlis.session_date} onChange={(e) => setCurrentMajlis({ ...currentMajlis, session_date: e.target.value })} style={{ padding: "8px", border: "1px solid #ddd", borderRadius: "5px" }} />
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "5px", gridColumn: "1 / -1" }}>
                                <label>معلومات عن المقدم (اختياري)</label>
                                <textarea value={currentMajlis.professor_info} onChange={(e) => setCurrentMajlis({ ...currentMajlis, professor_info: e.target.value })} style={{ padding: "8px", border: "1px solid #ddd", borderRadius: "5px", minHeight: "60px" }} />
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "5px", gridColumn: "1 / -1" }}>
                                <label>رابط اللقاء / التسجيل (اختياري)</label>
                                <input type="text" value={currentMajlis.registration_url} onChange={(e) => setCurrentMajlis({ ...currentMajlis, registration_url: e.target.value })} style={{ padding: "8px", border: "1px solid #ddd", borderRadius: "5px" }} />
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "5px", gridColumn: "1 / -1" }}>
                                <label>صورة المجلس (اختياري)</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={async (e) => {
                                        const file = e.target.files?.[0];
                                        if (file) {
                                            const url = await uploadImage(file);
                                            if (url) setCurrentMajlis({ ...currentMajlis, image_url: url });
                                        }
                                    }}
                                    style={{ padding: "8px", border: "1px solid #ddd", borderRadius: "5px" }}
                                />
                                {currentMajlis.image_url && (
                                    <div style={{ marginTop: "10px" }}>
                                        <img src={currentMajlis.image_url} alt="Preview" style={{ width: "100%", maxHeight: "150px", objectFit: "cover", borderRadius: "8px" }} />
                                        <div style={{ fontSize: "0.8rem", color: "green", marginTop: "5px" }}>✅ جاهز للحفظ</div>
                                    </div>
                                )}
                                {uploading && <div style={{ fontSize: "0.8rem", color: "orange" }}>⏳ جاري الرفع...</div>}
                            </div>
                            <button
                                onClick={handleSaveMajlis}
                                className="premium-btn"
                                style={{ gridColumn: "1 / -1", marginTop: "10px", opacity: uploading ? 0.5 : 1 }}
                                disabled={uploading}
                            >
                                {uploading ? 'جاري الرفع...' : 'حفظ المجلس'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}
