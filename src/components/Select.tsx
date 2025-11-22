import type { JSX } from "react";

interface Option {
    id: string;
    label: string;
}

interface SelectProps {
    selectedOption: string;
    onChange: (optionId: string) => void;
    options: Option[];
    isLoading?: boolean;
}

export function Select({ options, onChange, selectedOption, isLoading }: SelectProps): JSX.Element | null {
    return (
        <select
            className="border bg-white border-gray-300 rounded-xl p-3 mb-4 w-full text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={selectedOption}
            onChange={(e) => onChange(e.target.value)}
        >
            {!isLoading ? options.length > 0 ? options.map((user) => (
                <option key={user.id} value={user.id}>
                    {user.label}
                </option>
            )) : <option key="no-options" value="">
                Sem opções disponíveis
            </option> : <option key="Loading" value="">
                Carregando...
            </option>}
        </select>
    );
}