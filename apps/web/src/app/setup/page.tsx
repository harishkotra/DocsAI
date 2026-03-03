"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { usePrivy } from "@privy-io/react-auth";
import {
    Globe,
    Cpu,
    Settings,
    ChevronRight,
    ChevronLeft,
    CheckCircle2,
    Loader2,
    Lock,
    Zap,
    Layout,
    MessageSquare
} from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Create Assistant",
    description: "Follow the simple three-step setup flow to build your DocsAI assistant. Connect your llms.txt, choose your AI model, and customize your agent's persona.",
};

export default function SetupPage() {
    const router = useRouter();
    const { authenticated, ready, login } = usePrivy();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        llmsUrl: "",
        provider: "ollama",
        apiKey: "",
        model: "llama3",
        assistantName: "My AI Docs",
        tone: "Technical & Concise",
        customInstructions: "",
    });

    useEffect(() => {
        if (ready && !authenticated) {
            // Don't redirect immediately to allow the "Please login" state to show
        }
    }, [ready, authenticated]);

    const modelOptions: any = {
        ollama: ["llama3", "mistral", "phi3"],
        openai: ["gpt-4o", "gpt-4o-mini", "gpt-3.5-turbo"],
        anthropic: ["claude-3-5-sonnet-20240620", "claude-3-opus-20240229", "claude-3-haiku-20240307"],
        openrouter: ["meta-llama/llama-3.1-70b-instruct", "google/gemini-pro-1.5"],
        "aisa.one": ["gpt-4o", "claude-3-5-sonnet"],
    };

    const handleCreate = async () => {
        setLoading(true);
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/projects`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...formData,
                    apiKey: formData.provider === "ollama" ? undefined : formData.apiKey
                }),
            });

            if (!response.ok) throw new Error("Failed to create assistant");

            const data = await response.json();

            // Save locally too for dashboard
            const projects = JSON.parse(localStorage.getItem("docsai_projects") || "[]");
            projects.push({ ...formData, id: data.projectId, createdAt: new Date().toISOString() });
            localStorage.setItem("docsai_projects", JSON.stringify(projects));

            router.push("/dashboard");
        } catch (error) {
            alert("Error creating assistant. Check if backend is running.");
        } finally {
            setLoading(false);
        }
    };

    if (!ready) return null;

    if (!authenticated) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
                <div className="bg-muted p-4 rounded-full mb-6">
                    <Lock className="h-10 w-10 text-muted-foreground" />
                </div>
                <h1 className="text-3xl font-bold tracking-tight mb-4">Authentication Required</h1>
                <p className="text-muted-foreground max-w-sm mb-8">
                    Please sign in to your DocsAI account to create and manage documentation assistants.
                </p>
                <button
                    onClick={login}
                    className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-bold text-lg hover:opacity-90 transition-all shadow-md"
                >
                    Sign In to Continue
                </button>
            </div>
        );
    }

    const steps = [
        { title: "Source", icon: Globe },
        { title: "Inference", icon: Cpu },
        { title: "Persona", icon: Settings },
    ];

    return (
        <div className="max-w-3xl mx-auto px-4 py-12">
            <div className="mb-12">
                <h1 className="text-3xl font-extrabold tracking-tight mb-3">Create New Assistant</h1>
                <p className="text-muted-foreground">Follow the three simple steps to build your specialized AI agent.</p>
            </div>

            {/* Progress Bar */}
            <div className="mb-14">
                <div className="flex items-center justify-between relative mx-[8%] sm:mx-10">
                    {/* Underlying Line Wrapper */}
                    <div className="absolute top-5 left-0 w-full h-0.5 bg-border z-0" />
                    <div
                        className="absolute top-5 left-0 h-0.5 bg-primary z-0 transition-all duration-500"
                        style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
                    />

                    {/* Step Indicators */}
                    {steps.map((s, i) => (
                        <div key={i} className="relative z-10 flex flex-col items-center">
                            <div
                                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 bg-background ${step > i + 1
                                    ? "bg-primary border-primary text-primary-foreground"
                                    : step === i + 1
                                        ? "border-primary text-primary shadow-sm shadow-primary/30"
                                        : "border-border text-muted-foreground"
                                    }`}
                            >
                                {step > i + 1 ? <CheckCircle2 className="h-6 w-6" /> : <s.icon className="h-5 w-5" />}
                            </div>
                            <span className={`text-[10px] sm:text-xs font-bold uppercase tracking-wider text-center mt-3 absolute top-10 w-24 sm:w-28 ${step >= i + 1 ? "text-primary" : "text-muted-foreground"}`}>
                                {s.title}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
                {step === 1 && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                        <div>
                            <label className="block text-sm font-bold mb-2">Connect Documentation</label>
                            <div className="relative">
                                <Layout className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder="https://example.com/llms.txt"
                                    className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-primary/20 outline-none transition-all font-medium"
                                    value={formData.llmsUrl}
                                    onChange={(e) => setFormData({ ...formData, llmsUrl: e.target.value })}
                                />
                            </div>
                            <p className="mt-2 text-xs text-muted-foreground">Provide the full URL to your project's llms.txt or llms-full.txt file.</p>
                        </div>
                        <div className="bg-muted/50 p-4 rounded-xl border border-border flex gap-4 items-start">
                            <div className="bg-primary/10 p-2 rounded-lg mt-1">
                                <Zap className="h-4 w-4 text-primary" />
                            </div>
                            <div>
                                <h4 className="text-sm font-bold mb-1">Why llms.txt?</h4>
                                <p className="text-xs text-muted-foreground leading-relaxed">
                                    The llms.txt standard helps AI quickly understand your project structure without crawling thousands of pages.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold mb-2">Provider</label>
                                <select
                                    className="w-full bg-background border border-border rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary/20 outline-none appearance-none"
                                    value={formData.provider}
                                    onChange={(e) => setFormData({ ...formData, provider: e.target.value, model: modelOptions[e.target.value][0] })}
                                >
                                    <option value="ollama">Ollama (Local)</option>
                                    <option value="openai">OpenAI</option>
                                    <option value="anthropic">Anthropic</option>
                                    <option value="openrouter">OpenRouter</option>
                                    <option value="aisa.one">Aisa.one</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold mb-2">Model</label>
                                <select
                                    className="w-full bg-background border border-border rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary/20 outline-none appearance-none"
                                    value={formData.model}
                                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                                >
                                    {modelOptions[formData.provider].map((m: string) => (
                                        <option key={m} value={m}>{m}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {formData.provider !== "ollama" && (
                            <div className="animate-in fade-in slide-in-from-top-2">
                                <label className="block text-sm font-bold mb-2">API Key</label>
                                <input
                                    type="password"
                                    placeholder={`Enter your ${formData.provider} API key`}
                                    className="w-full bg-background border border-border rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary/20 outline-none"
                                    value={formData.apiKey}
                                    onChange={(e) => setFormData({ ...formData, apiKey: e.target.value })}
                                />
                            </div>
                        )}
                    </div>
                )}

                {step === 3 && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold mb-2">Assistant Name</label>
                                <input
                                    type="text"
                                    className="w-full bg-background border border-border rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary/20 outline-none"
                                    value={formData.assistantName}
                                    onChange={(e) => setFormData({ ...formData, assistantName: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold mb-2">Behavior Tone</label>
                                <select
                                    className="w-full bg-background border border-border rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary/20 outline-none"
                                    value={formData.tone}
                                    onChange={(e) => setFormData({ ...formData, tone: e.target.value })}
                                >
                                    <option>Technical & Concise</option>
                                    <option>Helpful & Friendly</option>
                                    <option>Creative & Verbose</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-bold mb-2">Custom Instructions (Optional)</label>
                            <textarea
                                placeholder="Example: Always prefix answers with [DOCS]"
                                className="w-full bg-background border border-border rounded-lg px-4 py-3 h-28 focus:ring-2 focus:ring-primary/20 outline-none resize-none"
                                value={formData.customInstructions}
                                onChange={(e) => setFormData({ ...formData, customInstructions: e.target.value })}
                            />
                        </div>
                    </div>
                )}

                <div className="mt-10 flex gap-4 pt-6 border-t border-border">
                    {step > 1 && (
                        <button
                            onClick={() => setStep(step - 1)}
                            className="flex-1 bg-background border border-border text-foreground hover:bg-muted font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2"
                        >
                            <ChevronLeft className="h-5 w-5" />
                            Back
                        </button>
                    )}
                    {step < 3 ? (
                        <button
                            disabled={step === 1 && !formData.llmsUrl}
                            onClick={() => setStep(step + 1)}
                            className="flex-[2] bg-primary text-primary-foreground hover:opacity-90 disabled:opacity-50 font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm"
                        >
                            Continue
                            <ChevronRight className="h-5 w-5" />
                        </button>
                    ) : (
                        <button
                            onClick={handleCreate}
                            disabled={loading}
                            className="flex-[2] bg-primary text-primary-foreground hover:opacity-90 font-bold py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                        >
                            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <MessageSquare className="h-5 w-5" />}
                            {loading ? "Optimizing Knowledge Base..." : "Create Documentation Assistant"}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
