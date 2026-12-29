import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  // Basic validation
  if (!body.name || !body.mobile || !body.goal) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }
  
  // In-memory rate limiting could be complex without external storage, 
  // skipping complex implementation for now, just logging.
  console.log('Consultation request:', body);

  return NextResponse.json({ message: 'Success' });
}
