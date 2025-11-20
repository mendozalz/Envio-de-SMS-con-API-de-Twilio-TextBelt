import { NextResponse } from "next/server";

export async function POST(request) {
    try {
        const data = await request.json();
        
        const response = await fetch('https://textbelt.com/text', {
            method: 'post',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                phone: data.phoneNumber,
                message: data.message,
                key: 'textbelt',
            }),
        });

        const result = await response.json();

        if (result.success) {
            return NextResponse.json({ message: 'Message sent' });
        } else {
            console.log(result);
            return NextResponse.json({ message: 'Error sending message: ' + (result.error || 'Unknown error') }, { status: 400 });
        }
    } catch (error) {
        console.log(error);
        return NextResponse.json({ message: 'Error sending message' }, { status: 500 });
    }   
}