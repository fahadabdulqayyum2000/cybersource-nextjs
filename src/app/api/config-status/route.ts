import { NextResponse } from 'next/server';
import { cybersourceConfig } from '@/lib/cybersource-config';

export async function GET() {
  return NextResponse.json({
    merchantID: cybersourceConfig.merchantID,
    keyId: cybersourceConfig.keyId,
    secretKey: cybersourceConfig.secretKey,
    runEnvironment: cybersourceConfig.runEnvironment,
    isConfigured: !(
      cybersourceConfig.merchantID === 'your_merchant_id' ||
      cybersourceConfig.keyId === 'your_key_id' ||
      cybersourceConfig.secretKey === 'your_shared_secret'
    )
  });
}
