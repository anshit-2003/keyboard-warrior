import React from "react";
import { Crown, ArrowUp, ArrowDown, ShieldCheck } from "lucide-react";
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
// --- MOCK DATA FOR THE LEADERBOARD ---
const leaderboardData = [
    {
        rank: 1,
        name: "Zephyr",
        wpm: 182,
        accuracy: "99%",
        change: "up",
        avatar: "https://placehold.co/64x64/1f2937/a78bfa?text=Z",
    },
    {
        rank: 2,
        name: "Echo",
        wpm: 175,
        accuracy: "98%",
        change: "down",
        avatar: "https://placehold.co/64x64/1f2937/c0c0c0?text=E",
    },
    {
        rank: 3,
        name: "Glitch",
        wpm: 171,
        accuracy: "100%",
        change: "up",
        avatar: "https://placehold.co/64x64/1f2937/d97706?text=G",
    },
    {
        rank: 4,
        name: "Ronin",
        wpm: 168,
        accuracy: "97%",
        change: null,
        avatar: "https://placehold.co/40x40/1f2937/f9fafb?text=R",
    },
    {
        rank: 5,
        name: "Vortex",
        wpm: 165,
        accuracy: "99%",
        change: "down",
        avatar: "https://placehold.co/40x40/1f2937/f9fafb?text=V",
    },
    {
        rank: 6,
        name: "Cipher",
        wpm: 163,
        accuracy: "96%",
        change: "up",
        avatar: "https://placehold.co/40x40/1f2937/f9fafb?text=C",
    },
    {
        rank: 7,
        name: "Jinx",
        wpm: 159,
        accuracy: "98%",
        change: null,
        avatar: "https://placehold.co/40x40/1f2937/f9fafb?text=J",
    },
];

// --- TOP PLAYER PODIUM CARD ---
const TopPlayerCard = ({ player, rank }) => {
    const styles = {
        1: {
            card: "border-yellow-400/80 bg-gradient-to-t from-yellow-900/40 to-slate-950",
            crown: "text-yellow-400",
            transform: "scale(1.05) -translate-y-4 shadow-yellow-400/20",
            name: "text-yellow-300",
        },
        2: {
            card: "border-gray-400/80 bg-gradient-to-t from-gray-700/30 to-slate-950",
            crown: "text-gray-300",
            transform: "scale(0.95)",
            name: "text-gray-200",
        },
        3: {
            card: "border-amber-600/80 bg-gradient-to-t from-amber-800/30 to-slate-950",
            crown: "text-amber-500",
            transform: "scale(0.95)",
            name: "text-amber-400",
        },
    };

    const currentStyle = styles[rank];

    return (
        <div
            className={`relative flex-1 rounded-xl border p-4 flex flex-col items-center gap-2 transition-all duration-300 ${currentStyle.card} ${currentStyle.transform}`}>
            <Crown
                className={`h-8 w-8 absolute -top-4 ${currentStyle.crown}`}
            />
            <img
                src={player.avatar}
                alt={player.name}
                className="w-20 h-20 rounded-full border-2 border-slate-600 mt-4"
            />
            <h4 className={`text-xl font-bold ${currentStyle.name}`}>
                {player.name}
            </h4>
            <p className="text-3xl font-bold text-white">
                {player.wpm}{" "}
                <span className="text-base font-normal text-slate-400">
                    WPM
                </span>
            </p>
            <div className="flex items-center gap-2 text-slate-400">
                <ShieldCheck className="h-4 w-4 text-green-400" />
                <span>{player.accuracy} Accuracy</span>
            </div>
        </div>
    );
};

// --- LEADERBOARD ROW COMPONENT (For Ranks 4+) ---
const LeaderboardRow = ({ player }) => (
    <div className="flex items-center p-3 rounded-lg transition-colors hover:bg-slate-800/50 border-b border-slate-800 last:border-b-0">
        <div className="w-12 text-center text-lg font-bold text-gray-400">
            {player.rank}
        </div>
        <div className="flex-1 flex items-center gap-4">
            <img
                src={player.avatar}
                alt={player.name}
                className="w-10 h-10 rounded-full"
            />
            <span className="font-medium text-slate-200">{player.name}</span>
        </div>
        <div className="w-32 hidden md:flex text-left text-lg font-semibold text-slate-300 items-center gap-2">
            <span>{player.wpm}</span>
            <div className="w-12 h-2 hidden md:block bg-slate-700 rounded-full overflow-hidden">
                <div
                    className="h-full bg-indigo-500"
                    style={{
                        width: `${Math.min(player.wpm / 1.8, 100)}%`,
                    }}></div>
            </div>
        </div>
        <div className="w-24 pl-3 md:p-0 text-center text-lg text-slate-400">
            {player.accuracy}
        </div>
        <div className="w-16 text-center">
            {player.change === "up" && (
                <ArrowUp className="h-5 w-5 text-green-500 mx-auto" />
            )}
            {player.change === "down" && (
                <ArrowDown className="h-5 w-5 text-red-500 mx-auto" />
            )}
        </div>
    </div>
);

// --- MAIN LEADERBOARD COMPONENT ---
export default function Leaderboard() {
    const topPlayers = leaderboardData.slice(0, 3);
    const otherPlayers = leaderboardData.slice(3);

    // Ensure podium is always Rank 2, Rank 1, Rank 3 for visual hierarchy
    const podiumOrder = [
        topPlayers.find((p) => p.rank === 2),
        topPlayers.find((p) => p.rank === 1),
        topPlayers.find((p) => p.rank === 3),
    ].filter(Boolean); // Filter out undefined if data is incomplete

    return (
        <section className="w-full pb-12 md:pb-24 bg-black">
            <div className="container max-w-4xl mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-white">
                        Weekly Champions
                    </h2>
                    <p className="max-w-[900px] text-gray-400 md:text-xl/relaxed mt-2">
                        The fastest fingers of the week. Do you have what it
                        takes to dethrone them?
                    </p>
                </div>

                {/* Podium for Top 3 */}
                <div className="flex justify-center items-end gap-2 md:gap-4 mb-12 px-4">
                    {podiumOrder.map(
                        (player) =>
                            player && (
                                <TopPlayerCard
                                    key={player.rank}
                                    player={player}
                                    rank={player.rank}
                                />
                            )
                    )}
                </div>

                {/* List for the rest */}
                <Card className="bg-slate-950/70 border-gray-800">
                    <CardContent className="p-2 md:p-4">
                        <div className="flex flex-col">
                            {otherPlayers.map((player) => (
                                <LeaderboardRow
                                    key={player.rank}
                                    player={player}
                                />
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </section>
    );
}
