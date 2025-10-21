import PaymentForm from '@/components/PaymentForm';

export default function PaymentPage() {
  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            CyberSource Payment Integration
          </h1>
          <p className="text-gray-600">
            Test payment processing with CyberSource sandbox
          </p>
        </div>
        
        <PaymentForm />
        
        <div className="mt-8 max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Test Card Numbers</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Visa</h3>
                <p className="text-gray-600">4111111111111111</p>
                <p className="text-gray-500">CVV: Any 3 digits</p>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Mastercard</h3>
                <p className="text-gray-600">5555555555554444</p>
                <p className="text-gray-500">CVV: Any 3 digits</p>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">American Express</h3>
                <p className="text-gray-600">378282246310005</p>
                <p className="text-gray-500">CVV: Any 4 digits</p>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Discover</h3>
                <p className="text-gray-600">6011111111111117</p>
                <p className="text-gray-500">CVV: Any 3 digits</p>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-4">
              Use any future expiry date. These are test card numbers that won't charge real money.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
