"use client";

import { useState, useEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import "./rouba-home.css";

const IG = "https://www.instagram.com/rouba.enoufous/";
const TG = "https://t.me/roubaenoufous";
const ASK = "يُعلَن عبر حسابات رُبى النفوس";

interface Track {
  id: number;
  name: string;
  short: string;
  d: string;
  t: string;
}

interface ActivityItem {
  id: string;
  big?: 1;
  t: number[];
  n: string;
  ed?: string;
  art?: "gate" | "near" | "camp" | "ten" | "lace" | "olive";
  img?: string;
  poster?: 1;
  c?: string;
  s?: string;
  d: string;
  by?: string;
  day?: string;
  h?: string;
  when?: string;
  place?: string;
  f?: string;
  vol?: 1;
}

const TRACKS: Track[] = [
  {
    id: 1,
    name: "مسار إيماني تزكوي",
    short: "إيماني تزكوي",
    d: "عنايةٌ بالقلب قبل كل شيء: لقاءاتٌ ومواسم تُعين الطالبة على تزكية نفسها، وتجديد صلتها بربّها وسط زحام الدراسة.",
    t: "تزكية النفس، مواسم الطاعة، الصحبة الصالحة",
  },
  {
    id: 2,
    name: "مسار تدبر القرآن الكريم",
    short: "تدبر القرآن",
    d: "صحبةٌ للقرآن تتجاوز التلاوة إلى الفهم والعمل، فتقف الطالبة عند الآية وتسأل: ماذا تغيّر فيّ؟",
    t: "تدبّر الآيات، صحبة القرآن في رمضان",
  },
  {
    id: 3,
    name: "مسار علمي ثقافي",
    short: "علمي ثقافي",
    d: "أسئلة الجامعة والعصر على طاولة النقاش، من التفكير الناقد إلى أدوات البحث، ليكون وعي الطالبة على قدر علمها.",
    t: "التفكير الناقد، الصحة النفسية، مهارات الدراسة والبحث",
  },
  {
    id: 4,
    name: "مسار الأنشطة التكميلية",
    short: "الأنشطة التكميلية",
    d: "ما تتعلّمه اليد ويألفه القلب: ورشاتٌ ومبادراتٌ ولقاءاتٌ ودّية تُكمل ما بدأته المجالس.",
    t: "الأشغال اليدوية، العمل الإنساني، اللغات",
  },
];

const ITEMS: ActivityItem[] = [
  {
    id: "atabat",
    big: 1,
    t: [3],
    n: "على عتبات الجامعة",
    ed: "النسخة الثانية",
    art: "gate",
    img: "/images/ig/atabat.jpg",
    poster: 1,
    c: "a-mar",
    s: "لقاءٌ توجيهيّ للطالبات الجديدات في جامعة الجزائر 1.",
    d: "أولى الخطوات في الجامعة أسهل حين تسبقكِ إليها أخوات. لقاءٌ توجيهيّ للطالبات الجديدات في جامعة الجزائر 1، في نسخته الثانية.",
    place: "جامعة الجزائر 1",
  },
  {
    id: "zulfa",
    big: 1,
    t: [1],
    n: "زُلفى 2",
    art: "near",
    c: "a-gold",
    s: "لقاءاتٌ إيمانية تزكوية موسمية.",
    d: "الزُّلفى هي القُربى. لقاءاتٌ موسمية في التزكية، تعود في نسختها الثانية لمن أرادت أن تقترب.",
  },
  {
    id: "ramadan",
    big: 1,
    t: [1, 2],
    n: "المخيم الرمضاني",
    art: "camp",
    c: "a-pap",
    s: "مخيمٌ قرآنيّ إيمانيّ في شهر رمضان.",
    d: "مخيمٌ يجمع بين صحبة القرآن والتزكية في شهر رمضان، لتعيش الطالبة الشهر مع رفقةٍ تُعينها عليه.",
    when: "شهر رمضان",
  },
  {
    id: "ashr",
    big: 1,
    t: [1],
    n: "ملتقى العَشر",
    art: "ten",
    c: "a-mar",
    s: "ملتقى إيمانيّ مركّز.",
    d: "ملتقى إيمانيّ مركّز، تتفرّغ فيه الطالبة لقلبها وتخفّف من شواغلها.",
  },
  {
    id: "crochet",
    big: 1,
    t: [4],
    n: "فنّ الكروشيه 2",
    art: "lace",
    img: "/images/p76_crochet_workshop_hd.png",
    c: "a-gold",
    s: "ورشةٌ تطبيقية مع بسمة ساري، في مكتبة الكلية المركزية.",
    d: "ورشةٌ تطبيقية تتعلّمين فيها فنّ الكروشيه غرزةً غرزة، في نسختها الثانية.",
    by: "بسمة ساري",
    when: "10:00 صباحًا",
    place: "مكتبة الكلية المركزية، جامعة الجزائر 1",
    f: "حضوريًّا",
  },
  {
    id: "visit",
    big: 1,
    t: [4],
    n: "زيارة المرضى",
    art: "olive",
    c: "a-olive",
    s: "مبادرةٌ إنسانية لزيارة المرضى في المستشفى.",
    d: "مبادرةٌ إنسانية نزور فيها المرضى في المستشفى، نواسيهم وندعو لهم.",
    f: "حضوريًّا",
    vol: 1,
  },
  {
    id: "psy",
    t: [3],
    n: "الصحة النفسية للطالبة من منظور إسلامي",
    img: "/images/ig/psy.jpg",
    poster: 1,
    by: "أمينة طالب",
    day: "الثلاثاء",
    h: "7:30 مساءً",
    d: "لقاءٌ حول الصحة النفسية للطالبة، من منظورٍ إسلاميّ.",
  },
  {
    id: "crit",
    t: [3],
    n: "التفكير الناقد في مواجهة الموجات الفكرية",
    img: "/images/ig/crit.jpg",
    poster: 1,
    by: "بثينة طهراوي",
    day: "الأحد",
    h: "7:30 مساءً",
    d: "لقاءٌ حول التفكير الناقد، وكيف تواجه به الطالبة الموجات الفكرية من حولها.",
  },
  {
    id: "cross",
    t: [1, 3],
    n: "الطالبة المسلمة في مفترق الطرق",
    img: "/images/ig/cross.jpg",
    poster: 1,
    by: "خولة زركوق",
    day: "السبت",
    h: "7:30 مساءً",
    d: "لقاءٌ للطالبة المسلمة حين تتعدّد أمامها الطرق ويحين وقت الاختيار.",
  },
  {
    id: "ai",
    t: [3],
    n: "كيف تجعل AI شريكك في الدراسة والبحث؟",
    img: "/images/ig/ai.jpg",
    poster: 1,
    by: "أيوب ساري",
    day: "الخميس",
    h: "7:30 مساءً",
    d: "لقاءٌ حول الاستعانة بالذكاء الاصطناعي شريكًا في الدراسة والبحث.",
  },
  {
    id: "self",
    t: [3],
    n: "مناهج الجامعة أم التعلم الذاتي؟",
    img: "/images/ig/self.jpg",
    poster: 1,
    by: "رمزي كمون",
    day: "الأربعاء",
    h: "7:30 مساءً",
    d: "لقاءٌ يناقش سؤالًا يمرّ بكل طالبة: مناهج الجامعة أم التعلم الذاتي؟",
  },
  {
    id: "wudd",
    t: [4],
    n: "لقاء ودي في رُبى: حصاد الملتقى وفعاليات مختلفة",
    img: "/images/ig/wudd.jpg",
    poster: 1,
    by: "سارة غربي وبسمة ساري",
    day: "لقاء ودي",
    d: "جلسةٌ ودّية نستعرض فيها حصاد الملتقى وفعالياتٍ مختلفة.",
  },
  {
    id: "eng",
    t: [3, 4],
    n: "ورشة تحدث لغة إنجليزية",
    img: "/images/ig/eng.jpg",
    poster: 1,
    by: "الأختين سارة ونهى",
    day: "ورشة",
    d: "ورشةٌ للتدرّب على التحدث باللغة الإنجليزية.",
  },
];

const inTrack = (f: number) => ITEMS.filter((i) => !f || i.t.includes(f));
const fullTitle = (i: ActivityItem) => i.n + (i.ed ? ` (${i.ed})` : "");

function ProceduralArt({ type }: { type: NonNullable<ActivityItem["art"]> }) {
  const rng = (n: number) => Array.from({ length: n }, (_, idx) => idx);
  if (type === "gate") {
    return (
      <svg viewBox="0 0 640 340" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" aria-hidden="true">
        {rng(6).map((i) => {
          const w = 210 - i * 31;
          const top = 26 + i * 30;
          const sh = 176 + i * 11;
          return (
            <path
              key={i}
              d={`M${320 - w} 340V${sh}C${320 - w} ${sh - (sh - top) * 0.62} ${320 - w * 0.42} ${top + (sh - top) * 0.2} 320 ${top}C${320 + w * 0.42} ${top + (sh - top) * 0.2} ${320 + w} ${sh - (sh - top) * 0.62} ${320 + w} ${sh}V340`}
              strokeWidth={i === 5 ? 0 : 1.6}
              fill={i === 5 ? "#E9CA8B" : "none"}
            />
          );
        })}
        {rng(4).map((i) => (
          <path key={`s${i}`} d={`M${262 - i * 38} ${340 - (3 - i) * 13}H${378 + i * 38}`} strokeWidth="2" />
        ))}
      </svg>
    );
  }
  if (type === "near") {
    return (
      <svg viewBox="0 0 640 340" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" aria-hidden="true">
        {rng(41).map((i) => {
          const a = i * 0.37;
          const r = 282 - i * 5.2;
          return (
            <circle
              key={i}
              cx={320 + Math.cos(a) * r}
              cy={172 + Math.sin(a) * r * 0.82}
              r={1.6 + i * 0.1}
              fill="currentColor"
              stroke="none"
            />
          );
        })}
        <circle cx="320" cy="172" r="33" fill="#5B1115" stroke="none" />
        <circle cx="320" cy="172" r="45" opacity=".6" />
      </svg>
    );
  }
  if (type === "camp") {
    return (
      <svg viewBox="0 0 640 340" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" aria-hidden="true">
        <g transform="translate(320 186) scale(.82) translate(-320 -170)">
          <path d="M196 40a84 84 0 1 0 62 134 70 70 0 1 1-62-134Z" fill="#C79A56" stroke="none" />
          <path d="M420 96 214 300H626Z" fill="#5B1115" stroke="none" />
          {rng(9).map((i) => (
            <path key={i} d={`M420 96 ${240 + i * 45} 300`} stroke="#C79A56" strokeWidth="1.2" opacity=".75" />
          ))}
          <path d="M420 170 378 300h84Z" fill="#E9CA8B" stroke="none" />
          <path d="M420 96V66M-300 300H940M-300 312H940" strokeWidth="1.6" />
        </g>
      </svg>
    );
  }
  if (type === "ten") {
    return (
      <svg viewBox="0 0 640 340" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" aria-hidden="true">
        <g transform="translate(320 170) scale(.76) translate(-320 -170)">
          {rng(10).map((i) => (
            <g key={i} transform={`rotate(${i * 36} 320 170)`}>
              <ellipse cx="320" cy="92" rx="37" ry="78" strokeWidth="1.5" />
              <path d="M320 14V-14" />
              <circle cx="320" cy="-24" r="5" fill="currentColor" stroke="none" />
              <path d="M320 122 311 96 320 60 329 96Z" fill="#E9CA8B" stroke="none" />
            </g>
          ))}
          <circle cx="320" cy="170" r="13" fill="#E9CA8B" stroke="none" />
          <circle cx="320" cy="170" r="194" opacity=".5" />
        </g>
      </svg>
    );
  }
  if (type === "lace") {
    return (
      <svg viewBox="0 0 640 340" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" aria-hidden="true">
        {rng(5).map((r) =>
          rng(9).map((c) => {
            const x = c * 84 - (r % 2) * 42;
            const y = 74 + r * 62;
            return (
              <g key={`${r}-${c}`}>
                <path d={`M${x - 42} ${y}C${x - 42} ${y - 72} ${x + 42} ${y - 72} ${x + 42} ${y}`} strokeWidth="2.4" />
              </g>
            );
          })
        )}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 640 340" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" aria-hidden="true">
      <path d="M70 300C210 280 420 230 580 54" strokeWidth="3" />
      {rng(11).map((i) => {
        const u = 0.08 + i * 0.085;
        const v = 1 - u;
        const x = v ** 3 * 70 + 3 * v * v * u * 210 + 3 * v * u * u * 420 + u ** 3 * 580;
        const y = v ** 3 * 300 + 3 * v * v * u * 280 + 3 * v * u * u * 230 + u ** 3 * 54;
        const a = -12 - i * 3.4 + (i % 2 ? 48 : -48);
        return (
          <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a})`}>
            <path d="M0 0C22-21 62-23 96 0 62 21 22 19 0 0Z" fill={i % 3 === 0 ? "#C79A56" : "#E9CA8B"} stroke="none" />
            <path d="M8 0H78" stroke="#4A5D3F" strokeWidth="1.5" />
          </g>
        );
      })}
      <path d="M580 54c14-24 34-34 54-36-6 24-26 40-54 36Z" fill="#E9CA8B" stroke="none" />
    </svg>
  );
}

export default function Home() {
  const [track, setTrack] = useState(1);
  const [panelTrack, setPanelTrack] = useState(1);
  const [panelSwap, setPanelSwap] = useState(false);

  const [filter, setFilter] = useState(0);
  const [displayFilter, setDisplayFilter] = useState(0);
  const [swapOut, setSwapOut] = useState(false);

  const [openItem, setOpenItem] = useState<ActivityItem | null>(null);
  const [scrollProg, setScrollProg] = useState(0);
  const ringsRef = useRef<SVGSVGElement | null>(null);

  const handleSelectTrack = (id: number) => {
    setTrack(id);
    handleFilter(id);
    setPanelSwap(true);
    setTimeout(() => {
      setPanelTrack(id);
      setPanelSwap(false);
    }, 240);
  };

  const handleFilter = (f: number) => {
    if (f === filter) return;
    setFilter(f);
    setSwapOut(true);
    setTimeout(() => {
      setDisplayFilter(f);
      setSwapOut(false);
    }, 200);
  };

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
    );
    document.querySelectorAll(".rouba-home .rv, .rouba-home .head, .rouba-home .door").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    let tick = 0;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onScroll = () => {
      tick = 0;
      const y = window.scrollY;
      const m = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProg(m > 0 ? Math.min(1, y / m) : 0);
      if (ringsRef.current && !calm.matches && y < window.innerHeight * 1.4) {
        ringsRef.current.style.transform = `translateY(${y * 0.13}px)`;
      }
    };
    const handler = () => {
      if (!tick) tick = requestAnimationFrame(onScroll);
    };
    onScroll();
    window.addEventListener("scroll", handler, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", handler);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!openItem) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenItem(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [openItem]);

  const currentTrackObj = TRACKS[panelTrack - 1];
  const trackItems = inTrack(panelTrack);
  const shown = inTrack(displayFilter);
  const bigItems = shown.filter((i) => i.big);
  const sessions = shown.filter((i) => !i.big);
  const pattern = [7, 5, 5, 7, 7, 5];

  return (
    <div className="rouba-home" dir="rtl" lang="ar">
      <a className="skip" href="#main">
        إلى المحتوى
      </a>
      <div className="progress" style={{ transform: `scaleX(${scrollProg})` }} aria-hidden="true" />

      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <symbol id="crest" viewBox="100 65 690 780">
          <path d="M445 72C262 72 110 222 110 405c0 115 62 200 150 275 60 52 130 98 185 158 55-60 125-106 185-158 88-75 150-160 150-275C780 222 628 72 445 72Z" fill="#5B1115" />
          <path d="M260 652c70-18 120-48 170-84 5-60 6-92 4-142h24c3 45 3 75 0 122 90-60 175-88 290-84-22 98-78 160-146 218-52 44-108 78-157 120-49-42-128-92-185-150Z" fill="#E0B361" />
          <path d="M440 246c-34 46-32 104-4 146h16c26-46 24-102-12-146ZM296 324c18 62 70 100 136 102-24-58-76-92-136-102ZM592 352c-66 4-120 38-136 98 62 0 114-36 136-98Z" fill="#E0B361" />
          <path d="M440 152v54M372 176l24 46M509 176l-24 46" stroke="#E0B361" strokeWidth="17" strokeLinecap="round" />
        </symbol>
        <symbol id="arrow" viewBox="0 0 26 14">
          <path d="M25 7H2M8 1 2 7l6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
      </svg>

      <header className="wrap">
        <div className="mast">
          <svg className="crest" viewBox="0 0 69 78" aria-hidden="true">
            <use href="#crest" />
          </svg>
          <div className="brand">
            <b>فرع البنات · رُبى النفوس</b>
            <span>نادي كوانتا العلمي · جامعة الجزائر 1</span>
          </div>
          <div className="cobrand-logos">
            <img className="q-logo" src="/images/quanta-lockup.png" alt="Quanta Science Club" />
            <img className="f-logo" src="/images/logo_faculty_sciences.png" alt="كلية العلوم · جامعة الجزائر 1" />
          </div>
          <nav aria-label="أقسام الصفحة">
            <a href="#tracks">المسارات</a>
            <a href="#acts">الفعاليات</a>
            <a href="#mag">المجلة</a>
            <a href="#vol">التطوع</a>
            <Link href="/programs">برامجنا</Link>
          </nav>
        </div>
        <div className="rule">
          <i />
        </div>
      </header>

      <main id="main">
        <div className="wrap">
          <div className="hero">
            <p className="ask">ما هو؟</p>
            <h1>
              <span>رُبى</span> <span>النفوس</span>
            </h1>
            <div className="emblem" aria-hidden="true">
              <svg ref={ringsRef} className="rings" viewBox="0 0 1000 1000" fill="none" stroke="#C79A56">
                <g className="r3">
                  <circle cx="500" cy="500" r="330" opacity=".55" />
                  <circle cx="500" cy="500" r="482" opacity=".3" />
                </g>
                <g className="r1">
                  <circle cx="500" cy="500" r="200" strokeWidth="1.6" strokeDasharray="4 5" />
                  <circle cx="500" cy="300" r="6" fill="#C79A56" />
                </g>
                <g className="r2">
                  <circle cx="500" cy="500" r="262" opacity=".6" strokeDasharray="1 13" strokeWidth="3" strokeLinecap="round" />
                  <circle cx="685" cy="685" r="5" fill="#5B1115" stroke="none" />
                </g>
              </svg>
              <div className="disc" />
              <svg className="crest" viewBox="0 0 69 78">
                <use href="#crest" />
              </svg>
            </div>
            <p className="lede">
              مشروعٌ إصلاحيٌّ تربويٌّ يُعنى ببناء{" "}
              <strong className="mark">الفتاة المسلمة المتوازنة</strong> إيمانيًا، فكريًا، وعلميًا، لتكون{" "}
              <strong className="mark m2">لَبِنَةً لنهضة الأُمّة</strong>، ومطلعًا لفجرها القادم.
            </p>
          </div>
          <ul className="triad">
            <li style={{ "--i": 0 } as CSSProperties}>إيمانيًا</li>
            <li style={{ "--i": 1 } as CSSProperties}>فكريًا</li>
            <li style={{ "--i": 2 } as CSSProperties}>علميًا</li>
          </ul>
        </div>

        <section id="tracks" className="wrap">
          <div className="tracks on-dark rv">
            <div className="head">
              <h2>مسارات الرُّبى</h2>
            </div>
            <div className="tgrid">
              <div className="tlist" role="tablist" aria-orientation="vertical" aria-label="مسارات الرُّبى">
                <div className="ind" style={{ transform: `translateY(${(track - 1) * 100}%)` }} aria-hidden="true" />
                {TRACKS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={track === t.id}
                    onClick={() => handleSelectTrack(t.id)}
                  >
                    <i>0{t.id}</i>
                    <span>{t.name}</span>
                  </button>
                ))}
              </div>
              <div className={`tpanel ${panelSwap ? "swap" : ""}`} role="tabpanel">
                <p>{currentTrackObj.d}</p>
                <h3>محاور المسار</h3>
                <div className="topics">{currentTrackObj.t}</div>
                <h3>من فعالياته</h3>
                <div className="linked">
                  {trackItems.slice(0, 3).map((item) => (
                    <button key={item.id} type="button" onClick={() => setOpenItem(item)}>
                      {item.n}
                    </button>
                  ))}
                </div>
                <div className="go">
                  <a
                    className="btn b-gold"
                    href="#acts"
                    onClick={() => handleFilter(track)}
                  >
                    كل فعاليات المسار ({trackItems.length})
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="acts" className="wrap">
          <div className="head rv">
            <h2>الفعاليات</h2>
          </div>
          <div className="filter" role="group" aria-label="تصفية الفعاليات حسب المسار">
            {[{ id: 0, short: "الكل" }, ...TRACKS].map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={filter === t.id}
                onClick={() => {
                  handleFilter(t.id);
                  if (t.id) setTrack(t.id);
                }}
              >
                {t.short}
                <sup>{inTrack(t.id).length}</sup>
              </button>
            ))}
          </div>
          <div className={`swapper ${swapOut ? "out" : ""}`}>
            <div className="plates">
              {bigItems.map((i, n) => {
                const solo = n === bigItems.length - 1 && bigItems.length % 2 === 1;
                return (
                  <article
                    key={i.id}
                    className={`plate${solo ? " solo" : ""}`}
                    style={{ "--s": solo ? 12 : pattern[n], "--n": n } as CSSProperties}
                  >
                    <div className={`art ${i.c || "a-mar"}`}>
                      {i.img ? (
                        <img src={i.img} alt={i.n} />
                      ) : (
                        <>
                          {i.art && <ProceduralArt type={i.art} />}
                          <div className="art-announce-dim" aria-hidden="true" />
                          <span className="art-badge">إعلان الفعالية</span>
                          <div className="art-announce" aria-hidden="true">
                            <small>{i.when || i.place || "@rouba.enoufous"}</small>
                            <strong>{i.n}</strong>
                          </div>
                        </>
                      )}
                    </div>
                    <div>
                      <h3>
                        <button type="button" onClick={() => setOpenItem(i)}>
                          {fullTitle(i)}
                        </button>
                      </h3>
                      <p>{i.s}</p>
                      <span className="more" aria-hidden="true">
                        التفاصيل{" "}
                        <svg className="arr" width="26" height="14">
                          <use href="#arrow" />
                        </svg>
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
            <h3 className="sub">لقاءات وجلسات</h3>
            <div className="ledger">
              {sessions.length ? (
                sessions.map((i, n) => (
                  <button
                    key={i.id}
                    type="button"
                    className="row"
                    style={{ "--n": n } as CSSProperties}
                    onClick={() => setOpenItem(i)}
                  >
                    {i.img ? <img className="thumb" src={i.img} alt={i.n} /> : <span />}
                    <span className="day">{i.day}</span>
                    <span className="c">
                      <span className="t">{i.n}</span>
                      <span className="w">مع {i.by}</span>
                    </span>
                    <span className="h">{i.h || ""}</span>
                    <svg className="arr" width="26" height="14" aria-hidden="true">
                      <use href="#arrow" />
                    </svg>
                  </button>
                ))
              ) : (
                <p className="empty">
                  لا جلسات مدرجة في هذا المسار الآن.{" "}
                  <button type="button" onClick={() => handleFilter(0)}>
                    اعرضي كل الجلسات
                  </button>
                </p>
              )}
            </div>
          </div>
        </section>

        <section className="wrap verse">
          <figure className="rv">
            <blockquote>
              <span className="s1">«الأُمُّ مَدرَسَةٌ إذا أعدَدتَها</span>
              <span className="s2">أعدَدتَ شَعباً طَيِّبَ الأعراقِ»</span>
            </blockquote>
            <figcaption>حافظ إبراهيم</figcaption>
          </figure>
        </section>

        <section id="mag" className="wrap mag">
          <div className="rv">
            <h2>
              رُبى النفوس في العدد الأول من مجلة <bdi lang="en">Qscience</bdi>
            </h2>
            <p>مشاركةٌ خاصة بمقال «في مدرسة ابن باديس ومالك بن نبي»، في الصفحات من 76 إلى 78.</p>
            <a className="btn b-mar" href="https://www.quantaclubdz.com/qscience" target="_blank" rel="noopener noreferrer">
              اقرئي المقال في المجلة{" "}
              <svg width="26" height="14" aria-hidden="true">
                <use href="#arrow" />
              </svg>
            </a>
          </div>
          <a
            className="spread rv"
            href="https://www.quantaclubdz.com/qscience"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="صفحات رُبى النفوس في مجلة Qscience العدد الأول"
          >
            <div className="pages-real">
              <img src="/images/spread_pp76_77_hd.png" alt="صفحات رُبى النفوس 76 و77 من العدد الأول لمجلة Qscience" />
            </div>
          </a>
        </section>

        <div id="vol" className="vol on-dark">
          <div className="wrap">
            <div className="tx rv">
              <h2>أبواب التطوع مفتوحة!</h2>
              <p>إن كان في وقتكِ متّسعٌ لعملٍ ينفع، فلكِ بيننا مكان. راسلينا وأخبرينا بما تحبّين المشاركة فيه.</p>
              <a className="btn b-olive" href={TG} target="_blank" rel="noopener noreferrer">
                راسلينا على تيليغرام{" "}
                <svg width="26" height="14" aria-hidden="true">
                  <use href="#arrow" />
                </svg>
              </a>
            </div>
            <div className="door" aria-hidden="true">
              <div className="arch">
                <svg viewBox="0 0 200 230" fill="currentColor">
                  <path d="M96 230c2-50 2-90 0-130h8c2 42 2 82 0 130z" />
                  <path d="M100 104c-24-34-22-66 0-96 22 30 24 62 0 96ZM96 156C50 154 22 130 12 88c44 6 74 28 84 68ZM104 176c8-42 40-64 84-68-12 44-42 66-84 68Z" />
                </svg>
              </div>
              <div className="leaf lr" />
              <div className="leaf ll" />
            </div>
          </div>
        </div>
      </main>

      <footer className="wrap">
        <div className="meta">
          <div>
            <span className="ico" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <circle cx="9" cy="8" r="3.4" />
                <path d="M2.5 19.5c.4-4 3-6 6.5-6s6.1 2 6.5 6M15.5 4.9a3.4 3.4 0 0 1 0 6.3M18 14c2 .8 3.3 2.6 3.5 5.5" />
              </svg>
            </span>
            <p>
              <small>الفئة</small>
              <span>فئة الفتيات الجامعيات</span>
            </p>
          </div>
          <div>
            <span className="ico" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 16H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 4h14a1.5 1.5 0 0 1 1.5 1.5V9M7 20h4" />
                <circle cx="17.5" cy="14" r="2.3" />
                <path d="M13.5 21c.2-2.6 1.7-4 4-4s3.8 1.4 4 4" />
              </svg>
            </span>
            <p>
              <small>الصيغة</small>
              <span>حضوريّاً تارةً وإلكترونيّاً تارةً</span>
            </p>
          </div>
          <div>
            <span className="ico" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17" cy="7" r=".9" fill="currentColor" stroke="none" />
              </svg>
            </span>
            <p>
              <small>تابعونا</small>
              <span>
                <a href={IG} target="_blank" rel="noopener noreferrer">
                  <bdi dir="ltr">@rouba.enoufous</bdi>
                </a>
                <i> · </i>
                <a href={TG} target="_blank" rel="noopener noreferrer">
                  <bdi dir="ltr">t.me/roubaenoufous</bdi>
                </a>
              </span>
            </p>
          </div>
        </div>
        <p className="sig">رُبى النفوس، فرع البنات في نادي كوانتا العلمي · جامعة الجزائر 1</p>
      </footer>

      {/* Slide-in Activity Drawer */}
      <div
        className={`rh-backdrop ${openItem ? "on" : ""}`}
        onClick={() => setOpenItem(null)}
        aria-hidden={!openItem}
      />
      <aside
        className={`rh-drawer ${openItem ? "on" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!openItem}
        aria-label={openItem ? fullTitle(openItem) : "تفاصيل الفعالية"}
      >
        <button type="button" className="x" onClick={() => setOpenItem(null)} aria-label="إغلاق">
          <svg width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="m2 2 14 14M16 2 2 16" />
          </svg>
        </button>
        {openItem && (
          <>
            <div className={`art ${openItem.poster ? "poster" : openItem.c || "a-mar"}`}>
              {openItem.img ? (
                <img src={openItem.img} alt={openItem.n} />
              ) : (
                <>
                  <ProceduralArt
                    type={openItem.art || (openItem.t[0] === 1 ? "near" : openItem.t.includes(4) ? "lace" : "gate")}
                  />
                  <div className="art-announce-dim" aria-hidden="true" />
                  <span className="art-badge">بطاقة إعلان · @rouba.enoufous</span>
                  <div className="art-announce" aria-hidden="true">
                    <small>{openItem.day && openItem.h ? `${openItem.day} · ${openItem.h}` : openItem.when || "نادي كوانتا العلمي · جامعة الجزائر 1"}</small>
                    <strong>{fullTitle(openItem)}</strong>
                  </div>
                </>
              )}
            </div>
            <div className="dbody">
              <p className="k">{openItem.big ? "فعالية" : openItem.id === "eng" ? "ورشة" : "لقاء"}</p>
              <h2>{fullTitle(openItem)}</h2>
              <p className="d">{openItem.d}</p>
              <dl>
                <div>
                  <dt>التقديم</dt>
                  <dd>{openItem.by || ASK}</dd>
                </div>
                <div>
                  <dt>الموعد</dt>
                  <dd>{openItem.day && openItem.h ? `${openItem.day}، ${openItem.h}` : openItem.when || ASK}</dd>
                </div>
                <div>
                  <dt>الصيغة</dt>
                  <dd>{openItem.f || "حضوريًّا أو إلكترونيًّا، تُحدَّد مع الإعلان"}</dd>
                </div>
                {openItem.place && (
                  <div>
                    <dt>المكان</dt>
                    <dd>{openItem.place}</dd>
                  </div>
                )}
                <div>
                  <dt>المسار</dt>
                  <dd>{openItem.t.map((tid) => TRACKS[tid - 1].name).join("، ")}</dd>
                </div>
              </dl>
              <div className="cta">
                <a className="btn b-mar" href={openItem.vol ? TG : IG} target="_blank" rel="noopener noreferrer">
                  {openItem.vol ? "شاركي متطوّعةً" : "سجّلي عبر إنستغرام"}
                </a>
                <a className="btn b-line" href={openItem.vol ? IG : TG} target="_blank" rel="noopener noreferrer">
                  {openItem.vol ? "تابعي على إنستغرام" : "اسألي على تيليغرام"}
                </a>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
