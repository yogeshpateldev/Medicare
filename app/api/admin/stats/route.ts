import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth/jwt';
import { getDatabase } from '@/lib/db/mongodb';

// Force dynamic rendering for real-time data
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(request: Request) {
    try {
        // Verify admin access
        const token = request.headers.get('cookie')?.split('token=')[1]?.split(';')[0];
        if (!token) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const payload = await verifyToken(token);
        if (!payload || (payload.role !== 'admin' && payload.role !== 'developer')) {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }

        // Connect to database
        const db = await getDatabase();

        // Get statistics
        const usersCount = await db.collection('users').countDocuments();
        const predictionsCount = await db.collection('predictions').countDocuments();
        const feedbackCount = await db.collection('feedback').countDocuments();

        // Get active sessions (predictions in last 24 hours)
        const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
        const activeSessions = await db.collection('predictions').countDocuments({
            createdAt: { $gte: oneDayAgo }
        });

        // Get disease and hospital counts
        const diseasesCount = await db.collection('diseases').countDocuments();
        const hospitalsCount = await db.collection('hospitals').countDocuments();

        // Get activity stats (last 7 days)
        const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
        const recentActivity = await db.collection('activity_logs').countDocuments({
            createdAt: { $gte: sevenDaysAgo }
        });

        // Get activity breakdown
        const activityBreakdown = await db.collection('activity_logs').aggregate([
            { $match: { createdAt: { $gte: sevenDaysAgo } } },
            { $group: { _id: '$action', count: { $sum: 1 } } }
        ]).toArray();

        return NextResponse.json({
            users: usersCount,
            predictions: predictionsCount,
            feedback: feedbackCount,
            activeSessions,
            diseases: diseasesCount,
            hospitals: hospitalsCount,
            recentActivity,
            activityBreakdown: activityBreakdown.reduce((acc, item) => {
                acc[item._id] = item.count;
                return acc;
            }, {} as Record<string, number>),
        });
    } catch (error) {
        console.error('Stats fetch error:', error);
        return NextResponse.json({ error: 'Failed to fetch statistics' }, { status: 500 });
    }
}
