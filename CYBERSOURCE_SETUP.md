# CyberSource Integration Setup Guide

## 🎉 Integration Complete!

Your CyberSource payment integration is now set up. Here's what you need to do to get it working:

## 📋 Required Credentials from EBC2

You need to get these credentials from your CyberSource EBC2 portal:

1. **Merchant ID** - Found in your merchant profile
2. **Key ID** - Your API key identifier  
3. **Secret Key** - Your API secret for authentication

## 🔧 Configuration Steps

### Step 1: Update Configuration File
Edit `src/lib/cybersource-config.ts` and replace the placeholder values:

```typescript
export const cybersourceConfig = {
  authenticationType: 'http_signature',
  merchantID: 'YOUR_ACTUAL_MERCHANT_ID',        // Replace this
  keyId: 'YOUR_ACTUAL_KEY_ID',                  // Replace this  
  secretKey: 'YOUR_ACTUAL_SECRET_KEY',          // Replace this
  runEnvironment: 'apitest.cybersource.com'
};
```

### Step 2: Set Environment Variables (Recommended)
Create a `.env.local` file in your project root:

```bash
CYBERSOURCE_MERCHANT_ID=your_actual_merchant_id
CYBERSOURCE_KEY_ID=your_actual_key_id
CYBERSOURCE_SECRET_KEY=your_actual_secret_key
CYBERSOURCE_RUN_ENVIRONMENT=apitest.cybersource.com
```

## 🧪 Testing

### Test Card Numbers
Use these test card numbers (they won't charge real money):

- **Visa**: 4111111111111111
- **Mastercard**: 5555555555554444  
- **American Express**: 378282246310005
- **Discover**: 6011111111111117

Use any future expiry date and any CVV.

### Running the Application
```bash
npm run dev
```

Then visit:
- **Home**: http://localhost:3000
- **Payment Test**: http://localhost:3000/payment

## 🔍 Features Included

✅ **Payment Processing API** (`/api/payment`) - Process direct payments
✅ **Token Creation API** (`/api/token`) - Create payment tokens
✅ **Payment Form Component** - Complete form with validation
✅ **Test Card Numbers** - Built-in test card reference
✅ **Error Handling** - Comprehensive error messages
✅ **Responsive Design** - Works on all devices

## 🚀 Next Steps

1. **Get your credentials** from EBC2 portal
2. **Update the configuration** with your actual values
3. **Test the integration** with test card numbers
4. **Customize the form** as needed for your use case
5. **Deploy to production** when ready

## 📚 API Endpoints

- `POST /api/payment` - Process a payment
- `POST /api/token` - Create a payment token

## 🛡️ Security Notes

- Never commit real credentials to version control
- Use environment variables for production
- Always validate input on both client and server
- Consider implementing additional fraud protection

## 📖 Documentation

- [CyberSource Developer Portal](https://developer.cybersource.com/)
- [REST API Documentation](https://developer.cybersource.com/docs)
- [Test Card Numbers](https://developer.cybersource.com/docs)

---

**Need help?** Check the CyberSource documentation or contact their support team.
