# Google OAuth Setup Guide for HMS

## Quick Setup (5 minutes)

### Step 1: Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click "Select a project" → "New Project"
3. Name it "HMS OAuth" and click "Create"

### Step 2: Enable Google+ API

1. In your project, go to "APIs & Services" → "Library"
2. Search for "Google+ API" and click on it
3. Click "Enable"

### Step 3: Create OAuth 2.0 Credentials

1. Go to "APIs & Services" → "Credentials"
2. Click "Create Credentials" → "OAuth 2.0 Client IDs"
3. Choose "Web application"
4. Name: "HMS Web Client"
5. **Authorized JavaScript origins:**
   - `http://localhost:3000` (for development)
   - `https://yourdomain.com` (for production)
6. **Authorized redirect URIs:**
   - `http://localhost:3000` (for development)
   - `https://yourdomain.com` (for production)
7. Click "Create"

### Step 4: Copy Your Client ID

After creation, you'll see your Client ID. It looks like:
```
123456789-abcdefghijklmnop.apps.googleusercontent.com
```

### Step 5: Update Your Code

1. **Update `public/script.js` line 2:**
   ```javascript
   const GOOGLE_CLIENT_ID = 'your_actual_client_id_here';
   ```

2. **Update `public/index.html` line 108:**
   ```html
   data-client_id="your_actual_client_id_here"
   ```

3. **Update your `.env` file:**
   ```env
   GOOGLE_CLIENT_ID=your_actual_client_id_here
   GOOGLE_CLIENT_SECRET=your_actual_client_secret_here
   ```

### Step 6: Test

1. Restart your server: `npm run dev`
2. Open `http://localhost:3000`
3. You should see the Google Sign-In button
4. Click it to test the integration

## Troubleshooting

### Google Button Not Showing

1. **Check Console**: Open browser dev tools and look for errors
2. **Verify Client ID**: Make sure it's correctly set in both files
3. **Check Origins**: Ensure `http://localhost:3000` is in authorized origins
4. **Clear Cache**: Hard refresh the page (Ctrl+F5)

### "Error: popup_closed_by_user"

This is normal if you close the Google popup. Try again.

### "Error: access_denied"

User denied permission. This is normal user behavior.

### "Error: invalid_client"

Your Client ID is incorrect or not properly configured.

## Production Setup

For production deployment:

1. **Update Authorized Origins**: Add your production domain
2. **Update Redirect URIs**: Add your production domain
3. **Use HTTPS**: Google OAuth requires HTTPS in production
4. **Environment Variables**: Set production environment variables

## Security Best Practices

1. **Never commit Client Secret**: Keep it in environment variables only
2. **Use HTTPS**: Always use HTTPS in production
3. **Validate Tokens**: Always verify Google tokens on your backend
4. **Rate Limiting**: Implement rate limiting on your OAuth endpoints

## Testing Without Google OAuth

If you want to test the login system without setting up Google OAuth:

1. The fallback button will show automatically
2. Click it to see setup instructions
3. You can still use email/password login

## Common Issues

### "Google OAuth is not configured"

This means the Client ID is not set. Follow the setup steps above.

### Button appears but doesn't work

1. Check that your domain is in authorized origins
2. Verify the Client ID is correct
3. Check browser console for errors

### Works locally but not in production

1. Add your production domain to authorized origins
2. Ensure you're using HTTPS
3. Check that environment variables are set correctly

## Support

If you're still having issues:

1. Check the browser console for errors
2. Verify all configuration steps were followed
3. Test with a fresh browser session
4. Check that your Google Cloud project is active

## Example Configuration

Here's what your final configuration should look like:

**script.js:**
```javascript
const GOOGLE_CLIENT_ID = '123456789-abcdefghijklmnop.apps.googleusercontent.com';
```

**index.html:**
```html
data-client_id="123456789-abcdefghijklmnop.apps.googleusercontent.com"
```

**env:**
```env
GOOGLE_CLIENT_ID=123456789-abcdefghijklmnop.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-your-secret-here
```

## Next Steps

Once Google OAuth is working:

1. Test the complete login flow
2. Set up user profile management
3. Implement role-based access control
4. Add additional OAuth providers if needed 