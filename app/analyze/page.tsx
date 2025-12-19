'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { Navbar } from '../components/Navbar'
import { DemoModeToggle } from '../components/DemoModeToggle'
import { Loader2, BarChart3, Lightbulb, Target, ArrowRight } from 'lucide-react'

interface Insights {
    summary: string
    keyFindings: string[]
    recommendations: string[]
    nextSteps: string[]
}

export default function AnalyzePage() {
    const { data: session, status } = useSession()
    const router = useRouter()
    const [metrics, setMetrics] = useState('')
    const [insights, setInsights] = useState<Insights | null>(null)
    const [loading, setLoading] = useState(false)
    const [demoMode, setDemoMode] = useState(false)

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/login')
        }
    }, [status, router])

    const handleAnalyze = async () => {
        if (!metrics.trim() && !demoMode) return

        setLoading(true)
        setInsights(null)

        try {
            const metricsData = demoMode
                ? {
                    dau: 5000,
                    mau: 15000,
                    retention: 0.65,
                    churn: 0.15,
                    avgSessionDuration: 12,
                    featureAdoption: { featureX: 0.8, featureY: 0.45 },
                }
                : JSON.parse(metrics)

            const res = await fetch('/api/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    metrics: metricsData,
                    isDemo: demoMode,
                }),
            })

            const data = await res.json()

            if (!res.ok) {
                throw new Error(data.error || 'Failed to analyze metrics')
            }

            setInsights(data.insights)
        } catch (error) {
            console.error('Error:', error)
            alert('Failed to analyze metrics. Please try again.')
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
                            Analyze
                        </h1>
                        <p className="mt-2 text-gray-600 dark:text-gray-400">
                            Use product analytics to inform your next product plan
                        </p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-6">
                        <DemoModeToggle onToggle={setDemoMode} />

                        {!demoMode && (
                            <div className="mt-4">
                                <label htmlFor="metrics" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Product Metrics (JSON format)
                                </label>
                                <textarea
                                    id="metrics"
                                    value={metrics}
                                    onChange={(e) => setMetrics(e.target.value)}
                                    placeholder='{"dau": 5000, "mau": 15000, "retention": 0.65, "churn": 0.15, "avgSessionDuration": 12}'
                                    rows={8}
                                    className="mt-2 w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white font-mono text-sm"
                                />
                                <button
                                    onClick={handleAnalyze}
                                    disabled={loading || !metrics.trim()}
                                    className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                            Analyzing...
                                        </>
                                    ) : (
                                        <>
                                            <BarChart3 className="w-4 h-4 mr-2" />
                                            Analyze Metrics
                                        </>
                                    )}
                                </button>
                            </div>
                        )}

                        {demoMode && (
                            <div className="mt-4">
                                <button
                                    onClick={handleAnalyze}
                                    disabled={loading}
                                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                            Loading Demo Insights...
                                        </>
                                    ) : (
                                        <>
                                            <BarChart3 className="w-4 h-4 mr-2" />
                                            Load Demo Analytics
                                        </>
                                    )}
                                </button>
                            </div>
                        )}
                    </div>

                    {insights && (
                        <div className="space-y-6">
                            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                                <div className="flex items-start">
                                    <BarChart3 className="w-6 h-6 text-purple-600 dark:text-purple-400 mr-3 mt-1" />
                                    <div>
                                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                            Summary
                                        </h2>
                                        <p className="text-gray-600 dark:text-gray-400">
                                            {insights.summary}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                                    <Target className="w-5 h-5 mr-2" />
                                    Key Findings
                                </h2>
                                <ul className="space-y-3">
                                    {insights.keyFindings.map((finding, index) => (
                                        <li key={index} className="flex items-start">
                                            <ArrowRight className="w-5 h-5 text-purple-500 mr-2 mt-0.5 flex-shrink-0" />
                                            <span className="text-gray-600 dark:text-gray-400">
                                                {finding}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                                    <Lightbulb className="w-5 h-5 mr-2" />
                                    Recommendations
                                </h2>
                                <ul className="space-y-3">
                                    {insights.recommendations.map((rec, index) => (
                                        <li key={index} className="flex items-start">
                                            <ArrowRight className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                                            <span className="text-gray-600 dark:text-gray-400">
                                                {rec}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                                    <Target className="w-5 h-5 mr-2" />
                                    Next Steps
                                </h2>
                                <ul className="space-y-3">
                                    {insights.nextSteps.map((step, index) => (
                                        <li key={index} className="flex items-start">
                                            <ArrowRight className="w-5 h-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                                            <span className="text-gray-600 dark:text-gray-400">
                                                {step}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    )
}

