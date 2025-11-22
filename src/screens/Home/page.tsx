import { useState } from "react";
import { BoardColumn } from "../../components/BoardColumn";

interface Task {
    id: string;
    title: string;
}

interface HomeProps { }

export function Home({ }: HomeProps) {
    const [columns, setColumns] = useState<Record<string, Task[]>>({
        todo: [
            { id: "1", title: "Criar layout base" },
            { id: "2", title: "Implementar autenticação" },
        ],
        inprogress: [
            { id: "3", title: "Construir dashboard" },
        ],
        done: [
            { id: "4", title: "Setup do projeto" },
        ],
    });

    const handleDragStart = (
        e: React.DragEvent<HTMLDivElement>,
        taskId: string,
        fromColumn: string
    ) => {
        const payload = JSON.stringify({ taskId, fromColumn });
        e.dataTransfer.setData("application/json", payload);
    };

    const handleDrop = (
        e: React.DragEvent<HTMLDivElement>,
        toColumn: string
    ) => {
        e.preventDefault();
        const data = e.dataTransfer.getData("application/json");
        if (!data) return;

        const { taskId, fromColumn } = JSON.parse(data);

        if (fromColumn === toColumn) return;

        setColumns((prev) => {
            const task = prev[fromColumn].find((t) => t.id === taskId);
            if (!task) return prev;

            return {
                ...prev,
                [fromColumn]: prev[fromColumn].filter((t) => t.id !== taskId),
                [toColumn]: [...prev[toColumn], task],
            };
        });
    };

    return (
        <div className="min-h-screen w-full p-8">
            <div className="max-w-6xl mx-auto grid grid-cols-3 gap-6">
                <BoardColumn
                    title="Fazer"
                    columnId="todo"
                    items={columns.todo}
                    onDragStart={handleDragStart}
                    onDrop={handleDrop}
                />

                <BoardColumn
                    title="Em progresso"
                    columnId="inprogress"
                    items={columns.inprogress}
                    onDragStart={handleDragStart}
                    onDrop={handleDrop}
                />

                <BoardColumn
                    title="Feito"
                    columnId="done"
                    items={columns.done}
                    onDragStart={handleDragStart}
                    onDrop={handleDrop}
                />
            </div>
        </div>
    );
}
