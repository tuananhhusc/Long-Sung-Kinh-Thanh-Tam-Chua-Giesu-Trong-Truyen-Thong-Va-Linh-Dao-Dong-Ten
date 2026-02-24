"use client";
import { useState, useEffect } from "react";
import { BookOpen, Menu, X } from "lucide-react";

const chapters = [
    { id: "dan-nhap", label: "Dẫn Nhập" },
    { id: "chuong-1", label: "Chương I: Nền Tảng Cội Nguồn" },
    { id: "chuong-2", label: "Chương II: Dấu Ấn Linh Thao" },
    { id: "chuong-3", label: "Chương III: Paray-le-Monial" },
    { id: "chuong-4", label: "Chương IV: Lan Tỏa Toàn Cầu" },
    { id: "chuong-5", label: "Chương V: Munus Suavissimum" },
    { id: "chuong-6", label: "Chương VI: Chuyển Dịch Thần Học" },
    { id: "chuong-7", label: "Chương VII: Tông Đồ Cầu Nguyện" },
    { id: "chuong-8", label: "Chương VIII: Dilexit Nos & Việt Nam" },
    { id: "ket-luan", label: "Kết Luận" },
    { id: "nguon-trich-dan", label: "Nguồn Trích Dẫn" },
];

export default function TableOfContents() {
    const [activeId, setActiveId] = useState("dan-nhap");
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.filter((e) => e.isIntersecting);
                if (visible.length > 0) {
                    setActiveId(visible[0].target.id);
                }
            },
            { rootMargin: "-100px 0px -60% 0px", threshold: 0 }
        );

        chapters.forEach(({ id }) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    const handleClick = (id: string) => {
        setMobileOpen(false);
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    const navContent = (
        <nav className="space-y-1">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-stone-200">
                <BookOpen className="w-4 h-4 text-burgundy" />
                <span className="font-display text-sm font-bold text-navy tracking-wide uppercase">
                    Mục Lục
                </span>
            </div>
            {chapters.map(({ id, label }) => (
                <button
                    key={id}
                    onClick={() => handleClick(id)}
                    className={`block w-full text-left text-sm py-1.5 px-3 rounded-r border-l-2 transition-all duration-200 ${activeId === id
                            ? "toc-active border-l-burgundy"
                            : "border-l-transparent text-stone-500 hover:text-navy hover:border-l-gold/50 hover:bg-stone-50"
                        }`}
                >
                    {label}
                </button>
            ))}
        </nav>
    );

    return (
        <>
            {/* Desktop sidebar */}
            <aside className="hidden lg:block w-64 shrink-0">
                <div className="sticky top-8 max-h-[calc(100vh-4rem)] overflow-y-auto pr-4 py-4">
                    {navContent}
                </div>
            </aside>

            {/* Mobile toggle */}
            <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden fixed bottom-6 right-6 z-50 bg-burgundy text-white p-3 rounded-full shadow-lg hover:bg-burgundy-light transition-colors"
                aria-label="Mục lục"
            >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            {/* Mobile drawer */}
            {mobileOpen && (
                <>
                    <div
                        className="lg:hidden fixed inset-0 bg-black/30 z-40"
                        onClick={() => setMobileOpen(false)}
                    />
                    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white rounded-t-2xl shadow-2xl p-6 max-h-[70vh] overflow-y-auto">
                        {navContent}
                    </div>
                </>
            )}
        </>
    );
}
