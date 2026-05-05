"use client"

interface SpinnerProps {
    text?: string
}

export function Spinner({ text }: SpinnerProps) {
    return (
        <div
            style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "12px",
                padding: "14px",
                borderRadius: "10px",
                background: "rgba(91, 110, 245, 0.08)",
                border: "1px solid rgba(91, 110, 245, 0.2)",
                width: "100%",
            }}
        >
            {/* Spinner ring */}
            <div
                style={{
                    width: "18px",
                    height: "18px",
                    borderRadius: "50%",
                    border: "2px solid #1e1e2e",
                    borderTopColor: "#5b6ef5",
                    animation: "spin 0.7s linear infinite",
                    flexShrink: 0,
                }}
            />
            {text && (
                <span
                    style={{
                        color: "#888899",
                        fontSize: "13px",
                        fontFamily: "monospace",
                        letterSpacing: "0.02em",
                    }}
                >
                    {text}
                </span>
            )}

            <style>{`
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    )
}