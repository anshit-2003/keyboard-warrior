"use client";

import React, { useState, useEffect, useRef } from "react";
import { RefreshCw, BarChart2, Twitter, Download } from "lucide-react";
import { toPng } from "html-to-image";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";
import { redirect } from "next/navigation";

// A sample paragraph for the typing test
const LOREM_IPSUM =
    "The quick brown fox jumps over the lazy dog. A journey of a thousand miles begins with a single step. The only thing we have to fear is fear itself. Ask not what your country can do for you, ask what you can do for your country. In the end, it's not the years in your life that count. It's the life in your years.";

// --- MAIN DASHBOARD GAME PAGE COMPONENT ---
export default function DashboardGamePage() {
    const [words, setWords] = useState([]);
    const [wordIndex, setWordIndex] = useState(0);
    const [userInput, setUserInput] = useState("");

    const [correctChars, setCorrectChars] = useState(0);
    const [incorrectChars, setIncorrectChars] = useState(0);

    const [startTime, setStartTime] = useState(null);
    const [currentTime, setCurrentTime] = useState(null);

    const [timer, setTimer] = useState(30);
    const [gameStatus, setGameStatus] = useState("waiting"); // 'waiting', 'running', 'finished'

    const [performanceData, setPerformanceData] = useState([]);

    // MOCK DATA for post-game comparison
    const MOCK_AVERAGE_WPM = 68;
    const MOCK_USER_PERCENTILE = 78;

    const inputRef = useRef(null);
    const resultsRef = useRef(null); // NEW: Ref for the results div to be converted to an image

    useEffect(() => {
        setWords(LOREM_IPSUM.split(" "));
    }, []);

    useEffect(() => {
        let interval;
        if (gameStatus === "running" && timer > 0) {
            interval = setInterval(() => {
                setTimer((prevTimer) => prevTimer - 1);
                setCurrentTime(Date.now());

                setPerformanceData((prevData) => {
                    const newWPM = calculateCurrentWPM(Date.now());
                    const newAccuracy = calculateCurrentAccuracy();
                    if (
                        prevData.length > 0 &&
                        prevData[prevData.length - 1].wpm === newWPM &&
                        prevData[prevData.length - 1].accuracy === newAccuracy
                    ) {
                        return prevData;
                    }
                    return [
                        ...prevData,
                        {
                            second: 30 - timer + 1,
                            wpm: newWPM,
                            accuracy: newAccuracy,
                        },
                    ];
                });
            }, 1000);
        } else if (timer === 0) {
            setGameStatus("finished");
        }
        return () => clearInterval(interval);
    }, [gameStatus, timer, startTime]);

    const startGame = () => {
        if (gameStatus !== "running") {
            setGameStatus("running");
            resetGame(false);
            setStartTime(Date.now());
            setCurrentTime(Date.now());
            inputRef.current.focus();
        }
    };

    const resetGame = (shouldResetStatus = true) => {
        if (shouldResetStatus) setGameStatus("waiting");
        setUserInput("");
        setWordIndex(0);
        setCorrectChars(0);
        setIncorrectChars(0);
        setTimer(30);
        setPerformanceData([]);
        setStartTime(null);
        setCurrentTime(null);
    };

    const handleInputChange = (e) => {
        const { value } = e.target;

        if (gameStatus !== "running" && value.length > 0) {
            startGame();
        }

        setUserInput(value);

        const currentWord = words[wordIndex];

        if (value.endsWith(" ")) {
            const typedWord = value.trim();
            let correctInWord = 0;
            for (let i = 0; i < typedWord.length; i++) {
                if (typedWord[i] === currentWord[i]) {
                    correctInWord++;
                }
            }
            setCorrectChars((prev) => prev + correctInWord + 1);
            setIncorrectChars(
                (prev) => prev + (currentWord.length - correctInWord)
            );

            setWordIndex(wordIndex + 1);
            setUserInput("");
        }
    };

    const getCharClass = (wordIdx, charIdx, char) => {
        if (wordIdx < wordIndex) return "text-slate-600";
        if (wordIdx === wordIndex) {
            if (charIdx < userInput.length) {
                return userInput[charIdx] === char
                    ? "text-green-400"
                    : "text-red-500 bg-red-900/50 rounded";
            }
            return "text-slate-400";
        }
        return "text-slate-400";
    };

    const calculateCurrentWPM = (now) => {
        if (!startTime || !now) return 0;
        const elapsedTimeInMinutes = (now - startTime) / 1000 / 60;
        return elapsedTimeInMinutes > 0
            ? Math.round(correctChars / 5 / elapsedTimeInMinutes)
            : 0;
    };

    const calculateCurrentAccuracy = () => {
        const totalTypedChars = correctChars + incorrectChars;
        return totalTypedChars > 0
            ? Math.round((correctChars / totalTypedChars) * 100)
            : 100;
    };

    const finalWPM =
        performanceData.length > 0
            ? performanceData[performanceData.length - 1].wpm
            : 0;
    const finalAccuracy =
        performanceData.length > 0
            ? performanceData[performanceData.length - 1].accuracy
            : 0;

    const tweetText = `I just scored ${finalWPM} WPM with ${finalAccuracy}% accuracy on TypeRacerX! Can you beat my score? #typingtest #speedtyping`;
    const twitterUrl = `https://x.com/intent/tweet?text=${encodeURIComponent(
        tweetText
    )}&url=${encodeURIComponent("https://typeracerx.example.com")}`;

    // NEW: Function to handle downloading the results as an image
    const handleDownloadImage = () => {
        if (resultsRef.current === null) {
            return;
        }

        toPng(resultsRef.current, {
            cacheBust: true,
            backgroundColor: "#020617",
        })
            .then((dataUrl) => {
                const link = document.createElement("a");
                link.download = "my-typing-results.png";
                link.href = dataUrl;
                link.click();
            })
            .catch((err) => {
                console.log(err);
            });
    };

    return (
        <div className="min-h-screen w-full bg-black text-slate-50 flex flex-col items-center justify-center p-4 font-sans">
            <div className="w-full max-w-5xl mx-auto">
                <div className="grid grid-cols-3 gap-4 mb-8">
                    <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-lg text-center">
                        <p className="text-sm text-indigo-400 font-semibold">
                            Time Left
                        </p>
                        <p className="text-3xl font-bold text-white">{timer}</p>
                    </div>
                    <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-lg text-center">
                        <p className="text-sm text-indigo-400 font-semibold">
                            WPM
                        </p>
                        <p className="text-3xl font-bold text-white">
                            {gameStatus === "running"
                                ? calculateCurrentWPM(currentTime)
                                : finalWPM}
                        </p>
                    </div>
                    <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-lg text-center">
                        <p className="text-sm text-indigo-400 font-semibold">
                            Accuracy
                        </p>
                        <p className="text-3xl font-bold text-white">
                            {gameStatus === "running"
                                ? calculateCurrentAccuracy()
                                : finalAccuracy}
                            %
                        </p>
                    </div>
                </div>

                <div className="relative p-8 bg-slate-950 border border-slate-800 rounded-lg shadow-2xl shadow-indigo-500/10 min-h-[360px]">
                    {gameStatus === "finished" ? (
                        <div>
                            {/* NEW: Added ref to this div */}
                            <div
                                ref={resultsRef}
                                className="bg-slate-950 p-6 rounded-lg">
                                <h2 className="text-4xl font-bold text-center text-white mb-6">
                                    Results
                                </h2>
                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="flex flex-col gap-6">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="p-4 bg-slate-900 rounded-lg">
                                                <p className="text-sm text-slate-400">
                                                    Your WPM
                                                </p>
                                                <p className="text-4xl font-bold text-indigo-400">
                                                    {finalWPM}
                                                </p>
                                            </div>
                                            <div className="p-4 bg-slate-900 rounded-lg">
                                                <p className="text-sm text-slate-400">
                                                    Accuracy
                                                </p>
                                                <p className="text-4xl font-bold text-green-400">
                                                    {finalAccuracy}%
                                                </p>
                                            </div>
                                        </div>
                                        <div className="p-4 bg-slate-900 rounded-lg">
                                            <p className="text-sm text-slate-400 mb-2">
                                                Your Rank
                                            </p>
                                            <p className="text-2xl font-bold text-white">
                                                Better than{" "}
                                                <span className="text-yellow-400">
                                                    {MOCK_USER_PERCENTILE}%
                                                </span>{" "}
                                                of players
                                            </p>
                                        </div>
                                        <div className="p-4 bg-slate-900 rounded-lg">
                                            <p className="text-sm text-slate-400 mb-2">
                                                Comparison
                                            </p>
                                            <div className="w-full bg-slate-700 rounded-full h-4 relative">
                                                <div
                                                    className="bg-indigo-500 h-4 rounded-full"
                                                    style={{
                                                        width: `${Math.min(
                                                            (finalWPM /
                                                                (MOCK_AVERAGE_WPM *
                                                                    2)) *
                                                                100,
                                                            100
                                                        )}%`,
                                                    }}></div>
                                                <div
                                                    className="absolute h-full top-0 border-r-2 border-dashed border-slate-400"
                                                    style={{ left: "50%" }}>
                                                    <span className="absolute -top-6 -translate-x-1/2 text-xs text-slate-400 whitespace-nowrap">
                                                        Avg: {MOCK_AVERAGE_WPM}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="w-full h-64">
                                        <ResponsiveContainer
                                            width="100%"
                                            height="100%">
                                            <LineChart
                                                data={performanceData}
                                                margin={{
                                                    top: 5,
                                                    right: 10,
                                                    left: -10,
                                                    bottom: 5,
                                                }}>
                                                <CartesianGrid
                                                    strokeDasharray="3 3"
                                                    stroke="rgba(255, 255, 255, 0.1)"
                                                />
                                                <XAxis
                                                    dataKey="second"
                                                    stroke="#94a3b8"
                                                />
                                                <YAxis
                                                    yAxisId="left"
                                                    stroke="#818cf8"
                                                />
                                                <Tooltip
                                                    contentStyle={{
                                                        backgroundColor:
                                                            "#0f172a",
                                                        borderColor: "#334155",
                                                    }}
                                                />
                                                <Legend />
                                                <Line
                                                    yAxisId="left"
                                                    type="monotone"
                                                    dataKey="wpm"
                                                    stroke="#818cf8"
                                                    strokeWidth={2}
                                                    dot={false}
                                                    name="WPM"
                                                />
                                            </LineChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                            </div>
                            {/* MODIFIED: Added Download Image button */}
                            <div className="text-center mt-8 flex justify-center gap-4">
                                <button
                                    onClick={() => resetGame(true)}
                                    className="flex items-center mx-auto gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-lg font-bold">
                                    <RefreshCw className="h-5 w-5" />
                                    Play Again
                                </button>
                                <a
                                    href={twitterUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center mx-auto gap-2 px-4 py-3 bg-[#1DA1F2] hover:bg-[#1a91da] rounded-lg text-lg font-bold">
                                    <Twitter className="h-5 w-5" />
                                    Share
                                </a>
                                <button
                                    onClick={handleDownloadImage}
                                    className="flex items-center mx-auto gap-2 px-4 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg text-lg font-bold">
                                    <Download className="h-5 w-5" />
                                    Image
                                </button>
                            </div>
                        </div>
                    ) : (
                        <>
                            {gameStatus === "waiting" && (
                                <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center z-10 rounded-lg">
                                    <p className="text-2xl text-slate-300 mb-4">
                                        Start typing to begin the test.
                                    </p>
                                </div>
                            )}
                            <div className="text-2xl leading-relaxed tracking-wide font-mono h-full overflow-hidden">
                                {words.map((word, wordIdx) => (
                                    <span
                                        key={wordIdx}
                                        className={`
                            ${wordIdx === wordIndex ? "font-bold" : ""}
                        `}>
                                        {word.split("").map((char, charIdx) => (
                                            <span
                                                key={charIdx}
                                                className={getCharClass(
                                                    wordIdx,
                                                    charIdx,
                                                    char
                                                )}>
                                                {char}
                                            </span>
                                        ))}
                                        <span> </span>
                                    </span>
                                ))}
                            </div>
                        </>
                    )}
                </div>

                <div className="mt-8">
                    <input
                        ref={inputRef}
                        type="text"
                        value={userInput}
                        onChange={handleInputChange}
                        disabled={gameStatus === "finished"}
                        className="w-full p-4 bg-slate-900 border-2 border-slate-700 rounded-lg text-xl text-center text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 font-mono"
                        placeholder={
                            gameStatus !== "running"
                                ? "The test will begin when you start typing..."
                                : ""
                        }
                    />
                </div>
            </div>
        </div>
    );
}
