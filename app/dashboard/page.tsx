'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { Navbar } from '../components/Navbar'
import Link from 'next/link'
import { TrendingUp, Layout, BarChart3, ArrowRight } from 'lucide-react'

export default function DashboardPage() {
    const { data: session, status } = useSession()
    const router = useRouter()

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/login')
        }
    }, [status, router])

    if (status === 'loading') {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>
    }

    if (!session) return null

    const features = [
        {
            title: 'Market Research',
            description: 'Analyze markets and identify business opportunities and gaps',
            href: '/market-research',
            icon: TrendingUp,
            bgColor: 'bg-blue-100 dark:bg-blue-900/20',
            iconColor: 'text-blue-600 dark:text-blue-400',
        },
        {
            title: 'Product Plan',
            description: 'Create lightweight product plans based on market opportunities',
            href: '/product-plan',
            icon: Layout,
            bgColor: 'bg-green-100 dark:bg-green-900/20',
            iconColor: 'text-green-600 dark:text-green-400',
        },
        {
            title: 'Analyze',
            description: 'Use product analytics to inform your next product plan',
            href: '/analyze',
            icon: BarChart3,
            bgColor: 'bg-purple-100 dark:bg-purple-900/20',
            iconColor: 'text-purple-600 dark:text-purple-400',
        },
    ]

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <Navbar />
            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="px-4 py-6 sm:px-0">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            Welcome to PMF Engine
                        </h1>
                        <p className="mt-2 text-gray-600 dark:text-gray-400">
                            Find product market fit through market research, product planning, and analytics
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {features.map((feature) => {
                            const Icon = feature.icon
                            return (
                                <Link
                                    key={feature.href}
                                    href={feature.href}
                                    className="group relative bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow"
                                >
                                    <div className={`inline-flex p-3 rounded-lg ${feature.bgColor}`}>
                                        <Icon className={`w-6 h-6 ${feature.iconColor}`} />
                                    </div>
                                    <h3 className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">
                                        {feature.title}
                                    </h3>
                                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                                        {feature.description}
                                    </p>
                                    <div className="mt-4 flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300">
                                        Get started
                                        <ArrowRight className="ml-2 w-4 h-4" />
                                    </div>
                                </Link>
                            )
                        })}
                    </div>
                </div>
            </main>
        </div>
    )
}

