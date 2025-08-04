# Deploy to Vercel

## Quick Deployment Steps

1. **Install Vercel CLI** (if not installed):
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel
   ```

4. **Set Environment Variable**:
   - Go to your Vercel dashboard
   - Navigate to your project settings
   - Add environment variable:
     - **Name**: `VITE_API_URL`
     - **Value**: `https://ai-content-extractor-assignment-server-production.up.railway.app`

5. **Redeploy** (after setting environment variable):
   ```bash
   vercel --prod
   ```

## Alternative: Deploy via GitHub

1. **Push your code to GitHub** (already done)
2. **Connect your GitHub repo to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Set environment variable `VITE_API_URL`
   - Deploy!

Your app will be live at: `https://your-app-name.vercel.app` 