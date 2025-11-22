import { TaskCard } from "./TaskCard";

interface BoardColumnProps {
    title: string;
    columnId: string;
    items: Array<{ id: string; title: string }>;
    onDragStart: (e: React.DragEvent<HTMLDivElement>, taskId: string, columnId: string) => void;
    onDrop: (e: React.DragEvent<HTMLDivElement>, columnId: string) => void;
}

export function BoardColumn({
    title,
    columnId,
    items,
    onDragStart,
    onDrop,
}: BoardColumnProps) {
    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault(); // permite o drop
    };

    return (
        <div
            className="flex-1 bg-gray-50 border border-gray-200 rounded-xl p-4 shadow-sm min-h-[400px]"
            onDragOver={handleDragOver}
            onDrop={(e) => onDrop(e, columnId)}
        >
            <h2 className="font-semibold text-gray-800 mb-4 text-lg">{title}</h2>

            <div
                className="flex-1 bg-gray-50 border border-gray-200 rounded-xl p-4 shadow-sm min-h-[400px]"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => onDrop(e, columnId)}
            >
                {items.map((item) => (
                    <TaskCard
                        key={item.id}
                        id={item.id}
                        title={item.title}
                        columnId={columnId}
                        onDragStart={onDragStart}
                    />
                ))}
            </div>

        </div>
    );
}
