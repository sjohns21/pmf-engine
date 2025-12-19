'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { Navbar } from '../components/Navbar'
import { DemoModeToggle } from '../components/DemoModeToggle'
import { Loader2, Layout, CheckCircle } from 'lucide-react'

interface ProductPlan {
    title: string
    description: string
    features: string[]
    targetUsers: string
    mvpFeatures?: string[]
    timeline?: string
}

export default function ProductPlanPage() {
    const { data: session, status } = useSession()
    const router = useRouter()
    const [opportunity, setOpportunity] = useState('')
    const [plan, setPlan] = useState<ProductPlan | null>(null)
    const [loading, setLoading] = useState(false)
    const [demoMode, setDemoMode] = useState(false)

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/login')
        }
    }, [status, router])

    const handleCreatePlan = async () => {
        if (!opportunity.trim() && !demoMode) return

        setLoading(true)
        setPlan(null)

        try {
            const opportunityData = demoMode
                ? {
                    title: 'AI-Powered Personal Finance Assistant',
                    description: 'Current solutions lack real-time spending insights',
                    marketSize: 'Large',
                    competition: 'Medium',
                    feasibility: 'High',
                }
                : JSON.parse(opportunity)

            const res = await fetch('/api/product-plan', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    opportunity: opportunityData,
                    isDemo: demoMode,
                }),
            })

            const data = await res.json()

            if (!res.ok) {
                throw new Error(data.error || 'Failed to create product plan')
            }

            setPlan(data.plan)
        } catch (error) {
            console.error('Error:', error)
            alert('Failed to create product plan. Please try again.')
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
                            Product Plan
                        </h1>
                        <p className="mt-2 text-gray-600 dark:text-gray-400">
                            Create lightweight product plans based on market opportunities
                        </p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-6">
                        <DemoModeToggle onToggle={setDemoMode} />

                        {!demoMode && (
                            <div className="mt-4">
                                <label htmlFor="opportunity" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Market Opportunity (JSON format)
                                </label>
                                <textarea
                                    id="opportunity"
                                    value={opportunity}
                                    onChange={(e) => setOpportunity(e.target.value)}
                                    placeholder='{"title": "Opportunity Name", "description": "...", "marketSize": "Large", "competition": "Medium", "feasibility": "High"}'
                                    rows={6}
                                    className="mt-2 w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white font-mono text-sm"
                                />
                                <button
                                    onClick={handleCreatePlan}
                                    disabled={loading || !opportunity.trim()}
                                    className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                            Creating Plan...
                                        </>
                                    ) : (
                                        <>
                                            <Layout className="w-4 h-4 mr-2" />
                                            Create Product Plan
                                        </>
                                    )}
                                </button>
                            </div>
                        )}

                        {demoMode && (
                            <div className="mt-4">
                                <button
                                    onClick={handleCreatePlan}
                                    disabled={loading}
                                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                            Loading Demo Plan...
                                        </>
                                    ) : (
                                        <>
                                            <Layout className="w-4 h-4 mr-2" />
                                            Load Demo Product Plan
                                        </>
                                    )}
                                </button>
                            </div>
                        )}
                    </div>

                    {plan && (
                        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                                {plan.title}
                            </h2>
                            <p className="text-gray-600 dark:text-gray-400 mb-6">
                                {plan.description}
                            </p>

                            <div className="mb-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                                    Target Users
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    {plan.targetUsers}
                                </p>
                            </div>

                            <div className="mb-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                                    Key Features
                                </h3>
                                <ul className="space-y-2">
                                    {plan.features.map((feature, index) => (
                                        <li key={index} className="flex items-start">
                                            <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                                            <span className="text-gray-600 dark:text-gray-400">
                                                {feature}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {plan.mvpFeatures && (
                                <div className="mb-6">
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                                        MVP Features
                                    </h3>
                                    <ul className="space-y-2">
                                        {plan.mvpFeatures.map((feature, index) => (
                                            <li key={index} className="flex items-start">
                                                <CheckCircle className="w-5 h-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                                                <span className="text-gray-600 dark:text-gray-400">
                                                    {feature}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {plan.timeline && (
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                        Timeline
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        {plan.timeline}
                                    </p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </main>
        </div>
    )
}

