interface ChapterHeadingProps {
    id: string;
    title: string;
    level?: 2 | 3;
}

export default function ChapterHeading({
    id,
    title,
    level = 2,
}: ChapterHeadingProps) {
    if (level === 3) {
        return (
            <h3
                id={id}
                className="scroll-mt-24 font-display text-xl md:text-2xl font-semibold text-burgundy mt-10 mb-4"
            >
                {title}
            </h3>
        );
    }

    return (
        <div id={id} className="scroll-mt-24 mb-8 mt-2">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-navy leading-snug">
                {title}
            </h2>
            <div className="mt-3 flex items-center gap-2">
                <span className="block w-12 h-0.5 bg-burgundy rounded-full" />
                <span className="block w-6 h-0.5 bg-gold rounded-full" />
                <span className="block w-3 h-0.5 bg-gold/50 rounded-full" />
            </div>
        </div>
    );
}
