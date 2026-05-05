"use client"

import HomeContent from "@/components/HomeContent"
import { ConnectButton } from "@rainbow-me/rainbowkit"
import { useAccount } from "wagmi"

function WalletIcon() {
    return (
        <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#5b6ef5"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <rect x="2" y="7" width="20" height="14" rx="2" />
            <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
            <circle cx="16" cy="14" r="1.5" fill="#5b6ef5" stroke="none" />
        </svg>
    )
}

export default function Home() {
    const { isConnected } = useAccount()

    return (
        <div>
            {isConnected ? (
                <HomeContent />
            ) : (
                <div
                    className="flex flex-col items-center justify-center text-center px-6"
                    style={{ minHeight: "calc(100vh - 65px)" }}
                >
                    {/* Icon */}
                    <div
                        style={{
                            width: "60px",
                            height: "60px",
                            borderRadius: "14px",
                            border: "1px solid #1e1e2e",
                            background: "#0f0f1a",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            marginBottom: "20px",
                        }}
                    >
                        <WalletIcon />
                    </div>

                    {/* Text */}
                    <h2
                        style={{
                            color: "#ffffff",
                            fontSize: "20px",
                            fontWeight: 700,
                            fontFamily: "monospace",
                            marginBottom: "10px",
                            letterSpacing: "-0.02em",
                        }}
                    >
                        Connect your wallet
                    </h2>
                    <p
                        style={{
                            color: "#555566",
                            fontSize: "13px",
                            lineHeight: "1.7",
                            maxWidth: "280px",
                            marginBottom: "28px",
                            fontFamily: "monospace",
                        }}
                    >
                        Connect a wallet to start sending ERC-20 tokens to multiple addresses in one transaction
                    </p>

                    {/* Rainbow connect button */}
                    <ConnectButton />
                </div>
            )}
        </div>
    )
}