"use client";
import { Cross } from "lucide-react";

export default function HeroSection() {
    return (
        <header className="relative overflow-hidden bg-gradient-to-b from-burgundy to-burgundy-light py-20 md:py-28 text-center">
            {/* Background cross watermark */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.06] pointer-events-none">
                <Cross className="w-[500px] h-[500px] text-white" strokeWidth={0.5} />
            </div>

            {/* Gold top ornament */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />

            <div className="relative z-10 max-w-4xl mx-auto px-6">
                {/* IHS monogram */}
                <div className="mb-6 flex items-center justify-center gap-3">
                    <span className="block w-16 h-px bg-gold/60" />
                    <span className="font-display text-gold text-2xl tracking-[0.3em] font-semibold">
                        ✝ IHS ✝
                    </span>
                    <span className="block w-16 h-px bg-gold/60" />
                </div>

                <h1 className="font-display text-3xl md:text-5xl font-bold text-white leading-tight mb-6">
                    Lòng Sùng Kính Thánh Tâm Chúa Giêsu
                    <br />
                    <span className="text-gold-light text-2xl md:text-3xl font-medium mt-2 block">
                        Trong Truyền Thống Và Linh Đạo Dòng Tên
                    </span>
                </h1>

                <p className="text-parchment/80 text-base md:text-lg max-w-2xl mx-auto leading-relaxed italic">
                    Một Khảo Cứu Toàn Diện Về Lịch Sử, Thần Học Và Sứ Mạng Hiện Đại
                </p>

                {/* Bottom ornament */}
                <div className="mt-8 flex items-center justify-center gap-2">
                    <span className="block w-12 h-px bg-gold/40" />
                    <span className="text-gold text-sm">◆</span>
                    <span className="block w-20 h-px bg-gold/60" />
                    <span className="text-gold text-lg">✦</span>
                    <span className="block w-20 h-px bg-gold/60" />
                    <span className="text-gold text-sm">◆</span>
                    <span className="block w-12 h-px bg-gold/40" />
                </div>
            </div>

            {/* Gold bottom ornament */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
        </header>
    );
}
