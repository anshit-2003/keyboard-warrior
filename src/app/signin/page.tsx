import { signIn, auth } from "@/lib/auth";
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { redirect } from "next/navigation";

const GoogleIcon = (props) => (
    <svg
        role="img"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        {...props}>
        <path
            fill="currentColor"
            d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.02 1.02-2.62 1.9-4.63 1.9-3.87 0-7-3.13-7-7s3.13-7 7-7c2.25 0 3.67.9 4.5 1.7l2.48-2.48C18.48 2.44 15.92 1 12.48 1 5.88 1 1 5.88 1 12.48s4.88 11.48 11.48 11.48c6.48 0 11.28-4.44 11.28-11.28 0-.79-.07-1.55-.2-2.28H12.48z"
        />
    </svg>
);

const GithubIcon = (props) => (
    <svg
        role="img"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        {...props}>
        <path
            fill="currentColor"
            d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.072 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
        />
    </svg>
);

export default async function SignInPage() {
    const session = await auth();
    if (session) redirect("/dashboard");
    return (
        <div className="relative min-h-screen w-full bg-black text-slate-50 overflow-hidden">
            <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(99,102,241,0.2),rgba(255,255,255,0))]"></div>

            <div className="relative z-10 grid md:grid-cols-2 min-h-screen">
                <div className="hidden md:flex flex-col items-start justify-center p-12 lg:p-16">
                    <h1 className="text-4xl lg:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
                        Welcome to the Arena,
                        <br />
                        Typist.
                    </h1>
                    <p className="mt-4 text-lg text-gray-400 max-w-md">
                        Your keyboard awaits. Sign in to continue your journey
                        to the top of the leaderboards and sharpen your skills.
                    </p>
                </div>

                <div className="flex items-center justify-center p-4">
                    <Card className="w-full max-w-md bg-slate-950/70 border-gray-800 shadow-2xl shadow-indigo-500/10 backdrop-blur-sm">
                        <CardHeader className="text-center">
                            <CardTitle className="text-3xl font-bold text-white">
                                Join the Arena
                            </CardTitle>
                            <CardDescription className="text-gray-400 pt-2">
                                Sign in with your favorite provider to start
                                tracking your progress.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-col gap-4 mt-4">
                                {/* Google Sign-In Button */}
                                <form
                                    action={async () => {
                                        "use server";
                                        await signIn("google");
                                    }}>
                                    <button className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-slate-800 px-4 py-3 text-lg font-semibold text-white transition-colors hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900">
                                        <GoogleIcon className="h-6 w-6" />
                                        <span>Sign in with Google</span>
                                    </button>
                                </form>

                                {/* GitHub Sign-In Button */}
                                <form
                                    action={async () => {
                                        "use server";
                                        signIn("github");
                                    }}>
                                    <button className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-slate-800 px-4 py-3 text-lg font-semibold text-white transition-colors hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900">
                                        <GithubIcon className="h-6 w-6" />
                                        <span>Sign in with GitHub</span>
                                    </button>
                                </form>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
