import { Button } from "@/components/ui/button";
import { auth, signOut } from "@/lib/auth";
import { Type } from "lucide-react";

export default async function Header() {
    const session = await auth();
    const image = session?.user?.image ?? undefined;
    return (
        <header className="sticky top-0 z-50 w-full border-b border-gray-900 bg-black/80 backdrop-blur supports-[backdrop-filter]:bg-black/50">
            <div className="container mx-auto flex h-14 max-w-screen-2xl items-center justify-between px-4 md:px-6">
                <div className="flex items-center gap-2">
                    <Type className="h-6 w-6 text-indigo-400" />
                    <span className="font-bold text-lg text-white   ">
                        TypeRacerX
                    </span>
                </div>
                <nav className="flex items-center gap-2 text-slate-300">
                    <img
                        src={image}
                        alt="User Avatar"
                        className="h-8 w-8 rounded-full"
                    />
                    <form
                        action={async () => {
                            "use server";
                            await signOut({ redirectTo: "/" });
                        }}>
                        <Button variant={"destructive"}>Sign Out!</Button>
                    </form>
                </nav>
            </div>
        </header>
    );
}
