"use client";


import { useMemo, useState } from "react";
import { Search, Users } from "lucide-react";
import { PageHeader } from "@/components/ui";
import PlayerMiniCard from "@/components/playerMiniCard";

type Player = {
    id: string;
    name: string;
    position: string;
    rating: number;
    commune: string;
    avatar?: string | null;
};

type RolFilter = "Todos" | "Arquero" | "Defensa" | "Medio" | "Delantero";

const MOCK_PLAYERS: Player[] = [
    { id: "1", name: "Matías Rojas", position: "MC", rating: 82, commune: "Ñuñoa", avatar: null },
    { id: "2", name: "Diego Sánchez", position: "ARQ", rating: 78, commune: "Las Condes", avatar: null },
    { id: "3", name: "Tomás Vergara", position: "DC", rating: 85, commune: "Providencia", avatar: null },
    { id: "4", name: "Sebastián Mora", position: "DFC", rating: 74, commune: "La Florida", avatar: null },
    { id: "5", name: "Nicolás Fuentes", position: "ED", rating: 80, commune: "Maipú", avatar: null },
    { id: "6", name: "Felipe Araya", position: "MCD", rating: 77, commune: "Ñuñoa", avatar: null },
    { id: "7", name: "Andrés Pizarro", position: "LD", rating: 71, commune: "Puente Alto", avatar: null },
    { id: "8", name: "Ignacio Castro", position: "MCO", rating: 88, commune: "Providencia", avatar: null },
    { id: "9", name: "Cristóbal Reyes", position: "DEL", rating: 83, commune: "Santiago", avatar: null },
    { id: "10", name: "Joaquín Muñoz", position: "LI", rating: 76, commune: "La Reina", avatar: null },
];

const GOALKEEPER_POSITIONS = ["ARQ", "GK", "POR"];
const DEFENDER_POSITIONS = ["LD", "LI", "DFC", "DEF", "CB", "LB", "RB"];
const MIDFIELDER_POSITIONS = ["MC", "MCD", "MCO", "MED", "CM", "CDM", "CAM"];
const FORWARD_POSITIONS = ["DC", "ED", "EI", "DEL", "ST", "LW", "RW"];

function getRole(position: string): RolFilter {
    if (GOALKEEPER_POSITIONS.includes(position)) return "Arquero";
    if (DEFENDER_POSITIONS.includes(position)) return "Defensa";
    if (MIDFIELDER_POSITIONS.includes(position)) return "Medio";
    if (FORWARD_POSITIONS.includes(position)) return "Delantero";
    return "Todos";
}

const PILL_COLORS: Record<RolFilter, { active: string; glow: string }> = {
    Todos: { active: "#ffffff", glow: "rgba(255,255,255,0.2)" },
    Arquero: { active: "#ff8a2b", glow: "rgba(255,138,43,0.3)" },
    Defensa: { active: "#39c8ff", glow: "rgba(57,200,255,0.3)" },
    Medio: { active: "#9dff00", glow: "rgba(157,255,0,0.3)" },
    Delantero: { active: "#ff3b3b", glow: "rgba(255,59,59,0.3)" },
};

const ROL_OPTIONS: RolFilter[] = ["Todos", "Arquero", "Defensa", "Medio", "Delantero"];

export default function JugadoresPage() {
    const [search, setSearch] = useState("");
    const [activeRol, setActiveRol] = useState<RolFilter>("Todos");

    const filteredPlayers = useMemo(() => {
        return MOCK_PLAYERS.filter((player) => {
            const matchesSearch = player.name
                .toLowerCase()
                .includes(search.toLowerCase());
            const matchesRol =
                activeRol === "Todos" || getRole(player.position) === activeRol;
            return matchesSearch && matchesRol;
        });
    }, [search, activeRol]);

    return (
        <main className="min-h-screen bg-[#010101] px-4 py-6 sm:px-6">
            <PageHeader />

            <div className="mt-6">
                <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#333]" />
                    <input
                        type="text"
                        placeholder="Buscar jugador..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full rounded-lg bg-[#d9d9d9] py-2 pl-9 pr-4 text-sm text-[#333] placeholder-[#333]/60 outline-none focus:ring-2 focus:ring-white/20"
                    />
                </div>

                <div className="mb-4 flex flex-wrap gap-2">
                    {ROL_OPTIONS.map((rol) => {
                        const isActive = activeRol === rol;
                        const colors = PILL_COLORS[rol];
                        return (
                            <button
                                key={rol}
                                onClick={() => setActiveRol(rol)}
                                className="rounded-full px-4 py-1.5 text-xs font-bold transition-all duration-200"
                                style={
                                    isActive
                                        ? {
                                            backgroundColor: colors.active,
                                            color: "#010101",
                                            boxShadow: `0 0 10px ${colors.glow}`,
                                            transform: "scale(1.06)",
                                        }
                                        : {
                                            backgroundColor: "rgba(255,255,255,0.08)",
                                            color: "rgba(255,255,255,0.5)",
                                        }
                                }
                            >
                                {rol}
                            </button>
                        );
                    })}
                </div>

                <p className="mb-4 text-xs text-white/40">
                    Mostrando {filteredPlayers.length} de {MOCK_PLAYERS.length} jugadores
                </p>
                {filteredPlayers.length > 0 ? (
                    <div className="space-y-2">
                        {filteredPlayers.map((player) => (
                            <PlayerMiniCard
                                key={player.id}
                                name={player.name}
                                position={player.position}
                                rating={player.rating}
                                commune={player.commune}
                                avatar={player.avatar}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center gap-3 py-16 text-center">
                        <Users className="h-10 w-10 text-white/20" />
                        <p className="text-sm font-medium text-white/40">
                            No se encontraron jugadores
                        </p>
                        <p className="text-xs text-white/25">
                            Intenta con otro nombre o posición
                        </p>
                    </div>
                )}
            </div>
        </main>
    );
}