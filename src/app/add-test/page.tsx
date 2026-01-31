'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import type { NewLabTest } from '@/db/schema';

/**
 * Add Test page - form for creating new lab tests
 */
export default function AddTestPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState<Partial<NewLabTest>>({
    groupTests: '',
    testGroup: '',
    testName: '',
    testCode: '',
    labType: '',
    sampleType: '',
    containerType: '',
    bodySite: '',
    referenceInterval: '',
    gender: '',
    age: '',
    clinicalIndication: '',
    specimenTransportInfo: '',
    additionalInformation: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/lab-tests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to create lab test');
      }

      // Redirect to home page on success
      router.push('/');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <Link 
            href="/"
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            ← Back to all tests
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 bg-blue-600 text-white">
            <h1 className="text-2xl font-bold">Add New Lab Test</h1>
          </div>

          <form onSubmit={handleSubmit} className="p-6">
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-800 text-sm">{error}</p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                label="Group Tests *"
                name="groupTests"
                value={formData.groupTests || ''}
                onChange={handleChange}
                required
                placeholder="e.g., Hormone"
              />

              <FormField
                label="Test Group *"
                name="testGroup"
                value={formData.testGroup || ''}
                onChange={handleChange}
                required
                placeholder="e.g., Thyroid function test"
              />

              <FormField
                label="Test Name *"
                name="testName"
                value={formData.testName || ''}
                onChange={handleChange}
                required
                placeholder="e.g., Thyroid-stimulating hormone"
              />

              <FormField
                label="Test Code *"
                name="testCode"
                value={formData.testCode || ''}
                onChange={handleChange}
                required
                placeholder="e.g., TSH"
              />

              <FormField
                label="Lab Type"
                name="labType"
                value={formData.labType || ''}
                onChange={handleChange}
                placeholder="e.g., Clinical Chemistry"
              />

              <FormField
                label="Sample Type *"
                name="sampleType"
                value={formData.sampleType || ''}
                onChange={handleChange}
                required
                placeholder="e.g., Serum"
              />

              <FormField
                label="Container Type"
                name="containerType"
                value={formData.containerType || ''}
                onChange={handleChange}
                placeholder="e.g., Serum separator tube"
              />

              <FormField
                label="Body Site"
                name="bodySite"
                value={formData.bodySite || ''}
                onChange={handleChange}
                placeholder="e.g., Blood"
              />

              <FormField
                label="Reference Interval"
                name="referenceInterval"
                value={formData.referenceInterval || ''}
                onChange={handleChange}
                placeholder="e.g., 0.4–4.0 mIU/L"
              />

              <FormField
                label="Gender"
                name="gender"
                value={formData.gender || ''}
                onChange={handleChange}
                placeholder="e.g., All, Male, Female"
              />

              <FormField
                label="Age"
                name="age"
                value={formData.age || ''}
                onChange={handleChange}
                placeholder="e.g., Adult"
              />
            </div>

            <div className="mt-6">
              <FormField
                label="Clinical Indication"
                name="clinicalIndication"
                value={formData.clinicalIndication || ''}
                onChange={handleChange}
                textarea
                placeholder="When and why this test is ordered"
              />
            </div>

            <div className="mt-6">
              <FormField
                label="Specimen Transport Info"
                name="specimenTransportInfo"
                value={formData.specimenTransportInfo || ''}
                onChange={handleChange}
                textarea
                placeholder="Transport and storage requirements"
              />
            </div>

            <div className="mt-6">
              <FormField
                label="Additional Information"
                name="additionalInformation"
                value={formData.additionalInformation || ''}
                onChange={handleChange}
                textarea
                placeholder="Any extra notes or information"
              />
            </div>

            <div className="mt-8 flex gap-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                {isSubmitting ? 'Creating...' : 'Create Lab Test'}
              </button>
              <Link
                href="/"
                className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

/**
 * Reusable form field component
 */
function FormField({
  label,
  name,
  value,
  onChange,
  required = false,
  placeholder = '',
  textarea = false,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  required?: boolean;
  placeholder?: string;
  textarea?: boolean;
}) {
  const inputClasses = "mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      {textarea ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          placeholder={placeholder}
          rows={3}
          className={inputClasses}
        />
      ) : (
        <input
          type="text"
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          placeholder={placeholder}
          className={inputClasses}
        />
      )}
    </div>
  );
}
