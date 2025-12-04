import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, GithubAuthProvider, OAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getFunctions } from 'firebase/functions';

// Firebase configuration - these should be environment variables in production
const firebaseConfig = {
  apiKey: "demo-api-key",
  authDomain: "flowforge-ai-demo.firebaseapp.com", 
  projectId: "flowforge-ai-demo",
  storageBucket: "flowforge-ai-demo.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:demo123456"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const functions = getFunctions(app);

// OAuth providers
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();

// Microsoft OAuth provider
export const microsoftProvider = new OAuthProvider('microsoft.com');
microsoftProvider.setCustomParameters({
  tenant: 'common' // Allow both personal and work accounts
});

// Configure OAuth providers
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

githubProvider.setCustomParameters({
  allow_signup: 'true'
});

export default app;
