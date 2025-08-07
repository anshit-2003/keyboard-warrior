// middleware.ts

import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export default auth((req) => {
    if (!req.auth) {
        const newUrl = new URL("/signin", req.nextUrl.origin);
        return Response.redirect(newUrl);
    }
    return NextResponse.next();
});
export const config = {
    matcher: ["/dashboard"],
};
