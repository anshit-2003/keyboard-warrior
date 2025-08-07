import Footer from "./components/Footer";
import Graph from "./components/Graph";
import Header from "./components/Header";
import Leaderboard from "./components/Leaderboard";
import MovingBorderButton from "./components/MovingBorderButton";
import { MacbookScroll } from "@/components/ui/macbook-scroll";
export default function page() {
    return (
        <>
            <Header />
            <main className="flex-1">
                <section className="w-full pt-20 md:pt-32 lg:pt-40 xl:pt-48 text-center">
                    <div className="container mx-auto  px-4 md:px-6">
                        <div className="">
                            <div className="flex w-full flex-col justify-center items-center space-y-4">
                                <div className="space-y-4">
                                    <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
                                        The Ultimate Typing Arena
                                    </h1>
                                    <p className="max-w-[600px] mx-auto text-gray-300 md:text-xl">
                                        Challenge yourself, track your progress,
                                        and become a typing legend. Ready to
                                        test your speed?
                                    </p>
                                </div>
                                <div className="w-full max-w-sm mx-auto flex flex-col sm:flex-row items-center justify-center gap-4 py-4">
                                    <MovingBorderButton>
                                        Start Playing
                                    </MovingBorderButton>
                                    <MovingBorderButton>
                                        Signup
                                    </MovingBorderButton>
                                </div>
                            </div>
                            <div className="mt-12"></div>
                        </div>
                    </div>
                </section>
                <section
                    id="features"
                    className="w-full py-12 md:py-24 lg:py-32 bg-gray-950/40">
                    <div className="container px-4 md:px-6 mx-auto">
                        <div className="flex flex-col items-center justify-center space-y-4 text-center">
                            <div className="space-y-2">
                                <div className="inline-block rounded-lg mb-4 bg-slate-800 px-3 py-1 text-sm text-indigo-400">
                                    Key Features
                                </div>
                                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-white">
                                    Track Your Typing Journey
                                </h2>
                                <p className="max-w-[900px] text-gray-300 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                                    Our detailed analytics help you identify
                                    weaknesses and visualize your improvement
                                    over time. See your Words Per Minute (WPM)
                                    and accuracy soar.
                                </p>
                            </div>
                        </div>
                        <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
                            <div className="flex flex-col justify-center space-y-4">
                                <ul className="grid gap-6">
                                    <li>
                                        <div className="grid gap-1">
                                            <h3 className="text-xl font-bold text-slate-100">
                                                Real-time Feedback
                                            </h3>
                                            <p className="text-gray-400">
                                                Instantly see your WPM,
                                                accuracy, and errors as you
                                                type.
                                            </p>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="grid gap-1">
                                            <h3 className="text-xl font-bold text-slate-100">
                                                Historical Performance
                                            </h3>
                                            <p className="text-gray-400">
                                                Log every game and watch your
                                                stats improve with beautiful
                                                charts.
                                            </p>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="grid gap-1">
                                            <h3 className="text-xl font-bold text-slate-100">
                                                Compete with Friends
                                            </h3>
                                            <p className="text-gray-400">
                                                Climb the leaderboards and prove
                                                you're the fastest typist.
                                            </p>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                            <Graph />
                        </div>
                    </div>
                </section>
                <Leaderboard />
            </main>
            <Footer />
        </>
    );
}
