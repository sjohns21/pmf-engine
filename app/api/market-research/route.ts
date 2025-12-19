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

        const { market, isDemo } = await req.json()

        if (isDemo) {
            // Return demo data
            return NextResponse.json({
                opportunities: [
                    {
                        title: 'AI-Powered Personal Finance Assistant',
                        description: 'Current solutions lack real-time spending insights and predictive budgeting. Opportunity exists for an AI-driven app that learns spending patterns.',
                        marketSize: 'Large',
                        competition: 'Medium',
                        feasibility: 'High',
                    },
                    {
                        title: 'B2B SaaS Analytics Dashboard',
                        description: 'Small businesses struggle with fragmented analytics tools. A unified dashboard with AI insights could capture this market.',
                        marketSize: 'Medium',
                        competition: 'High',
                        feasibility: 'Medium',
                    },
                    {
                        title: 'Remote Team Collaboration Tool',
                        description: 'Existing tools focus on communication but lack integrated project management. A combined solution could differentiate.',
                        marketSize: 'Large',
                        competition: 'High',
                        feasibility: 'High',
                    },
                ],
            })
        }

        // Use OpenAI to analyze market
        const completion = await openai.chat.completions.create({
            model: 'gpt-4',
            messages: [
                {
                    role: 'system',
                    content: 'You are a market research analyst. Analyze markets and identify business opportunities and gaps.',
                },
                {
                    role: 'user',
                    content: `Analyze the market for: ${market}. Identify 3-5 business opportunities or gaps. For each opportunity, provide: title, description, market size (Small/Medium/Large), competition level (Low/Medium/High), and feasibility (Low/Medium/High). Return as JSON array.`,
                },
            ],
            response_format: { type: 'json_object' },
        })

        const analysis = JSON.parse(completion.choices[0].message.content || '{}')
        const opportunities = analysis.opportunities || []

        // Save to database
        const research = await prisma.marketResearch.create({
            data: {
                userId: session.user.id,
                title: `Market Research: ${market}`,
                market,
                opportunities: JSON.stringify(opportunities),
            },
        })

        return NextResponse.json({ opportunities, researchId: research.id })
    } catch (error) {
        console.error('Market research error:', error)
        return NextResponse.json(
            { error: 'Failed to analyze market' },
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

        const researches = await prisma.marketResearch.findMany({
            where: { userId: session.user.id },
            orderBy: { createdAt: 'desc' },
        })

        // Parse JSON strings back to objects
        const parsedResearches = researches.map(research => ({
            ...research,
            opportunities: JSON.parse(research.opportunities),
        }))

        return NextResponse.json(parsedResearches)
    } catch (error) {
        console.error('Error fetching market research:', error)
        return NextResponse.json(
            { error: 'Failed to fetch market research' },
            { status: 500 }
        )
    }
}

