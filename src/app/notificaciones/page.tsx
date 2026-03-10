"use client";

import { useEffect, useState } from "react";
import { Mail, Trophy, Users } from "lucide-react";
import { PageHeader } from "@/components/ui";

type NotificationType = "invite" | "result" | "team_request";

type Notification = {
    id: string;
    type: NotificationType;
    title: string;
    body: string;
    time: string;
    read: boolean;
};

const MOCK_NOTIFICATIONS: Notification[] = [
    {
        id: "n1",
        type: "invite",
        title: "Invitación a partido",
        body: "Team Wolves te invitó a jugar el sábado 15 de marzo",
        time: "Hace 2 horas",
        read: false,
    },
    {
        id: "n2",
        type: "result",
        title: "Resultado del partido",
        body: "Tu equipo ganó 3-1 contra Los Halcones",
        time: "Hace 1 día",
        read: false,
    },
    {
        id: "n3",
        type: "team_request",
        title: "Solicitud de equipo",
        body: "Carlos Pérez quiere unirse a tu equipo",
        time: "Hace 3 días",
        read: false,
    },
    {
        id: "n4",
        type: "invite",
        title: "Invitación a partido",
        body: "Partido amistoso el domingo 16 en Cancha Lo Prado",
        time: "Hace 1 hora",
        read: true,
    },
    {
        id: "n5",
        type: "result",
        title: "Resultado del partido",
        body: "Empate 2-2 contra Dragones FC",
        time: "Hace 2 días",
        read: true,
    },
];

const fetchNotifications = (): Promise<Notification[]> =>
    new Promise((resolve) =>
        setTimeout(() => resolve(MOCK_NOTIFICATIONS), 1500)
    );
const NotificationIcon: Record<NotificationType, React.ReactNode> = {
    invite: <Mail className="h-5 w-5" />,
    result: <Trophy className="h-5 w-5" />,
    team_request: <Users className="h-5 w-5" />,
};

function NotificationSkeleton() {
    return (
        <div className="flex animate-pulse items-start gap-4 rounded-lg border border-white/10 bg-black/30 p-4">
            <div className="h-10 w-10 shrink-0 rounded-full bg-white/10" />
            <div className="flex-1 space-y-2">
                <div className="h-4 w-1/3 rounded bg-white/10" />
                <div className="h-3 w-2/3 rounded bg-white/10" />
                <div className="h-3 w-1/4 rounded bg-white/10" />
            </div>
        </div>
    );
}

type NotificationItemProps = {
    notification: Notification;
    onMarkRead: (id: string) => void;
};

function NotificationItem({ notification, onMarkRead }: NotificationItemProps) {
    const { id, type, title, body, time, read } = notification;

    return (
        <div
            className={[
                "flex items-start gap-4 rounded-lg border p-4 transition-all duration-300",
                read
                    ? "border-white/10 bg-black/20"
                    : "border-white/10 bg-black/30 shadow-[0px_0px_10px_rgba(157,255,0,0.15)]",
            ].join(" ")}
        >
            <div
                className={[
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                    read ? "bg-white/10 text-white/40" : "bg-[#9dff00]/20 text-[#9dff00]",
                ].join(" ")}
            >
                {NotificationIcon[type]}
            </div>

            <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                        {!read && (
                            <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#9dff00]" />
                        )}
                        <p className="text-sm font-semibold text-white">{title}</p>
                    </div>
                    <span className="shrink-0 text-xs text-white/40">{time}</span>
                </div>
                <p className="mt-1 text-xs text-white/60">{body}</p>

                <div className="mt-3 flex gap-2">
                    {type === "invite" && (
                        <button
                            onClick={() => onMarkRead(id)}
                            className="rounded px-3 py-1 text-xs font-medium text-[#9dff00] ring-1 ring-[#9dff00]/40 transition hover:bg-[#9dff00]/10"
                        >
                            Ver invitación
                        </button>
                    )}
                    {type === "result" && (
                        <button
                            onClick={() => onMarkRead(id)}
                            className="rounded px-3 py-1 text-xs font-medium text-[#ffe100] ring-1 ring-[#ffe100]/40 transition hover:bg-[#ffe100]/10"
                        >
                            Ver detalle
                        </button>
                    )}
                    {type === "team_request" && (
                        <>
                            <button
                                onClick={() => onMarkRead(id)}
                                className="rounded bg-[#9dff00] px-3 py-1 text-xs font-bold text-black transition hover:bg-[#9dff00]/80"
                            >
                                Aceptar
                            </button>
                            <button
                                onClick={() => onMarkRead(id)}
                                className="rounded px-3 py-1 text-xs font-medium text-white/60 ring-1 ring-white/20 transition hover:bg-white/10"
                            >
                                Rechazar
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function NotificacionesPage() {
    const [status, setStatus] = useState<"loading" | "data" | "error">("loading");
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [errorCode, setErrorCode] = useState<string>("");

    const fetchNotifs = () => {
        fetchNotifications()
            .then((data) => {
                setNotifications(data);
                setStatus("data");
            })
            .catch((err) => {
                setErrorCode(err?.code ?? "UNKNOWN_ERROR");
                setStatus("error");
            });
    };

    const handleRetry = () => {
        setStatus("loading");
        fetchNotifs();
    };

    useEffect(() => {
        fetchNotifs();
    }, []);

    const unreadCount = notifications.filter((n) => !n.read).length;

    const markAllRead = () => {
        setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    };

    const markOneRead = (id: string) => {
        setNotifications((prev) =>
            prev.map((n) => (n.id === id ? { ...n, read: true } : n))
        );
    };

    return (
        <main className="min-h-screen bg-[#010101] px-4 py-6 sm:px-6">
            <PageHeader />

            <div className="mt-6">
                <div className="mb-4 flex items-center justify-between">
                    <h1 className="text-lg font-bold text-white">
                        Notificaciones{unreadCount > 0 ? ` (${unreadCount})` : ""}
                    </h1>
                    {status === "data" && unreadCount > 0 && (
                        <button
                            onClick={markAllRead}
                            className="text-xs font-medium text-white/50 transition hover:text-white"
                        >
                            Marcar todas como leídas
                        </button>
                    )}
                </div>

                {status === "loading" && (
                    <div className="space-y-3">
                        <NotificationSkeleton />
                        <NotificationSkeleton />
                        <NotificationSkeleton />
                    </div>
                )}

                {status === "error" && (
                    <div className="flex flex-col items-center gap-4 rounded-lg border border-red-500/30 bg-red-500/10 p-8 text-center">
                        <p className="text-sm font-semibold text-red-400">
                            Error al cargar las notificaciones
                        </p>
                        {errorCode && (
                            <span className="rounded bg-red-500/20 px-2 py-0.5 font-mono text-xs text-red-300">
                                {errorCode}
                            </span>
                        )}
                        <button
                            onClick={handleRetry}
                            className="rounded bg-red-500 px-4 py-2 text-sm font-bold text-white transition hover:bg-red-400"
                        >
                            Reintentar
                        </button>
                    </div>
                )}

                {status === "data" && (
                    <div className="space-y-3">
                        {notifications.map((notification) => (
                            <NotificationItem
                                key={notification.id}
                                notification={notification}
                                onMarkRead={markOneRead}
                            />
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}