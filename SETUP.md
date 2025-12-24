# 🚀 Free Vercel + PlanetScale Setup

## 1. **PlanetScale Database Setup**

```bash
# 1. Sign up at https://planetscale.com (free)
# 2. Create new database: "ai-ideas-db"
# 3. Get connection string from dashboard
# 4. Copy to .env file
```

## 2. **Install Dependencies**

```bash
npm install
npm install @prisma/client prisma @vercel/node
```

## 3. **Database Setup**

```bash
# Generate Prisma client
npm run db:generate

# Push schema to PlanetScale
npm run db:push
```

## 4. **Environment Variables**

Create `.env` file:
```env
DATABASE_URL="mysql://username:password@host/ai-ideas-db?sslaccept=strict"
```

## 5. **Vercel Deployment**

```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Login to Vercel
vercel login

# 3. Deploy
vercel

# 4. Add environment variables in Vercel dashboard
# 5. Redeploy: vercel --prod
```

## 6. **Switch to Real API**

Replace in `src/api/index.ts`:
```typescript
// Change this line:
export { api } from './index';

// To this:
export { api } from './vercel';
```

## 🎯 **Result**
- **Free MySQL database** (5GB)
- **Free hosting** on Vercel
- **Real data persistence**
- **Production ready**

## 📊 **PlanetScale Features**
- Branching (like Git for databases)
- Automatic backups
- Global edge network
- Zero-downtime schema changes