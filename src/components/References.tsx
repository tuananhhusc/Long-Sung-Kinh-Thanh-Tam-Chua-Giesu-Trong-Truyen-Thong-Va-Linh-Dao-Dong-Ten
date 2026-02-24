interface Reference {
    id: number;
    text: string;
    url: string;
}

interface ReferencesProps {
    references: Reference[];
}

export default function References({ references }: ReferencesProps) {
    return (
        <section className="mt-16 pt-10 border-t border-stone-300">
            <h2 className="font-display text-2xl font-bold text-navy mb-8 text-center uppercase tracking-widest">
                Tài Liệu Tham Khảo (APA)
            </h2>
            <div className="space-y-4">
                {references.map((ref) => (
                    <div
                        key={ref.id}
                        id={`ref-${ref.id}`}
                        className="text-stone-800 leading-relaxed scroll-mt-24 pl-8 -indent-8"
                    >
                        <span className="font-semibold text-burgundy mr-2">
                            [{ref.id}]
                        </span>
                        {ref.text}{" "}
                        <span className="inline-block indent-0">
                            Available at: {" "}
                            <a
                                href={ref.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-burgundy/80 hover:text-burgundy underline hover:decoration-2 underline-offset-2 break-all"
                            >
                                {ref.url}
                            </a>
                        </span>
                    </div>
                ))}
            </div>
        </section>
    );
}
