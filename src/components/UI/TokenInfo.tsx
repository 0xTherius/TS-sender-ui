"use client"

import { useState, useEffect } from "react"
import { useConfig } from "wagmi"
import { readContract } from "@wagmi/core"
import { erc20Abi } from "@/constants"

interface TokenInfoProps {
    tokenAddress: string
}

interface TokenData {
    name: string
    symbol: string
    decimals: number
    totalSupply: string
}

export const TokenInfo = ({ tokenAddress }: TokenInfoProps) => {
    const [tokenData, setTokenData] = useState<TokenData | null>(null)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const config = useConfig()

    useEffect(() => {
        async function fetchTokenData() {
            // Validate address format
            if (!tokenAddress || !/^0x[a-fA-F0-9]{40}$/.test(tokenAddress)) {
                setTokenData(null)
                setError(null)
                return
            }

            setIsLoading(true)
            setError(null)

            try {
                const [name, symbol, decimals, totalSupply] = await Promise.all([
                    readContract(config, {
                        abi: erc20Abi,
                        address: tokenAddress as `0x${string}`,
                        functionName: "name",
                    }),
                    readContract(config, {
                        abi: erc20Abi,
                        address: tokenAddress as `0x${string}`,
                        functionName: "symbol",
                    }),
                    readContract(config, {
                        abi: erc20Abi,
                        address: tokenAddress as `0x${string}`,
                        functionName: "decimals",
                    }),
                    readContract(config, {
                        abi: erc20Abi,
                        address: tokenAddress as `0x${string}`,
                        functionName: "totalSupply",
                    }),
                ])

                const formattedSupply = (BigInt(totalSupply as bigint) / BigInt(10 ** (decimals as number))).toLocaleString()

                setTokenData({
                    name: name as string,
                    symbol: symbol as string,
                    decimals: decimals as number,
                    totalSupply: formattedSupply,
                })
            } catch (err) {
                setError("Failed to load token info")
                setTokenData(null)
            } finally {
                setIsLoading(false)
            }
        }

        fetchTokenData()
    }, [tokenAddress, config])

    const renderValue = (value: string | number | null | undefined) => {
        if (isLoading) {
            return <div className="h-4 w-16 animate-pulse rounded bg-gray-700" />
        }
        return <p className="font-medium text-white">{value ?? "—"}</p>
    }

    return (
        <div className="mt-4 rounded-lg border border-gray-600 bg-gray-800/50 p-4">
            <h3 className="mb-3 text-sm font-medium text-gray-300">Token Details</h3>
            {error && (
                <p className="mb-3 text-sm text-red-400">{error}</p>
            )}
            <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                    <span className="text-gray-500">Name:</span>
                    {renderValue(tokenData?.name)}
                </div>
                <div>
                    <span className="text-gray-500">Symbol:</span>
                    {renderValue(tokenData?.symbol)}
                </div>
                <div>
                    <span className="text-gray-500">Decimals:</span>
                    {renderValue(tokenData?.decimals)}
                </div>
                <div>
                    <span className="text-gray-500">Total Supply:</span>
                    {renderValue(tokenData?.totalSupply)}
                </div>
            </div>
        </div>
    )
}

