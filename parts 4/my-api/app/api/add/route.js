import { NextResponse } from "next/server";

export async function POST(request) {
    let data = await request.json();  // import data fromn pages.js
     console.log(data)
return NextResponse.json({success: true, data});

    
}