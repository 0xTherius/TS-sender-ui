"use client"

import { ChangeEvent } from "react"

interface InputFieldProps {
    label: string
    placeholder: string
    value: string
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
    large?: boolean
}

export function InputField({ label, placeholder, value, onChange, large = false }: InputFieldProps) {
    const baseStyle: React.CSSProperties = {
        width: "100%",
        background: "#0a0a0f",
        border: "1px solid #1e1e2e",
        borderRadius: "8px",
        padding: "10px 14px",
        color: "#c8c8d8",
        fontSize: "13px",
        fontFamily: "'Courier New', Courier, monospace",
        outline: "none",
        transition: "border-color 0.15s",
        resize: large ? "vertical" : undefined,
        minHeight: large ? "90px" : undefined,
    }

    return (
        <div style={{ marginBottom: "16px" }}>
            <label
                style={{
                    display: "block",
                    fontSize: "11px",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    color: "#555566",
                    marginBottom: "8px",
                    fontFamily: "monospace",
                }}
            >
                {label}
            </label>

            {large ? (
                <textarea
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    style={baseStyle}
                    onFocus={e => (e.target.style.borderColor = "#5b6ef5")}
                    onBlur={e => (e.target.style.borderColor = "#1e1e2e")}
                />
            ) : (
                <input
                    type="text"
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    style={baseStyle}
                    onFocus={e => (e.target.style.borderColor = "#5b6ef5")}
                    onBlur={e => (e.target.style.borderColor = "#1e1e2e")}
                />
            )}
        </div>
    )
}