
import { Twitter, Github, Linkedin } from "lucide-react";
export default function Footer() {
    return (
        <footer className="w-full py-6 md:py-8 border-t border-gray-900">
            <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="text-sm text-gray-400">
                    &copy; 2025 TypeRacerX. All rights reserved.
                </p>
                <div className="flex items-center gap-4">
                    <a
                        href="#"
                        className="text-gray-400 hover:text-indigo-400 transition-colors">
                        <Twitter className="h-5 w-5" />
                    </a>
                    <a
                        href="#"
                        className="text-gray-400 hover:text-indigo-400 transition-colors">
                        <Github className="h-5 w-5" />
                    </a>
                    <a
                        href="#"
                        className="text-gray-400 hover:text-indigo-400 transition-colors">
                        <Linkedin className="h-5 w-5" />
                    </a>
                </div>
            </div>
        </footer>
    );
}
