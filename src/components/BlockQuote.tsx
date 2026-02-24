interface BlockQuoteProps {
    children: React.ReactNode;
    attribution?: string;
}

export default function BlockQuote({ children, attribution }: BlockQuoteProps) {
    return (
        <blockquote className="my-6 border-l-4 border-burgundy bg-parchment-dark/60 rounded-r-lg p-5 md:p-6">
            <div className="italic text-navy/90 text-base md:text-lg leading-relaxed">
                {children}
            </div>
            {attribution && (
                <footer className="mt-3 text-sm text-burgundy font-semibold not-italic">
                    — {attribution}
                </footer>
            )}
        </blockquote>
    );
}
