interface DataTableProps {
    headers: string[];
    rows: string[][];
}

export default function DataTable({ headers, rows }: DataTableProps) {
    return (
        <div className="my-8 rounded-lg shadow-md overflow-hidden border border-stone-200">
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-burgundy text-white">
                            {headers.map((header, i) => (
                                <th
                                    key={i}
                                    className="px-4 py-3 text-sm font-display font-semibold tracking-wide"
                                >
                                    {header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="text-sm leading-relaxed">
                        {rows.map((row, i) => (
                            <tr
                                key={i}
                                className={`border-b border-stone-200 ${i % 2 === 0 ? "bg-white" : "bg-stone-50"
                                    } hover:bg-parchment-dark/50 transition-colors`}
                            >
                                {row.map((cell, j) => (
                                    <td key={j} className="px-4 py-3 text-navy/90">
                                        {cell}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
