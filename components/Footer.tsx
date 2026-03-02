import Link from "next/link";

export default function Footer() {
    return (
        <footer className="relative py-16 border-t border-gray-800/50">
            <div className="max-w-6xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {/* Brand */}
                    <div className="flex flex-col items-center md:items-start gap-4">
                        <Link href="/" className="flex items-center gap-3">
                            <img src="/logo.svg" alt="Bato and Bay" className="w-10 h-10" />
                            <div>
                                <p className="font-display text-lg font-bold gradient-text">BATO &amp; BAY</p>
                                <p className="text-xs text-gray-500">AI Academy</p>
                            </div>
                        </Link>
                        <p className="text-xs text-gray-500 text-center md:text-left">
                            Connecting talented Nepali engineers with world-class AI opportunities abroad.
                        </p>
                    </div>

                    {/* Links */}
                    <div className="flex flex-col items-center gap-3">
                        <p className="text-sm font-medium text-gray-300 mb-1">Quick Links</p>
                        <Link href="/about" className="text-sm text-gray-500 hover:text-neon-blue transition-colors">About Us</Link>
                        <Link href="/syllabus" className="text-sm text-gray-500 hover:text-neon-blue transition-colors">Syllabus</Link>
                        <Link href="/projects" className="text-sm text-gray-500 hover:text-neon-blue transition-colors">Projects</Link>
                        <Link href="/pricing" className="text-sm text-gray-500 hover:text-neon-blue transition-colors">Pricing</Link>
                    </div>

                    {/* Info */}
                    <div className="flex flex-col items-center md:items-end gap-3">
                        <p className="text-sm text-gray-400">
                            Founded by <span className="text-neon-green">Shreet Thakurathi</span> and{" "}
                            <span className="text-neon-green">Ismith Tiwari</span>
                        </p>
                        <p className="text-sm text-gray-500">Registered in Canada 🇨🇦</p>
                        <p className="text-sm text-neon-blue">Coming soon: AI for Tax, Finance &amp; Entrepreneurship</p>
                    </div>
                </div>

                <div className="mt-12 pt-6 border-t border-gray-800/50 text-center">
                    <p className="text-xs text-gray-600">
                        © 2026 Bato and Bay AI Academy. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
