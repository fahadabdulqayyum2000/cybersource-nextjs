'use client';

import { useState } from 'react';

export default function SignatureTestPage() {
  const [testResult, setTestResult] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const testSignature = async () => {
    setIsLoading(true);
    setTestResult('Testing signature generation...\n');
    
    try {
      // Test with minimal data to debug signature
      const response = await fetch('/api/signature-test', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          test: true
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        setTestResult(prev => prev + `✅ SIGNATURE TEST SUCCESS!\n\nDebug Info:\n${JSON.stringify(data.debug, null, 2)}`);
      } else {
        setTestResult(prev => prev + `❌ SIGNATURE TEST FAILED!\nError: ${data.error}\n\nDebug Info:\n${JSON.stringify(data.debug, null, 2)}`);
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
          <h1 className="text-2xl font-bold mb-6">CyberSource Signature Test</h1>
          
          <div className="mb-6">
            <p className="text-gray-600 mb-4">
              This page tests the signature generation to help debug authentication issues.
            </p>
            <button
              onClick={testSignature}
              disabled={isLoading}
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Testing...' : 'Test Signature Generation'}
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
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">Common Authentication Issues</h3>
            <ul className="text-sm text-yellow-700 list-disc list-inside space-y-1">
              <li>Secret key needs to be base64 decoded</li>
              <li>Signature string order is incorrect</li>
              <li>Headers don't match signature headers</li>
              <li>Timestamp format is wrong</li>
              <li>API key is inactive in EBC2</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
