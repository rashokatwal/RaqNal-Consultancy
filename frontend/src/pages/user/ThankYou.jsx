import React, { useEffect, useState } from "react";
import { useNavigation } from "../../contexts/NavigationContext";
import PageWrapper from "../../comoponents/PageWrapper";

export default function ThankYou() {
  const { navigate } = useNavigation();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let timeLeft = 5; // seconds
    const interval = setInterval(() => {
      setProgress(((5 - timeLeft + 1) / 5) * 100);
      timeLeft--;
      if (timeLeft < 1) {
        clearInterval(interval);
        navigate("/");
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [navigate]);

  return (
    <PageWrapper>
      <div className="flex flex-col items-center justify-center min-h-screen px-4 bg-(--background-color)">
        <div className="w-full max-w-lg p-8 text-center rounded-2xl animate-fadeIn">
          {/* Animated checkmark */}
          <div className="flex justify-center mb-6">
            <div className="flex items-center justify-center bg-(--accent-color) rounded-full w-35 h-35">
              <svg
                className="text-(--primary-color) w-25 h-25"
                viewBox="0 0 52 52"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  cx="26"
                  cy="26"
                  r="25"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="157"
                  strokeDashoffset="157"
                  className="animate-circle"
                />
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14 27l7 7 17-17"
                  strokeDasharray="48"
                  strokeDashoffset="48"
                  className="animate-check"
                />
              </svg>
            </div>
          </div>

          <h1 className="mb-5 text-3xl font-semibold text-(--secondary-color)">
            Application Submitted
          </h1>
          <p className="w-full mb-6 text-gray-600">
            Thank you for your submission. <br></br>We will review your application and get back to you shortly.
          </p>

          {/* Progress bar */}
          <div className="w-full h-1 overflow-hidden bg-gray-200 rounded-full">
            <div
              className="bg-(--primary-color) h-2.5 transition-all duration-1000 ease-linear"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="mt-2 text-sm text-gray-500">
            Redirecting to home in {Math.ceil(5 - (progress / 100) * 5)}s...
          </p>
        </div>
      </div>
    </PageWrapper>
  );
}
