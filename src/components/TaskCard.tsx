interface TaskCardProps {
    id: string;
    title: string;
    columnId: string;
    onDragStart: (e: React.DragEvent<HTMLDivElement>, taskId: string, colId: string) => void;
}

export function TaskCard({ id, title, columnId, onDragStart }: TaskCardProps) {
    return (
        <div
            draggable
            onDragStart={(e) => onDragStart(e, id, columnId)}
            className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm hover:shadow transition cursor-move select-none"
        >
            <p className="text-sm text-gray-700">{title}</p>
        </div>

    );
}
