"use client";

import { useState, useEffect } from "react";
import { usePrivy } from "@privy-io/react-auth";
import { useRouter } from "next/navigation";
import {
    Plus,
    Settings,
    ExternalLink,
    Trash2,
    MessageSquare,
    Rocket,
    Search,
    Bot
} from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Dashboard",
    description: "Manage and deploy your DocsAI documentation assistants. View settings, edit API keys, and test your RAG agents.",
};

export default function DashboardPage() {
    const { authenticated, ready } = usePrivy();
    const router = useRouter();
    const [agents, setAgents] = useState<any[]>([]);

    useEffect(() => {
        if (ready && !authenticated) {
            router.push("/");
        }
        // Load agents from localStorage (mock)
        const saved = localStorage.getItem("docsai_projects");
        if (saved) {
            setAgents(JSON.parse(saved));
        }
    }, [ready, authenticated, router]);

    if (!ready || !authenticated) return null;

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">My Assistants</h1>
                    <p className="text-muted-foreground">Manage and deploy your documentation agents.</p>
                </div>
                <Link href="/setup">
                    <button className="bg-primary text-primary-foreground px-5 py-2.5 rounded-lg flex items-center gap-2 font-medium hover:opacity-90 transition-all shadow-sm">
                        <Plus className="h-4 w-4" />
                        Create New Assistant
                    </button>
                </Link>
            </div>

            {agents.length === 0 ? (
                <div className="border border-dashed border-border rounded-xl p-20 flex flex-col items-center text-center bg-card">
                    <div className="bg-muted p-4 rounded-full mb-6">
                        <Bot className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h2 className="text-xl font-semibold mb-2">No assistants yet</h2>
                    <p className="text-muted-foreground max-w-sm mb-8">
                        Create your first documentation assistant by providing an llms.txt URL.
                    </p>
                    <Link href="/setup">
                        <button className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-all">
                            Build your first assistant
                        </button>
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {agents.map((agent) => (
                        <div key={agent.id} className="border border-border rounded-xl bg-card hover:border-primary/30 transition-all overflow-hidden flex flex-col">
                            <div className="p-6 flex-1">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="bg-primary/10 text-primary p-2 rounded-lg">
                                        <MessageSquare className="h-5 w-5" />
                                    </div>
                                    <div className="flex gap-2">
                                        <button className="text-muted-foreground hover:text-foreground p-1.5 transition-colors">
                                            <Settings className="h-4 w-4" />
                                        </button>
                                        <button
                                            className="text-muted-foreground hover:text-destructive p-1.5 transition-colors"
                                            onClick={() => {
                                                const updated = agents.filter(a => a.id !== agent.id);
                                                setAgents(updated);
                                                localStorage.setItem("docsai_projects", JSON.stringify(updated));
                                            }}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>

                                <h3 className="text-lg font-bold mb-1">{agent.assistantName}</h3>
                                <p className="text-sm text-muted-foreground line-clamp-1 mb-4">
                                    {agent.llmsUrl}
                                </p>

                                <div className="space-y-3 pt-4 border-t border-border">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground font-medium">Model:</span>
                                        <span className="font-semibold">{agent.model}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground font-medium">Provider:</span>
                                        <span className="capitalize">{agent.provider}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-muted/30 p-4 flex gap-2">
                                <button className="flex-1 bg-background border border-border py-2 rounded-md text-sm font-medium hover:bg-muted transition-colors flex items-center justify-center gap-2">
                                    Test
                                </button>
                                <button className="flex-1 bg-primary text-primary-foreground py-2 rounded-md text-sm font-medium hover:opacity-90 transition-colors flex items-center justify-center gap-2 shadow-sm">
                                    <Rocket className="h-4 w-4" />
                                    Deploy
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
