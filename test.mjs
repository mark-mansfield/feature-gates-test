// Test core imports
import { GateStore, gateStore, initGates } from 'feature-gates/core';
console.log('core imports:', typeof GateStore, typeof gateStore, typeof initGates);

// Test react imports  
import { FeatureProvider, useGateStore, useFeature } from 'feature-gates/react';
console.log('react imports:', typeof FeatureProvider, typeof useGateStore, typeof useFeature);

// Test web-component imports
import 'feature-gates/web-component';
console.log('web-component imported');

console.log('\n✓ All imports successful!');
