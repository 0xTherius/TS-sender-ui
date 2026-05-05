"use client"

import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { type ReactNode } from "react"
import { WagmiProvider } from "wagmi"
import { RainbowKitProvider } from "@rainbow-me/rainbowkit"
import { useState, useEffect } from "react"
import type { Config } from "wagmi"
import "@rainbow-me/rainbowkit/styles.css"

export function Providers(props: { children: ReactNode }) {
    const [queryClient] = useState(() => new QueryClient())
    const [mounted, setMounted] = useState(false)
    const [config, setConfig] = useState<Config | null>(null)

    useEffect(() => {
        import("@/rainbowKitConfig").then((module) => {
            setConfig(module.default)
            setMounted(true)
        })
    }, [])

    if (!mounted || !config) return null

    return (
        <WagmiProvider config={config}>
            <QueryClientProvider client={queryClient}>
                <RainbowKitProvider>
                    {props.children}
                </RainbowKitProvider>
            </QueryClientProvider>
        </WagmiProvider>
    )
}