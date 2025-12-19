'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { Navbar } from '../components/Navbar'
import { DemoModeToggle } from '../components/DemoModeToggle'
import { Search, Loader2, TrendingUp } from 'lucide-react'

interface Opportunity {
    title: string
    description: string
    marketSize: string
    competition: string
    feasibility: string
}

export default function MarketResearchPage() {
    const { data: session, status } = useSession()
    const router = useRouter()
    const [market, setMarket] = useState('')
    const [opportunities, setOpportunities] = useState<Opportunity[]>([])
    const [loading, setLoading] = useState(false)
    const [demoMode, setDemoMode] = useState(false)

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/login')
        }
    }, [status, router])

    const handleAnalyze = async () => {
        if (!market.trim() && !demoMode) return

        setLoading(true)
        setOpportunities([])

        try {
            const res = await fetch('/api/market-research', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ market: market || 'demo market', isDemo: demoMode }),
            })

            const data = await res.json()

            if (!res.ok) {
                throw new Error(data.error || 'Failed to analyze market')
            }

            setOpportunities(data.opportunities || [])
        } catch (error) {
            console.error('Error:', error)
            alert('Failed to analyze market. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    if (status === 'loading') {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>
    }

    if (!session) return null

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <Navbar />
            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="px-4 py-6 sm:px-0">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            Market Research
                        </h1>
                        <p className="mt-2 text-gray-600 dark:text-gray-400">
                            Analyze markets and identify business opportunities and gaps
                        </p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-6">
                        <DemoModeToggle onToggle={setDemoMode} />

                        {!demoMode && (
                            <div className="mt-4">
                                <label htmlFor="market" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Market to Research
                                </label>
                                <div className="mt-2 flex gap-2">
                                    <input
                                        id="market"
                                        type="text"
                                        value={market}
                                        onChange={(e) => setMarket(e.target.value)}
                                        placeholder="e.g., Personal Finance Apps, B2B SaaS Tools"
                                        className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                                        onKeyPress={(e) => e.key === 'Enter' && handleAnalyze()}
                                    />
                                    <button
                                        onClick={handleAnalyze}
                                        disabled={loading || !market.trim()}
                                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {loading ? (
                                            <>
                                                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                                Analyzing...
                                            </>
                                        ) : (
                                            <>
                                                <Search className="w-4 h-4 mr-2" />
                                                Analyze Market
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        )}

                        {demoMode && (
                            <div className="mt-4">
                                <button
                                    onClick={handleAnalyze}
                                    disabled={loading}
                                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                            Loading Demo Data...
                                        </>
                                    ) : (
                                        <>
                                            <TrendingUp className="w-4 h-4 mr-2" />
                                            Load Demo Opportunities
                                        </>
                                    )}
                                </button>
                            </div>
                        )}
                    </div>

                    {opportunities.length > 0 && (
                        <div className="space-y-4">
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                                Identified Opportunities
                            </h2>
                            {opportunities.map((opp, index) => (
                                <div
                                    key={index}
                                    className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6"
                                >
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                        {opp.title}
                                    </h3>
                                    <p className="mt-2 text-gray-600 dark:text-gray-400">
                                        {opp.description}
                                    </p>
                                    <div className="mt-4 flex flex-wrap gap-4">
                                        <div className="flex items-center">
                                            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                                Market Size:
                                            </span>
                                            <span className="ml-2 text-sm text-gray-900 dark:text-white">
                                                {opp.marketSize}
                                            </span>
                                        </div>
                                        <div className="flex items-center">
                                            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                                Competition:
                                            </span>
                                            <span className="ml-2 text-sm text-gray-900 dark:text-white">
                                                {opp.competition}
                                            </span>
                                        </div>
                                        <div className="flex items-center">
                                            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                                Feasibility:
                                            </span>
                                            <span className="ml-2 text-sm text-gray-900 dark:text-white">
                                                {opp.feasibility}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    )
}

