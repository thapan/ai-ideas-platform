// Switch between mock and real API
// For development: use mock
// For production: use vercel

// Use mock API (current)
// export { api } from './mock';

// Use real API (uncomment when Railway is setup)
export { api } from './vercel';