import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db/mongodb';
import { verifyPassword, generateToken } from '@/lib/auth/jwt';
import { loginSchema } from '@/lib/validation/schemas';
import { User } from '@/lib/db/schemas';

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        // Validate input
        const validatedData = loginSchema.parse(body);

        const db = await getDatabase();
        const usersCollection = db.collection<User>('users');

        // Find user
        const user = await usersCollection.findOne({ email: validatedData.email });

        if (!user) {
            return NextResponse.json(
                { error: 'Invalid email or password' },
                { status: 401 }
            );
        }

        // Verify password
        const isValidPassword = await verifyPassword(validatedData.password, user.password);

        if (!isValidPassword) {
            return NextResponse.json(
                { error: 'Invalid email or password' },
                { status: 401 }
            );
        }

        // Generate token
        const token = await generateToken({
            userId: user._id!.toString(),
            email: user.email,
            role: user.role,
        });

        // Update last login timestamp
        await usersCollection.updateOne(
            { _id: user._id },
            { $set: { lastLogin: new Date() } }
        );

        // Log activity
        const { logActivity } = await import('@/lib/activity-logger');
        await logActivity('login', user._id, { email: user.email }, req);

        const response = NextResponse.json({
            message: 'Login successful',
            user: {
                id: user._id,
                email: user.email,
                name: user.name,
                role: user.role,
            },
        });

        // Set HttpOnly Cookie
        // Set HttpOnly Cookie (Session Cookie - expires when browser closes)
        response.cookies.set({
            name: 'token',
            value: token,
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
            // maxAge removed to make it a session cookie
        });

        return response;

    } catch (error: any) {
        console.error('Login error:', error);

        if (error.name === 'ZodError') {
            return NextResponse.json(
                { error: 'Invalid input', details: error.errors },
                { status: 400 }
            );
        }

        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
