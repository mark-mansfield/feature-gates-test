import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { FeatureProvider, useFeature } from "feature-gates/react";
import { Sparkles, Flag, CheckCircle, XCircle } from "lucide-react";
import "./index.css";

type DevModule = typeof import("feature-gates/dev");

/**
 * DevPanel component - only rendered in dev mode.
 * Uses dynamic import so it tree-shakes out of production builds.
 */
function DevPanelLoader() {
  const [devModule, setDevModule] = useState<DevModule | null>(null);

  useEffect(() => {
    if (!import.meta.env.DEV) return;
    void import("feature-gates/dev").then((m) => {
      setDevModule(m);
    });
  }, []);

  if (!import.meta.env.DEV) return null;
  if (!devModule) return null;

  const { DevPanel, getSidecarUrlFromEnv } = devModule;
  const sidecarUrl = getSidecarUrlFromEnv(import.meta.env);
  return <DevPanel sidecarUrl={sidecarUrl} />;
}

/**
 * Demo component that shows different UI based on the `hello-feature` gate.
 */
function FeatureDemo() {
  const isFeatureOn = useFeature("hello-feature");

  return (
    <div
      className={`mt-6 p-6 rounded-xl border-2 transition-all duration-300 ${
        isFeatureOn
          ? "bg-green-50 border-green-500"
          : "bg-red-50 border-red-400"
      }`}
    >
      <div className="flex items-center gap-2 mb-3">
        <Flag className="w-5 h-5 text-gray-600" />
        <h2 className="text-lg font-semibold">
          Feature Gate: <code className="bg-gray-200 px-2 py-0.5 rounded text-sm">hello-feature</code>
        </h2>
      </div>
      
      <div className="flex items-center gap-2 text-lg">
        {isFeatureOn ? (
          <>
            <CheckCircle className="w-6 h-6 text-green-600" />
            <span className="text-green-700 font-bold">Feature is ON - New experience enabled!</span>
          </>
        ) : (
          <>
            <XCircle className="w-6 h-6 text-red-600" />
            <span className="text-red-700 font-bold">Feature is OFF - Default experience</span>
          </>
        )}
      </div>
      
      <p className="mt-3 text-sm text-gray-600">
        Toggle <code className="bg-gray-200 px-1 rounded">hello-feature</code> in the DevPanel to see this change instantly.
      </p>
    </div>
  );
}

/**
 * Main app - zero config!
 * FeatureProvider auto-detects dev mode and connects to sidecar.
 */
function MyComponent() {
  return (
    <div className="space-y-6">
      <FeatureDemo />
      <DevPanelLoader />
    </div>
  );
}

function App() {
  return (
    <FeatureProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="w-8 h-8 text-indigo-600" />
              <h1 className="text-3xl font-bold text-gray-800">Hello World</h1>
            </div>
            <p className="text-gray-500 mb-6">
              Feature Gates Test App with Vite + React + TypeScript + Tailwind
            </p>
            
            <MyComponent />
          </div>
        </div>
      </div>
    </FeatureProvider>
  );
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
