"use client";

import { PrivyProvider } from "@privy-io/react-auth";

export function PrivyWrapper({ children }: { children: React.ReactNode }) {
    // The App ID must be provided via environment variables in Next.js
    const appId = process.env.NEXT_PUBLIC_PRIVY_APP_ID || "clx...placeholder";

    return (
        <PrivyProvider
            appId={appId}
            config={{
                loginMethods: ["email", "google", "github"],
                appearance: {
                    theme: "light",
                    accentColor: "#2563eb",
                    showWalletLoginFirst: false,
                },
            }}
        >
            {children}
        </PrivyProvider>
    );
}
