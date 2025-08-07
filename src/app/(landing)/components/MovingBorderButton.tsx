import { Button } from "@/components/ui/moving-border";
import React, { ReactNode } from "react";

export default function MovingBorderButton({
    children,
}: Readonly<{ children: ReactNode }>) {
    return (
        <Button className="bg-slate-800 hover:cursor-pointer hover:bg-slate-900 text-xl font-semibold text-white backdrop-blur-3xl">
            {children}
        </Button>
    );
}
