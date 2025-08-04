# Deploy to Netlify

## Quick Deployment Steps

1. **Build your app locally**:
   ```bash
   npm run build
   ```

2. **Deploy via Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   netlify login
   netlify deploy --dir=dist
   ```

3. **Set Environment Variable**:
   - Go to your Netlify dashboard
   - Navigate to Site settings > Environment variables
   - Add:
     - **Key**: `VITE_API_URL`
     - **Value**: `https://ai-content-extractor-assignment-server-production.up.railway.app`

4. **Deploy to production**:
   ```bash
   netlify deploy --dir=dist --prod
   ```

## Alternative: Deploy via GitHub

1. **Go to [netlify.com](https://netlify.com)**
2. **Click "New site from Git"**
3. **Connect your GitHub repository**
4. **Set build settings**:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. **Add environment variable** `VITE_API_URL`
6. **Deploy!**

Your app will be live at: `https://your-app-name.netlify.app` 