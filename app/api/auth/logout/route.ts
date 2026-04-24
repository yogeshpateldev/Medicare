import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
    try {
        // Get user ID from token before logging out
        const token = req.cookies.get('token')?.value;
        let userId: string | undefined;

        if (token) {
            try {
                const { verifyToken } = await import('@/lib/auth/jwt');
                const payload = await verifyToken(token);
                if (payload) {
                    userId = payload.userId;
                }
            } catch (e) {
                // Ignore token errors during logout
            }
        }

        // Log activity
        if (userId) {
            const { logActivity } = await import('@/lib/activity-logger');
            await logActivity('logout', userId, undefined, req);
        }

        const response = NextResponse.json({ message: 'Logged out successfully' });

        // Clear the token cookie
        response.cookies.delete('token');

        return response;
    } catch (error) {
        console.error('Logout error:', error);
        const response = NextResponse.json({ message: 'Logged out successfully' });
        response.cookies.delete('token');
        return response;
    }
}
