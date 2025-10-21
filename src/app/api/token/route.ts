import { NextRequest, NextResponse } from 'next/server';
import CyberSourceClient from '@/lib/cybersource-client';
import { cybersourceConfig } from '@/lib/cybersource-config';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { cardNumber, expiryMonth, expiryYear, cvv } = body;

    // Initialize CyberSource client
    const client = new CyberSourceClient(cybersourceConfig);

    // Create token
    const result = await client.createToken({
      amount: '0.00', // Not needed for token creation
      currency: 'USD', // Not needed for token creation
      cardNumber,
      expiryMonth,
      expiryYear,
      cvv
    });

    return NextResponse.json({
      success: true,
      tokenId: result.id,
      status: result.status,
      response: result
    });

  } catch (error: any) {
    console.error('Token creation error:', error);
    
    return NextResponse.json({
      success: false,
      error: error.message || 'Token creation failed',
      details: error.response?.data || error
    }, { status: 400 });
  }
}
