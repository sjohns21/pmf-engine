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

        const { opportunity, marketResearchId, isDemo } = await req.json()

        if (isDemo) {
            // Return demo product plan
            return NextResponse.json({
                plan: {
                    title: 'AI-Powered Personal Finance Assistant',
                    description: 'A mobile-first app that uses AI to provide real-time spending insights, predictive budgeting, and personalized financial advice.',
                    features: [
                        'Real-time transaction categorization',
                        'AI-powered spending predictions',
                        'Automated budget recommendations',
                        'Goal tracking and alerts',
                        'Multi-account aggregation',
                    ],
                    targetUsers: 'Millennials and Gen Z (25-40 years old) who want to improve their financial health',
                    mvpFeatures: [
                        'Transaction categorization',
                        'Basic budget tracking',
                        'Spending insights dashboard',
                    ],
                    timeline: '3-4 months',
                },
            })
        }

        // Use OpenAI to create product plan
        const completion = await openai.chat.completions.create({
            model: 'gpt-4',
            messages: [
                {
                    role: 'system',
                    content: 'You are a product strategist. Create lightweight product plans based on market opportunities.',
                },
                {
                    role: 'user',
                    content: `Create a product plan for this opportunity: ${JSON.stringify(opportunity)}. Include: title, description, 5-7 key features, target users, MVP features (3-4), and timeline. Return as JSON.`,
                },
            ],
            response_format: { type: 'json_object' },
        })

        const plan = JSON.parse(completion.choices[0].message.content || '{}')

        // Save to database
        const productPlan = await prisma.productPlan.create({
            data: {
                userId: session.user.id,
                marketResearchId: marketResearchId || null,
                title: plan.title || 'Product Plan',
                description: plan.description || '',
                features: JSON.stringify(plan.features || []),
                targetUsers: plan.targetUsers || '',
            },
        })

        return NextResponse.json({ plan, productPlanId: productPlan.id })
    } catch (error) {
        console.error('Product plan error:', error)
        return NextResponse.json(
            { error: 'Failed to create product plan' },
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

        const plans = await prisma.productPlan.findMany({
            where: { userId: session.user.id },
            orderBy: { createdAt: 'desc' },
            include: {
                marketResearch: true,
            },
        })

        // Parse JSON strings back to objects
        const parsedPlans = plans.map(plan => ({
            ...plan,
            features: JSON.parse(plan.features),
            marketResearch: plan.marketResearch ? {
                ...plan.marketResearch,
                opportunities: JSON.parse(plan.marketResearch.opportunities),
            } : null,
        }))

        return NextResponse.json(parsedPlans)
    } catch (error) {
        console.error('Error fetching product plans:', error)
        return NextResponse.json(
            { error: 'Failed to fetch product plans' },
            { status: 500 }
        )
    }
}

