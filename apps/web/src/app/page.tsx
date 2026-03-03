"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { usePrivy } from "@privy-io/react-auth";
import {
  Rocket,
  Shield,
  Zap,
  ArrowRight,
  MessageSquare,
  ChevronRight,
  Bot,
  Code2,
  Cpu
} from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  const [url, setUrl] = useState("");
  const router = useRouter();
  const { authenticated, login } = usePrivy();

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (url) {
      if (!authenticated) {
        login();
      } else {
        router.push(`/setup?url=${encodeURIComponent(url)}`);
      }
    }
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)]">
      {/* Hero Section */}
      <section className="w-full py-20 md:py-32 flex flex-col items-center justify-center text-center px-4">
        <div className="container max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-8 border border-primary/20">
            <Zap className="h-3.5 w-3.5" />
            V2.0 is Live
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-foreground leading-[1.1]">
            Your Docs. <span className="text-primary">AI Ready</span> In 60 Seconds.
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed">
            Turn your <code className="bg-muted px-1.5 py-0.5 rounded font-mono text-foreground">llms.txt</code> URL into a production-ready RAG assistant. Bring your own models or use local inference.
          </p>

          <form onSubmit={handleStart} className="w-full max-w-2xl mx-auto flex flex-col sm:flex-row gap-3 mb-16">
            <div className="relative flex-1">
              <input
                type="url"
                placeholder="https://example.com/llms.txt"
                className="w-full h-14 bg-card border-2 border-border rounded-xl px-4 text-lg focus:border-primary outline-none transition-all shadow-sm"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
              />
            </div>
            <button
              type="submit"
              className="h-14 px-8 bg-primary text-primary-foreground font-bold rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-md active:scale-95"
            >
              Get Started
              <ArrowRight className="h-5 w-5" />
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center gap-2 font-bold text-xl uppercase tracking-tighter">
              <Cpu className="h-6 w-6" /> Agno
            </div>
            <div className="flex items-center gap-2 font-bold text-xl uppercase tracking-tighter">
              <Bot className="h-6 w-6" /> Ollama
            </div>
            <div className="flex items-center gap-1 font-bold text-xl uppercase tracking-tighter italic">
              Claude
            </div>
            <div className="flex items-center gap-1 font-bold text-xl uppercase tracking-tighter">
              OpenAI
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="bg-secondary/30 border-y border-border py-24 px-4">
        <div className="container max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Built for Production RAG</h2>
            <p className="text-muted-foreground text-lg">Everything you need to ship doc-specialized agents.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card p-8 rounded-2xl border border-border shadow-sm hover:border-primary/20 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Instant Ingestion</h3>
              <p className="text-muted-foreground leading-relaxed">
                Connect your llms.txt and watch as we index your entire documentation into tenant-isolated vector collections.
              </p>
            </div>

            <div className="bg-card p-8 rounded-2xl border border-border shadow-sm hover:border-primary/20 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Strict Guardrails</h3>
              <p className="text-muted-foreground leading-relaxed">
                Enforce "docs-only" responses. Our agents are hard-coded to ignore training knowledge and only use your verified data.
              </p>
            </div>

            <div className="bg-card p-8 rounded-2xl border border-border shadow-sm hover:border-primary/20 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <Code2 className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Embeddable Widget</h3>
              <p className="text-muted-foreground leading-relaxed">
                Deploy with a single script tag. Our lightweight JS widget provides a premium chat experience on any platform.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 text-center">
        <div className="container max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold tracking-tight mb-6">Ready to stop hallucinating?</h2>
          <p className="text-xl text-muted-foreground mb-10">Join developers building reliable AI sidekicks with DocsAI.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => authenticated ? router.push("/setup") : login()}
              className="w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground font-bold rounded-xl text-lg shadow-lg hover:opacity-90 transition-all"
            >
              Get Started for Free
            </button>
            <Link href="https://github.com/shk/DocsAI" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-8 py-4 bg-secondary text-secondary-foreground font-bold rounded-xl text-lg border border-border hover:bg-muted transition-all">
                View on GitHub
              </button>
            </Link>
          </div>
        </div>
      </section>

      <footer className="mt-auto border-t border-border py-12 px-4">
        <div className="container max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 font-bold text-lg">
            <MessageSquare className="h-5 w-5 text-primary" />
            DocsAI
          </div>
          <div className="text-sm text-muted-foreground">
            © 2024 DocsAI. Built with Agno + Next.js.
          </div>
          <div className="flex gap-6 text-sm font-medium text-muted-foreground">
            <Link href="#" className="hover:text-foreground">Twitter</Link>
            <Link href="#" className="hover:text-foreground">GitHub</Link>
            <Link href="#" className="hover:text-foreground">Discord</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
