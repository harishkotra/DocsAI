"use client";

import { usePrivy } from "@privy-io/react-auth";
import { ThemeToggle } from "./ThemeToggle";
import Link from "next/link";

export function Navbar() {
    const { login, logout, authenticated, user } = usePrivy();

    return (
        <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex items-center gap-8">
                    <Link href="/" className="font-bold text-xl tracking-tight">
                        Docs<span className="text-primary">AI</span>
                    </Link>
                    {authenticated && (
                        <div className="hidden md:flex gap-6 text-sm font-medium text-muted-foreground">
                            <Link href="/dashboard" className="hover:text-foreground transition-colors">
                                Dashboard
                            </Link>
                            <Link href="/setup" className="hover:text-foreground transition-colors">
                                New Assistant
                            </Link>
                        </div>
                    )}
                </div>

                <div className="flex items-center gap-4">
                    <ThemeToggle />
                    {authenticated ? (
                        <div className="flex items-center gap-4">
                            <span className="text-sm text-muted-foreground hidden sm:inline-block">
                                {user?.email?.address || user?.id.slice(0, 10)}
                            </span>
                            <button
                                onClick={logout}
                                className="text-sm font-medium bg-secondary text-secondary-foreground px-4 py-2 rounded-md hover:opacity-80 transition-all border border-border"
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={login}
                            className="bg-primary text-primary-foreground px-4 py-2 rounded-md h-9 text-sm font-medium hover:opacity-90 transition-all shadow-sm"
                        >
                            Sign In
                        </button>
                    )}
                </div>
            </div>
        </nav>
    );
}
