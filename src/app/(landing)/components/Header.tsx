import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import { Type } from "lucide-react";
import Link from "next/link";

export default async function Header() {
    const session = await auth();
    console.log(session?.user?.image);
    return (
        <header className="sticky top-0 z-50 w-full border-b border-gray-900 bg-black/80 backdrop-blur supports-[backdrop-filter]:bg-black/50">
            <div className="container mx-auto flex h-14 max-w-screen-2xl items-center justify-between px-4 md:px-6">
                <div className="flex items-center gap-2">
                    <Type className="h-6 w-6 text-indigo-400" />
                    <span className="font-bold text-lg text-white">TypeRacerX</span>
                </div>
                <nav className="flex items-center gap-2 text-slate-300">
                    <Link href="/leaderboard">
                        <Button variant="ghost">Leaderboard</Button>
                    </Link>

                    {session ? (
                        <img
                            src={session.user?.image ?? undefined}
                            alt="User Avatar"
                            className="h-8 w-8 rounded-full"
                        />
                    ) : (
                        <Link href="/signin">
                            <Button variant="ghost">Login</Button>
                        </Link>
                    )}
                </nav>
            </div>
        </header>
    );
}
