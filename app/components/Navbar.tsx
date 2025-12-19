'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession, signOut } from 'next-auth/react'
import { cn } from '@/lib/utils'
import { TrendingUp, Layout, BarChart3, LogOut, User } from 'lucide-react'

export function Navbar() {
    const pathname = usePathname()
    const { data: session } = useSession()

    if (!session) return null

    const navItems = [
        { href: '/market-research', label: 'Market Research', icon: TrendingUp },
        { href: '/product-plan', label: 'Product Plan', icon: Layout },
        { href: '/analyze', label: 'Analyze', icon: BarChart3 },
    ]

    return (
        <nav className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex">
                        <div className="flex-shrink-0 flex items-center">
                            <Link href="/dashboard" className="text-xl font-bold text-blue-600 dark:text-blue-400">
                                PMF Engine
                            </Link>
                        </div>
                        <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                            {navItems.map((item) => {
                                const Icon = item.icon
                                const isActive = pathname === item.href
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={cn(
                                            'inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors',
                                            isActive
                                                ? 'border-blue-500 text-gray-900 dark:text-gray-100'
                                                : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                                        )}
                                    >
                                        <Icon className="w-4 h-4 mr-2" />
                                        {item.label}
                                    </Link>
                                )
                            })}
                        </div>
                    </div>
                    <div className="flex items-center space-x-4">
                        <Link
                            href="/profile"
                            className={cn(
                                'inline-flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors',
                                pathname === '/profile'
                                    ? 'text-gray-900 dark:text-gray-100 bg-gray-100 dark:bg-gray-800'
                                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                            )}
                        >
                            <User className="w-4 h-4 mr-2" />
                            {session.user?.name || session.user?.email}
                        </Link>
                        <button
                            onClick={() => signOut()}
                            className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                        >
                            <LogOut className="w-4 h-4 mr-2" />
                            Sign Out
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    )
}

