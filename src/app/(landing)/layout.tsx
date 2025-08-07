import React from "react";

export default function layout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="min-h-screen w-full text-slate-50 font-sans">
            {children}
        </div>
    );
}
