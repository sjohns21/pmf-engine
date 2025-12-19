import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { openai } from '@/lib/openai'

export async function POST(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions)
        if (!session?.user?.id) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const { metrics, productPlanId, isDemo } = await req.json()

        if (isDemo) {
            // Return demo analytics insights
            return NextResponse.json({
                insights: {
                    summary: 'User engagement is strong, but retention needs improvement.',
                    keyFindings: [
                        'Daily active users increased 25% month-over-month',
                        'Feature X has 80% adoption rate',
                        'Churn rate is 15% - higher than industry average',
                        'Users spend average 12 minutes per session',
                    ],
                    recommendations: [
                        'Focus on improving onboarding flow to reduce churn',
                        'Double down on Feature X - it\'s a key differentiator',
                        'Consider adding Feature Y based on user feedback',
                        'Implement retention campaigns for users at risk of churning',
                    ],
                    nextSteps: [
                        'A/B test new onboarding flow',
                        'Develop Feature Y as priority',
                        'Create retention email campaign',
                        'Gather more qualitative feedback',
                    ],
                },
            })
        }

        // Use OpenAI to analyze metrics
        const completion = await openai.chat.completions.create({
            model: 'gpt-4',
            messages: [
                {
                    role: 'system',
                    content: 'You are a product analytics expert. Analyze user metrics and provide actionable insights for product improvement.',
                },
                {
                    role: 'user',
                    content: `Analyze these product metrics: ${JSON.stringify(metrics)}. Provide: summary, key findings (3-5), recommendations (3-5), and next steps (3-5). Return as JSON.`,
                },
            ],
            response_format: { type: 'json_object' },
        })

        const insights = JSON.parse(completion.choices[0].message.content || '{}')

        // Save to database
        const analytics = await prisma.analytics.create({
            data: {
                userId: session.user.id,
                productPlanId: productPlanId || null,
                metrics: JSON.stringify(metrics),
                insights: insights ? JSON.stringify(insights) : null,
            },
        })

        return NextResponse.json({ insights, analyticsId: analytics.id })
    } catch (error) {
        console.error('Analytics error:', error)
        return NextResponse.json(
            { error: 'Failed to analyze metrics' },
            { status: 500 }
        )
    }
}

export async function GET(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions)
        if (!session?.user?.id) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const analytics = await prisma.analytics.findMany({
            where: { userId: session.user.id },
            orderBy: { createdAt: 'desc' },
            include: {
                productPlan: true,
            },
        })

        // Parse JSON strings back to objects
        const parsedAnalytics = analytics.map(analyticsItem => ({
            ...analyticsItem,
            metrics: JSON.parse(analyticsItem.metrics),
            insights: analyticsItem.insights ? JSON.parse(analyticsItem.insights) : null,
            productPlan: analyticsItem.productPlan ? {
                ...analyticsItem.productPlan,
                features: JSON.parse(analyticsItem.productPlan.features),
            } : null,
        }))

        return NextResponse.json(parsedAnalytics)
    } catch (error) {
        console.error('Error fetching analytics:', error)
        return NextResponse.json(
            { error: 'Failed to fetch analytics' },
            { status: 500 }
        )
    }
}

