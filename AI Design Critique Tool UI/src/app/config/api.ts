// API Configuration
// Update this with your deployed backend URL

export const API_CONFIG = {
  // For local development
  development: 'http://localhost:3001',
  
  // For production (Vercel serverless functions)
  production: '', // Will use relative path /api/...
  
  // Custom backend URL (Railway, AWS, etc.)
  custom: process.env.VITE_API_URL || '',
};

export const getApiUrl = () => {
  // If custom URL is set, use it
  if (API_CONFIG.custom) {
    return API_CONFIG.custom;
  }
  
  // In production on Vercel, use relative path
  if (import.meta.env.PROD) {
    return API_CONFIG.production;
  }
  
  // In development, use localhost
  return API_CONFIG.development;
};

export const API_ENDPOINTS = {
  analyzeDesign: '/api/analyze-design',
};
