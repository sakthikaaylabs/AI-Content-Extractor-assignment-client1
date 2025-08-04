# Deployment Configuration

## Environment Variables

To deploy this app, you need to set the following environment variable:

### For Railway Deployment:
```
VITE_API_URL=https://your-railway-app-url.railway.app
```

### For Local Development:
```
VITE_API_URL=http://localhost:5000
```

## Deployment Steps

1. **Set Environment Variable**: Add `VITE_API_URL` with your Railway API URL
2. **Build the App**: `npm run build`
3. **Deploy**: Push to your deployment platform

## Railway API URL
Replace `your-railway-app-url` with your actual Railway app URL from your Railway dashboard. 