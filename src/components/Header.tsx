"use client"

import { ConnectButton } from "@rainbow-me/rainbowkit"
import { FaGithub } from "react-icons/fa"

const GITHUB_URL = "https://github.com/0xTherius/TS-sender-ui"

export function Header() {
    return (
        <header
            style={{
                background: "#0d0d14",
                borderBottom: "1px solid #1e1e2e",
            }}
            className="flex items-center justify-between px-6 py-4"
        >
            {/* Logo */}
            <div className="flex items-center gap-3">
                <div
                    style={{
                        background: "#5b6ef5",
                        borderRadius: "7px",
                        width: "30px",
                        height: "30px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 700,
                        fontSize: "14px",
                        color: "white",
                        fontFamily: "monospace",
                        flexShrink: 0,
                    }}
                >
                    T
                </div>
                <h1
                    style={{
                        color: "#ffffff",
                        fontWeight: 700,
                        fontSize: "15px",
                        letterSpacing: "0.08em",
                        fontFamily: "monospace",
                    }}
                >
                    TSENDER
                </h1>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
                <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    style={{
                        width: "34px",
                        height: "34px",
                        borderRadius: "8px",
                        border: "1px solid #1e1e2e",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "border-color 0.15s, background 0.15s",
                    }}
                    onMouseEnter={e => {
                        (e.currentTarget as HTMLElement).style.borderColor = "#2a2a3e"
                        ;(e.currentTarget as HTMLElement).style.background = "#13131f"
                    }}
                    onMouseLeave={e => {
                        (e.currentTarget as HTMLElement).style.borderColor = "#1e1e2e"
                        ;(e.currentTarget as HTMLElement).style.background = "transparent"
                    }}
                >
                    <FaGithub style={{ width: "16px", height: "16px", color: "#888899" }} />
                </a>
                <ConnectButton />
            </div>
        </header>
    )
}