'use client';

import { useState } from 'react';
import {
    DndContext,
    DragOverlay,
    MouseSensor,
    TouchSensor,
    useSensor,
    useSensors,
    useDraggable,
    useDroppable,
    type DragEndEvent,
} from '@dnd-kit/core';
import { coffees } from '@/app/data/coffies';

type Coffee = (typeof coffees)[number];

const tiers = ['S', 'A', 'B', 'C', 'D'];
const POOL = 'pool';

function DraggableCoffee({ coffee }: { coffee: Coffee }) {
    const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
        id: coffee.id,
    });

    return (
        <img
            ref={setNodeRef}
            {...listeners}
            {...attributes}
            src={coffee.image}
            alt={coffee.name}
            draggable={false}
            className={`size-24 shrink-0 object-cover select-none touch-manipulation ${
                isDragging ? 'opacity-30' : ''
            }`}
        />
    );
}

function Zone({
                  id,
                  className = '',
                  children,
              }: {
    id: string;
    className?: string;
    children?: React.ReactNode;
}) {
    const { setNodeRef, isOver } = useDroppable({ id });

    return (
        <div
            ref={setNodeRef}
            className={`${className} ${isOver ? 'bg-white/10' : 'bg-black'}`}
        >
            {children}
        </div>
    );
}

export default function TierBoard() {
    const [placement, setPlacement] = useState<Record<string, string>>({});
    const [activeId, setActiveId] = useState<string | null>(null);

    const sensors = useSensors(
        useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
        useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 8 } }),
    );

    const coffeesIn = (zoneId: string) =>
        coffees.filter((c) => (placement[c.id] ?? POOL) === zoneId);

    function handleDragEnd({ active, over }: DragEndEvent) {
        setActiveId(null);
        if (!over) return;
        setPlacement((prev) => ({ ...prev, [String(active.id)]: String(over.id) }));
    }

    const activeCoffee = coffees.find((c) => c.id === activeId);

    return (
        <DndContext
            id="tier-board"
            sensors={sensors}
            onDragStart={({ active }) => setActiveId(String(active.id))}
            onDragEnd={handleDragEnd}
            onDragCancel={() => setActiveId(null)}
        >
            <div className="max-w-5xl mx-auto p-4">
                <div className="grid grid-cols-[6rem_1fr] gap-px bg-white/40">
                    {tiers.map((tier) => (
                        <div key={tier} className="contents">
                            <div className="bg-black flex items-center justify-center text-3xl">
                                {tier}
                            </div>
                            <Zone id={tier} className="min-h-24 flex flex-wrap">
                                {coffeesIn(tier).map((c) => (
                                    <DraggableCoffee key={c.id} coffee={c} />
                                ))}
                            </Zone>
                        </div>
                    ))}
                </div>

                <Zone
                    id={POOL}
                    className="mt-6 min-h-24 flex overflow-x-auto [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.3)_transparent]"
                >
                    {coffeesIn(POOL).map((c) => (
                        <DraggableCoffee key={c.id} coffee={c} />
                    ))}
                </Zone>
            </div>

            <DragOverlay>
                {activeCoffee && (
                    <img
                        src={activeCoffee.image}
                        alt={activeCoffee.name}
                        className="size-24 object-cover"
                    />
                )}
            </DragOverlay>
        </DndContext>
    );
}