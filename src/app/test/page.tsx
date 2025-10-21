'use client';

import { useState } from 'react';

export default function TestPage() {
  const [testResult, setTestResult] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const testConfiguration = async () => {
    setIsLoading(true);
    setTestResult('Testing configuration...\n');
    
    try {
      // Test with minimal payment data
      const response = await fetch('/api/payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: '1.00',
          currency: 'USD',
          cardNumber: '4111111111111111',
          expiryMonth: '12',
          expiryYear: '2025',
          cvv: '123'
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        setTestResult(prev => prev + `✅ SUCCESS!\nPayment ID: ${data.paymentId}\nStatus: ${data.status}\n\nFull Response:\n${JSON.stringify(data.response, null, 2)}`);
      } else {
        setTestResult(prev => prev + `❌ FAILED!\nError: ${data.error}\n\nDetails:\n${JSON.stringify(data.details, null, 2)}`);
      }
    } catch (error: any) {
      setTestResult(prev => prev + `❌ NETWORK ERROR!\n${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-2xl font-bold mb-6">CyberSource Integration Test</h1>
          
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-4">Configuration Status</h2>
            <div className="bg-gray-50 p-4 rounded-md">
              <p className="text-sm text-gray-600 mb-2">
                Make sure you have updated <code className="bg-gray-200 px-1 rounded">src/lib/cybersource-config.ts</code> with your actual credentials:
              </p>
              <ul className="text-sm text-gray-600 list-disc list-inside space-y-1">
                <li>Merchant ID from EBC2 portal</li>
                <li>Key ID from EBC2 portal</li>
                <li>Secret Key from EBC2 portal</li>
              </ul>
            </div>
          </div>

          <div className="mb-6">
            <button
              onClick={testConfiguration}
              disabled={isLoading}
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Testing...' : 'Test Payment Integration'}
            </button>
          </div>

          {testResult && (
            <div className="bg-gray-50 p-4 rounded-md">
              <h3 className="text-lg font-semibold mb-2">Test Results</h3>
              <pre className="text-sm whitespace-pre-wrap overflow-auto max-h-96">
                {testResult}
              </pre>
            </div>
          )}

          <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-md p-4">
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">Next Steps</h3>
            <ol className="text-sm text-yellow-700 list-decimal list-inside space-y-1">
              <li>Get your credentials from CyberSource EBC2 portal</li>
              <li>Update the configuration file with real credentials</li>
              <li>Test the integration with this button</li>
              <li>If successful, visit the main payment page</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
