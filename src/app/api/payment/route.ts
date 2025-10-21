import { NextRequest, NextResponse } from 'next/server';
import CyberSourceClient from '@/lib/cybersource-client';
import { cybersourceConfig } from '@/lib/cybersource-config';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { amount, currency, cardNumber, expiryMonth, expiryYear, cvv } = body;

    // Initialize CyberSource client
    const client = new CyberSourceClient(cybersourceConfig);

    // Process payment
    const result = await client.createPayment({
      amount,
      currency: currency || 'USD',
      cardNumber,
      expiryMonth,
      expiryYear,
      cvv
    });

    return NextResponse.json({
      success: true,
      paymentId: result.id,
      status: result.status,
      response: result
    });

  } catch (error: any) {
    console.error('Payment processing error:', error);
    
    return NextResponse.json({
      success: false,
      error: error.message || 'Payment processing failed',
      details: error.response?.data || error
    }, { status: 400 });
  }
}
