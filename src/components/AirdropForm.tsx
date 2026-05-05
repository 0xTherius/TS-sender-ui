"use client"

import { InputField } from "./UI/InputField"
import { Spinner } from "./UI/Spinner"
import { useState, useMemo, useEffect } from "react"
import { chainsToTSender, tsenderAbi, erc20Abi } from "@/constants"
import { useChainId, useConfig, useAccount, useWriteContract } from "wagmi"
import { readContract, waitForTransactionReceipt } from "@wagmi/core"
import { calculateTotal } from "@/utils/calculateTotal/calculateTotal"

const STORAGE_KEYS = {
    tokenAddress: "tsender_tokenAddress",
    recipients: "tsender_recipients",
    amounts: "tsender_amounts",
} as const

export default function AirdropForm() {
    const [tokenAddress, setTokenAddress] = useState("")
    const chainId = useChainId()
    const [recipients, setRecipients] = useState("")
    const [amounts, setAmounts] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    useEffect(() => {
        const savedTokenAddress = localStorage.getItem(STORAGE_KEYS.tokenAddress)
        const savedRecipients = localStorage.getItem(STORAGE_KEYS.recipients)
        const savedAmounts = localStorage.getItem(STORAGE_KEYS.amounts)
        if (savedTokenAddress) setTokenAddress(savedTokenAddress)
        if (savedRecipients) setRecipients(savedRecipients)
        if (savedAmounts) setAmounts(savedAmounts)
    }, [])

    useEffect(() => { localStorage.setItem(STORAGE_KEYS.tokenAddress, tokenAddress) }, [tokenAddress])
    useEffect(() => { localStorage.setItem(STORAGE_KEYS.recipients, recipients) }, [recipients])
    useEffect(() => { localStorage.setItem(STORAGE_KEYS.amounts, amounts) }, [amounts])

    const config = useConfig()
    const account = useAccount()
    const total = useMemo(() => calculateTotal(amounts), [amounts])
    const { isPending, writeContractAsync } = useWriteContract()

    const recipientCount = recipients
        .split(/[,\n]+/)
        .map(a => a.trim())
        .filter(a => a !== "").length

    const showSpinner = isPending || isLoading

    async function getApprovedAmount(tSenderAddress: string | null): Promise<number> {
        if (!tSenderAddress) {
            alert("No address found, please use a supported chain")
            return 0
        }
        const response = await readContract(config, {
            abi: erc20Abi,
            address: tokenAddress as `0x${string}`,
            functionName: "allowance",
            args: [account.address, tSenderAddress as `0x${string}`],
        })
        return response as number
    }

    async function handleSubmit() {
        setIsLoading(true)
        try {
            const tSenderAddress = chainsToTSender[chainId]["tsender"]
            const approvedAmount = await getApprovedAmount(tSenderAddress)

            if (approvedAmount < total) {
                const approvalHash = await writeContractAsync({
                    abi: erc20Abi,
                    address: tokenAddress as `0x${string}`,
                    functionName: "approve",
                    args: [tSenderAddress as `0x${string}`, BigInt(total)],
                })
                await waitForTransactionReceipt(config, { hash: approvalHash })
            }

            await writeContractAsync({
                abi: tsenderAbi,
                address: tSenderAddress as `0x${string}`,
                functionName: "airdropERC20",
                args: [
                    tokenAddress,
                    recipients.split(/[,\n]+/).map(addr => addr.trim()).filter(addr => addr !== ""),
                    amounts.split(/[,\n]+/).map(amt => amt.trim()).filter(amt => amt !== ""),
                    BigInt(total),
                ],
            })
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div
            style={{
                maxWidth: "560px",
                margin: "0 auto",
                padding: "36px 24px",
            }}
        >
            {/* Page heading */}
            <div style={{ marginBottom: "28px" }}>
                <h2
                    style={{
                        color: "#ffffff",
                        fontSize: "22px",
                        fontWeight: 700,
                        fontFamily: "monospace",
                        letterSpacing: "-0.02em",
                        marginBottom: "4px",
                    }}
                >
                    Airdrop tokens
                </h2>
                <p style={{ color: "#555566", fontSize: "13px", fontFamily: "monospace" }}>
                    Send ERC-20 tokens to multiple wallets in one transaction
                </p>
            </div>

            {/* Card */}
            <div
                style={{
                    background: "#0f0f1a",
                    border: "1px solid #1e1e2e",
                    borderRadius: "12px",
                    padding: "24px",
                    marginBottom: "14px",
                }}
            >
                <InputField
                    label="Token address"
                    placeholder="0x..."
                    value={tokenAddress}
                    onChange={e => setTokenAddress(e.target.value)}
                />
                <InputField
                    label="Recipients"
                    placeholder={"0x1234...\n0x5678..."}
                    value={recipients}
                    onChange={e => setRecipients(e.target.value)}
                    large={true}
                />
                <InputField
                    label="Amounts"
                    placeholder={"100000000000000000000\n50000000000000000000"}
                    value={amounts}
                    onChange={e => setAmounts(e.target.value)}
                    large={true}
                />

                {/* Stats row */}
                {(recipientCount > 0 || total > 0) && (
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            paddingTop: "16px",
                            borderTop: "1px solid #1e1e2e",
                            marginTop: "4px",
                        }}
                    >
                        <div>
                            <div style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.1em", color: "#555566", marginBottom: "2px", fontFamily: "monospace" }}>
                                Recipients
                            </div>
                            <div style={{ fontSize: "15px", fontWeight: 700, color: "#e8e8e8", fontFamily: "monospace" }}>
                                {recipientCount}
                            </div>
                        </div>
                        <div style={{ textAlign: "right" }}>
                            <div style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.1em", color: "#555566", marginBottom: "2px", fontFamily: "monospace" }}>
                                Total
                            </div>
                            <div style={{ fontSize: "15px", fontWeight: 700, color: "#5b6ef5", fontFamily: "monospace" }}>
                                {total.toLocaleString()}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Button / Spinner */}
            {showSpinner ? (
                <Spinner text={isPending ? "Confirm in wallet..." : "Processing transaction..."} />
            ) : (
                <button
                    onClick={handleSubmit}
                    style={{
                        width: "100%",
                        background: "#5b6ef5",
                        color: "white",
                        border: "none",
                        padding: "14px",
                        borderRadius: "10px",
                        fontSize: "14px",
                        fontWeight: 700,
                        cursor: "pointer",
                        fontFamily: "monospace",
                        letterSpacing: "0.05em",
                        transition: "background 0.15s, transform 0.1s",
                    }}
                    onMouseEnter={e => ((e.target as HTMLElement).style.background = "#6e7ff7")}
                    onMouseLeave={e => ((e.target as HTMLElement).style.background = "#5b6ef5")}
                    onMouseDown={e => ((e.target as HTMLElement).style.transform = "scale(0.98)")}
                    onMouseUp={e => ((e.target as HTMLElement).style.transform = "scale(1)")}
                >
                    Send tokens →
                </button>
            )}
        </div>
    )
}