// CyberSource HTTP Client
// Using direct HTTP requests instead of the problematic SDK

import crypto from 'crypto';

export interface CyberSourceConfig {
  merchantID: string;
  keyId: string;
  secretKey: string;
  runEnvironment: string;
}

export interface PaymentRequest {
  amount: string;
  currency: string;
  cardNumber: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
}

export interface PaymentResponse {
  id: string;
  status: string;
  statusInformation?: {
    reason: string;
    message: string;
  };
  processorInformation?: {
    responseCode: string;
    responseMessage: string;
  };
}

class CyberSourceClient {
  private config: CyberSourceConfig;

  constructor(config: CyberSourceConfig) {
    this.config = config;
  }

  private generateDigest(payload: string): string {
    const hash = crypto.createHash('sha256').update(payload).digest('base64');
    return `SHA-256=${hash}`;
  }

  private generateSignature(method: string, resourcePath: string, payload: string, timestamp: string, digest: string): string {
    // Create the signature string according to CyberSource requirements
    // Order matters: host, date, (request-target), digest, v-c-merchant-id
    const signatureString = `host: ${this.config.runEnvironment}\n` +
                           `date: ${timestamp}\n` +
                           `(request-target): ${method.toLowerCase()} ${resourcePath}\n` +
                           `digest: ${digest}\n` +
                           `v-c-merchant-id: ${this.config.merchantID}`;

    console.log('Signature String:', signatureString);
    console.log('Secret Key (first 10 chars):', this.config.secretKey.substring(0, 10) + '...');

    // Try both raw secret key and base64 decoded secret key
    let signature: string;
    try {
      // First try with base64 decoded secret key
      const decodedSecret = Buffer.from(this.config.secretKey, 'base64');
      signature = crypto
        .createHmac('sha256', decodedSecret)
        .update(signatureString)
        .digest('base64');
      console.log('Using base64 decoded secret key');
    } catch (error) {
      // If base64 decoding fails, use raw secret key
      signature = crypto
        .createHmac('sha256', this.config.secretKey)
        .update(signatureString)
        .digest('base64');
      console.log('Using raw secret key');
    }

    console.log('Generated Signature:', signature);
    return signature;
  }

  private async makeRequest(method: string, resourcePath: string, payload?: any): Promise<any> {
    const timestamp = new Date().toISOString();
    const payloadString = payload ? JSON.stringify(payload) : '';
    const digest = this.generateDigest(payloadString);
    const signature = this.generateSignature(method, resourcePath, payloadString, timestamp, digest);

    const headers = {
      'Content-Type': 'application/json',
      'v-c-merchant-id': this.config.merchantID,
      'Date': timestamp,
      'Host': this.config.runEnvironment,
      'Digest': digest,
      'Signature': `keyid="${this.config.keyId}", algorithm="HmacSHA256", headers="host date (request-target) digest v-c-merchant-id", signature="${signature}"`
    };

    const url = `https://${this.config.runEnvironment}${resourcePath}`;

    console.log('Making request to:', url);
    console.log('Headers:', headers);
    console.log('Payload:', payloadString);

    // Check if using placeholder credentials
    if (this.config.merchantID === 'your_merchant_id' || 
        this.config.keyId === 'your_key_id' || 
        this.config.secretKey === 'your_shared_secret') {
      throw new Error('Please update your CyberSource credentials in src/lib/cybersource-config.ts. You are currently using placeholder values.');
    }

    const response = await fetch(url, {
      method,
      headers,
      body: payloadString || undefined
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('CyberSource Error Response:', errorText);
      throw new Error(`HTTP ${response.status}: ${errorText}`);
    }

    return await response.json();
  }

  async createPayment(paymentData: PaymentRequest): Promise<PaymentResponse> {
    const payload = {
      clientReferenceInformation: {
        code: `TC${Date.now()}`
      },
      paymentInformation: {
        card: {
          number: paymentData.cardNumber,
          expirationMonth: paymentData.expiryMonth,
          expirationYear: paymentData.expiryYear,
          securityCode: paymentData.cvv
        }
      },
      orderInformation: {
        amountDetails: {
          totalAmount: paymentData.amount,
          currency: paymentData.currency
        },
        billTo: {
          firstName: "John",
          lastName: "Doe",
          address1: "1 Market St",
          locality: "San Francisco",
          administrativeArea: "CA",
          postalCode: "94105",
          country: "US",
          email: "test@cybs.com",
          phoneNumber: "4158880000"
        }
      }
    };

    return await this.makeRequest('POST', '/pts/v2/payments', payload);
  }

  async createToken(paymentData: PaymentRequest): Promise<PaymentResponse> {
    const payload = {
      clientReferenceInformation: {
        code: `TC${Date.now()}`
      },
      paymentInformation: {
        card: {
          number: paymentData.cardNumber,
          expirationMonth: paymentData.expiryMonth,
          expirationYear: paymentData.expiryYear,
          securityCode: paymentData.cvv
        }
      }
    };

    return await this.makeRequest('POST', '/tms/v2/tokens', payload);
  }
}

export default CyberSourceClient;