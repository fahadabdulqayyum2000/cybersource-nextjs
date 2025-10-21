// CyberSource Configuration
// Replace these values with your actual credentials from EBC2

export const cybersourceConfig = {
  merchantID: process.env.CYBERSOURCE_MERCHANT_ID || 'ocreateo_1760962517',
  keyId: process.env.CYBERSOURCE_KEY_ID || '3826807f-4f59-47b9-891a-d1e06b770820',
  secretKey: process.env.CYBERSOURCE_SECRET_KEY || 'x6ZSH/E8eWNj4t8ycmBCVZadcIrDwOUNthW5HHw/Dvc=',
  runEnvironment: process.env.CYBERSOURCE_RUN_ENVIRONMENT || 'apitest.cybersource.com'
};

// Debug: Log configuration (remove in production)
if (process.env.NODE_ENV === 'development') {
  console.log('CyberSource Config:', {
    merchantID: cybersourceConfig.merchantID,
    keyId: cybersourceConfig.keyId,
    secretKey: cybersourceConfig.secretKey ? '***hidden***' : 'NOT_SET',
    runEnvironment: cybersourceConfig.runEnvironment
  });
}

// Environment variables you need to set:
// CYBERSOURCE_MERCHANT_ID=your_actual_merchant_id
// CYBERSOURCE_KEY_ID=your_actual_key_id  
// CYBERSOURCE_SECRET_KEY=your_actual_secret_key
// CYBERSOURCE_RUN_ENVIRONMENT=apitest.cybersource.com
