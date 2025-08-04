# Deployment Configuration

## Environment Variables

To deploy this app, you need to set the following environment variable:

### For Railway Deployment:
```
VITE_API_URL=https://ai-content-extractor-assignment-server-production.up.railway.app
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
Your API is deployed at: `https://ai-content-extractor-assignment-server-production.up.railway.app/api/extract` 