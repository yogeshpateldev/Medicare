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

        // Fetch recent users (last 10)
        const users = await db.collection('users')
            .find({})
            .sort({ createdAt: -1 })
            .limit(10)
            .toArray();

        return NextResponse.json({
            users: users.map(user => ({
                id: user._id.toString(),
                name: user.name,
                email: user.email,
                role: user.role,
                status: 'Active', // You can add an active status field to users collection
                date: user.createdAt?.toISOString().split('T')[0] || 'N/A'
            }))
        });
    } catch (error) {
        console.error('Users fetch error:', error);
        return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 });
    }
}
