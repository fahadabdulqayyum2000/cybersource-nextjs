import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { cybersourceConfig } from '@/lib/cybersource-config';

export async function POST(request: NextRequest) {
  try {
    const timestamp = new Date().toISOString();
    const payload = { test: true };
    const payloadString = JSON.stringify(payload);
    const digest = `SHA-256=${crypto.createHash('sha256').update(payloadString).digest('base64')}`;
    
    // Generate signature string
    const signatureString = `host: ${cybersourceConfig.runEnvironment}\n` +
                           `date: ${timestamp}\n` +
                           `(request-target): post /pts/v2/payments\n` +
                           `digest: ${digest}\n` +
                           `v-c-merchant-id: ${cybersourceConfig.merchantID}`;

    // Try both signature methods
    const rawSignature = crypto
      .createHmac('sha256', cybersourceConfig.secretKey)
      .update(signatureString)
      .digest('base64');

    let decodedSignature = '';
    try {
      const decodedSecret = Buffer.from(cybersourceConfig.secretKey, 'base64');
      decodedSignature = crypto
        .createHmac('sha256', decodedSecret)
        .update(signatureString)
        .digest('base64');
    } catch (error) {
      decodedSignature = 'Failed to decode secret key';
    }

    return NextResponse.json({
      success: true,
      debug: {
        timestamp,
        digest,
        signatureString,
        merchantID: cybersourceConfig.merchantID,
        keyId: cybersourceConfig.keyId,
        secretKeyPreview: cybersourceConfig.secretKey.substring(0, 10) + '...',
        rawSignature,
        decodedSignature,
        headers: {
          'Content-Type': 'application/json',
          'v-c-merchant-id': cybersourceConfig.merchantID,
          'Date': timestamp,
          'Host': cybersourceConfig.runEnvironment,
          'Digest': digest,
          'Signature': `keyid="${cybersourceConfig.keyId}", algorithm="HmacSHA256", headers="host date (request-target) digest v-c-merchant-id", signature="${rawSignature}"`
        }
      }
    });

  } catch (error: any) {
    return NextResponse.json({
      success: false,
      error: error.message,
      debug: {
        error: error.message,
        stack: error.stack
      }
    }, { status: 400 });
  }
}
