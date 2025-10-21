'use client';

import { useState, useEffect } from 'react';

export default function CredentialsPage() {
  const [configStatus, setConfigStatus] = useState<any>(null);

  useEffect(() => {
    // Check configuration status
    fetch('/api/config-status')
      .then(res => res.json())
      .then(data => setConfigStatus(data))
      .catch(err => setConfigStatus({ error: err.message }));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-2xl font-bold mb-6">CyberSource Credentials Setup</h1>
          
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-4">Current Configuration Status</h2>
            <div className="bg-gray-50 p-4 rounded-md">
              {configStatus ? (
                <div className="space-y-2">
                  <div className="flex items-center">
                    <span className="w-32 text-sm font-medium">Merchant ID:</span>
                    <span className={`text-sm ${configStatus.merchantID === 'your_merchant_id' ? 'text-red-600' : 'text-green-600'}`}>
                      {configStatus.merchantID === 'your_merchant_id' ? '❌ Not Set' : '✅ Configured'}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-32 text-sm font-medium">Key ID:</span>
                    <span className={`text-sm ${configStatus.keyId === 'your_key_id' ? 'text-red-600' : 'text-green-600'}`}>
                      {configStatus.keyId === 'your_key_id' ? '❌ Not Set' : '✅ Configured'}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-32 text-sm font-medium">Secret Key:</span>
                    <span className={`text-sm ${configStatus.secretKey === 'your_shared_secret' ? 'text-red-600' : 'text-green-600'}`}>
                      {configStatus.secretKey === 'your_shared_secret' ? '❌ Not Set' : '✅ Configured'}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-32 text-sm font-medium">Environment:</span>
                    <span className="text-sm text-blue-600">{configStatus.runEnvironment}</span>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-gray-600">Loading configuration...</p>
              )}
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-4">How to Get Your Credentials</h2>
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
                <h3 className="font-semibold text-blue-800 mb-2">Step 1: Access EBC2 Portal</h3>
                <p className="text-sm text-blue-700">
                  You're already at: <code className="bg-blue-100 px-1 rounded">https://ebc2test.cybersource.com/ebc2</code>
                </p>
              </div>
              
              <div className="bg-green-50 border border-green-200 rounded-md p-4">
                <h3 className="font-semibold text-green-800 mb-2">Step 2: Find Your Merchant ID</h3>
                <p className="text-sm text-green-700">
                  Look for "Merchant ID" or "Merchant Profile" in the top section of your EBC2 dashboard.
                </p>
              </div>
              
              <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
                <h3 className="font-semibold text-yellow-800 mb-2">Step 3: Get API Credentials</h3>
                <p className="text-sm text-yellow-700 mb-2">
                  Look for one of these sections in your EBC2 portal:
                </p>
                <ul className="text-sm text-yellow-700 list-disc list-inside ml-4">
                  <li>Security → API Keys</li>
                  <li>Integration → REST API</li>
                  <li>Developer Tools → API Management</li>
                  <li>Payment Services → Tokenization</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-4">Update Configuration</h2>
            <div className="bg-gray-50 p-4 rounded-md">
              <p className="text-sm text-gray-600 mb-2">
                Edit the file: <code className="bg-gray-200 px-1 rounded">src/lib/cybersource-config.ts</code>
              </p>
              <pre className="text-xs bg-gray-100 p-2 rounded overflow-x-auto">
{`export const cybersourceConfig = {
  merchantID: 'YOUR_ACTUAL_MERCHANT_ID',     // Replace this
  keyId: 'YOUR_ACTUAL_KEY_ID',              // Replace this  
  secretKey: 'YOUR_ACTUAL_SECRET_KEY',      // Replace this
  runEnvironment: 'apitest.cybersource.com'
};`}
              </pre>
            </div>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-md p-4">
            <h3 className="font-semibold text-red-800 mb-2">⚠️ Important</h3>
            <p className="text-sm text-red-700">
              The "Invalid Json Request" error you're seeing is because you're using placeholder credentials. 
              CyberSource rejects requests with invalid credentials, which causes this error.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
