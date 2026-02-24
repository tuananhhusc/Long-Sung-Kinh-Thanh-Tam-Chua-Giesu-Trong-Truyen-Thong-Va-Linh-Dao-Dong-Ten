import { Cross } from "lucide-react";

export default function ChapterDivider() {
    return (
        <div className="flex items-center justify-center my-12 md:my-16 gap-3">
            <span className="flex-1 max-w-32 h-px bg-gradient-to-r from-transparent to-gold/50" />
            <span className="text-gold/40 text-xs">◆</span>
            <Cross className="w-5 h-5 text-burgundy/40" strokeWidth={1.5} />
            <span className="text-gold/40 text-xs">◆</span>
            <span className="flex-1 max-w-32 h-px bg-gradient-to-l from-transparent to-gold/50" />
        </div>
    );
}
