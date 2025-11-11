"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  FaIdCard,
  FaLinkedin,
  FaFacebook,
  FaCamera,
  FaCheck,
  FaUpload,
} from "react-icons/fa";
import { FaShield } from "react-icons/fa6";

export default function VerifyIdentityPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const verificationMethod = searchParams.get("method") || "government_id";

  const [verificationStep, setVerificationStep] = useState(1);
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const verificationMethods = {
    government_id: {
      title: "Government ID Verification",
      description:
        "Upload a photo of your passport, driver's license, or national ID",
      steps: [
        "Take a clear photo of your government ID",
        "Ensure all information is readable",
        "Take a selfie for face matching",
        "Submit for verification",
      ],
      icon: FaIdCard,
    },
    social: {
      title: "Social Verification",
      description: "Verify your identity through LinkedIn or Facebook",
      steps: [
        "Connect your LinkedIn or Facebook account",
        "We'll verify your profile information",
        "Check for consistent identity data",
        "Complete verification",
      ],
      icon: FaLinkedin,
    },
    face_match: {
      title: "Face Match Verification",
      description: "Advanced face recognition for enhanced security",
      steps: [
        "Take a clear selfie in good lighting",
        "Follow the on-screen instructions",
        "Our AI will match with your profile",
        "Complete the verification process",
      ],
      icon: FaCamera,
    },
  };

  const currentMethod = verificationMethods[verificationMethod];

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setUploadedFiles(files);
  };

  const handleSubmit = () => {
    // In real app, handle verification submission
    router.push("/onboarding");
  };

  return (
    <div className="max-w-2xl w-full space-y-8 mt-16">
      <div className="text-center">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <currentMethod.icon className="w-8 h-8 text-blue-600" />
        </div>
        <h2 className="text-3xl font-extrabold text-gray-900">
          Verify Your Identity
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          {currentMethod.description}
        </p>
      </div>

      {/* Progress Steps */}
      <div className="flex justify-between items-center mb-8">
        {currentMethod.steps.map((step, index) => (
          <div key={index} className="flex flex-col items-center flex-1">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                index + 1 <= verificationStep
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-500"
              }`}
            >
              {index + 1 < verificationStep ? (
                <FaCheck className="w-4 h-4" />
              ) : (
                index + 1
              )}
            </div>
            <div className="text-xs text-gray-500 text-center mt-2 hidden sm:block">
              {step}
            </div>
            {index < currentMethod.steps.length - 1 && (
              <div
                className={`flex-1 h-1 mt-4 ${
                  index + 1 < verificationStep ? "bg-blue-600" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Verification Content */}
      <div className="card">
        {verificationStep === 1 && (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">
              Step 1: Prepare Your Document
            </h3>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-blue-900 mb-2">
                Requirements:
              </h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Document must be valid and not expired</li>
                <li>• All text must be clear and readable</li>
                <li>• Photo must be in color and well-lit</li>
                <li>• Entire document must be visible in the frame</li>
              </ul>
            </div>

            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-blue-400 transition-colors">
              <FaUpload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-2">
                Click to upload your document
              </p>
              <p className="text-sm text-gray-500">JPG, PNG, or PDF, max 5MB</p>
              <input
                type="file"
                onChange={handleFileUpload}
                className="hidden"
                id="document-upload"
                accept=".jpg,.jpeg,.png,.pdf"
              />
              <label
                htmlFor="document-upload"
                className="btn-primary mt-4 inline-block"
              >
                Choose File
              </label>
            </div>
          </div>
        )}

        {verificationStep === 2 && (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">
              Step 2: Take a Selfie
            </h3>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h4 className="font-semibold text-yellow-900 mb-2">
                Tips for a good selfie:
              </h4>
              <ul className="text-sm text-yellow-800 space-y-1">
                <li>• Face the camera directly in good lighting</li>
                <li>• Remove hats and sunglasses</li>
                <li>• Ensure your face is clearly visible</li>
                <li>• Use a neutral background</li>
              </ul>
            </div>

            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <FaCamera className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">
                Camera access required for face verification
              </p>
              <button className="btn-primary mt-4">Start Camera</button>
            </div>
          </div>
        )}

        {verificationStep === 3 && (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">
              Step 3: Review & Submit
            </h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <FaIdCard className="w-8 h-8 text-green-500" />
                  <div>
                    <div className="font-medium text-gray-900">
                      Document Uploaded
                    </div>
                    <div className="text-sm text-gray-600">
                      Verified and readable
                    </div>
                  </div>
                </div>
                <FaCheck className="w-5 h-5 text-green-500" />
              </div>

              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <FaCamera className="w-8 h-8 text-green-500" />
                  <div>
                    <div className="font-medium text-gray-900">
                      Selfie Captured
                    </div>
                    <div className="text-sm text-gray-600">
                      Face clearly visible
                    </div>
                  </div>
                </div>
                <FaCheck className="w-5 h-5 text-green-500" />
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="font-semibold text-green-900 mb-2">
                Ready to Submit!
              </h4>
              <p className="text-sm text-green-800">
                Your verification documents are ready. Click submit to complete
                the process. Verification typically takes 1-2 business days.
              </p>
            </div>
          </div>
        )}

        <div className="flex justify-between pt-6 border-t border-gray-200 mt-6">
          <button
            onClick={() => setVerificationStep(verificationStep - 1)}
            disabled={verificationStep === 1}
            className="btn-outline disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Back
          </button>

          {verificationStep < 3 ? (
            <button
              onClick={() => setVerificationStep(verificationStep + 1)}
              className="btn-primary"
            >
              Continue
            </button>
          ) : (
            <button onClick={handleSubmit} className="btn-secondary">
              Submit Verification
            </button>
          )}
        </div>
      </div>

      {/* Security Notice */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <FaShield className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
          <div>
            <h4 className="font-semibold text-blue-900 mb-1">
              Your Security Matters
            </h4>
            <p className="text-sm text-blue-800">
              All documents are encrypted and stored securely. We only use this
              information for verification purposes and never share it with
              third parties without your consent.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
