# HMS Frontend Setup Guide

## Overview

The HMS frontend is a modern, responsive web application built with vanilla HTML, CSS, and JavaScript. It provides a beautiful login interface with both email/password and Google OAuth authentication.

## Features

- 🎨 **Modern UI/UX**: Beautiful, responsive design with smooth animations
- 🔐 **Dual Authentication**: Email/password and Google OAuth login
- 📱 **Mobile Responsive**: Works perfectly on all device sizes
- 🔒 **Security**: Password strength indicators and validation
- 💾 **Remember Me**: Option to remember user email
- ⚡ **Fast Loading**: Optimized for performance

## File Structure

```
public/
├── index.html          # Main login page
├── dashboard.html      # Dashboard after login
├── styles.css          # Main stylesheet
├── script.js           # JavaScript functionality
└── FRONTEND_SETUP.md   # This file
```

## Setup Instructions

### 1. Google OAuth Configuration

To enable Google OAuth login, you need to set up Google OAuth credentials:

1. **Go to Google Cloud Console**:
   - Visit [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select an existing one

2. **Enable Google+ API**:
   - Go to "APIs & Services" > "Library"
   - Search for "Google+ API" and enable it

3. **Create OAuth 2.0 Credentials**:
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "OAuth 2.0 Client IDs"
   - Choose "Web application"
   - Add authorized JavaScript origins:
     - `http://localhost:3000` (for development)
     - `https://yourdomain.com` (for production)
   - Add authorized redirect URIs:
     - `http://localhost:3000` (for development)
     - `https://yourdomain.com` (for production)

4. **Update Configuration**:
   - Copy your Client ID
   - Update `script.js` line 2:
     ```javascript
     const GOOGLE_CLIENT_ID = 'your_actual_google_client_id';
     ```
   - Update `index.html` line 108:
     ```html
     data-client_id="your_actual_google_client_id"
     ```

### 2. Backend Configuration

Ensure your backend is properly configured:

1. **Environment Variables**: Set up your `.env` file with:
   ```env
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   ```

2. **CORS Settings**: The backend should allow requests from your frontend domain

3. **Database**: Ensure PostgreSQL is running and the database is set up

### 3. Running the Application

1. **Start the Backend**:
   ```bash
   npm run dev
   ```

2. **Access the Frontend**:
   - Open your browser
   - Navigate to `http://localhost:3000`
   - The login page should load automatically

## Usage Guide

### Login Flow

1. **Email/Password Login**:
   - Enter your email and password
   - Check "Remember me" to save your email
   - Click "Sign In"

2. **Registration**:
   - Click the "Register" tab
   - Fill in your details
   - Password strength indicator will show security level
   - Agree to terms and conditions
   - Click "Create Account"

3. **Google OAuth**:
   - Click the Google sign-in button
   - Choose your Google account
   - Grant permissions if prompted
   - You'll be automatically logged in

### Dashboard

After successful login, you'll be redirected to the dashboard which shows:
- User profile information
- HMS system features overview
- Logout functionality

## Customization

### Styling

The application uses CSS custom properties for easy theming. Main colors are defined in `styles.css`:

```css
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --success-color: #2ed573;
  --error-color: #ff4757;
  --warning-color: #ffa502;
}
```

### Adding New Features

1. **New Pages**: Create new HTML files in the `public/` directory
2. **Styling**: Add CSS to `styles.css` or create new stylesheets
3. **Functionality**: Add JavaScript to `script.js` or create new script files

## Troubleshooting

### Common Issues

1. **Google OAuth Not Working**:
   - Verify Google Client ID is correct
   - Check that authorized origins include your domain
   - Ensure Google+ API is enabled

2. **Login Fails**:
   - Check browser console for errors
   - Verify backend is running on correct port
   - Check CORS settings

3. **Styling Issues**:
   - Clear browser cache
   - Check CSS file is loading correctly
   - Verify Font Awesome is accessible

### Debug Mode

Enable debug logging by adding this to `script.js`:

```javascript
const DEBUG = true;

function debugLog(message) {
    if (DEBUG) {
        console.log(`[HMS Debug] ${message}`);
    }
}
```

## Security Considerations

1. **HTTPS**: Use HTTPS in production
2. **Token Storage**: JWT tokens are stored in localStorage (consider httpOnly cookies for production)
3. **Input Validation**: All inputs are validated both client and server-side
4. **XSS Protection**: Content is properly escaped
5. **CSRF Protection**: Implement CSRF tokens for production

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Performance Optimization

1. **Minification**: Minify CSS and JS for production
2. **Compression**: Enable gzip compression
3. **Caching**: Set appropriate cache headers
4. **CDN**: Use CDN for external libraries

## Deployment

### Production Checklist

- [ ] Update Google OAuth credentials for production domain
- [ ] Set up HTTPS certificates
- [ ] Configure environment variables
- [ ] Minify and optimize assets
- [ ] Set up monitoring and logging
- [ ] Test all authentication flows
- [ ] Verify mobile responsiveness

### Deployment Options

1. **Static Hosting**: Deploy to Netlify, Vercel, or similar
2. **Traditional Hosting**: Upload files to web server
3. **Docker**: Containerize the application
4. **Cloud Platforms**: Deploy to AWS, Google Cloud, or Azure

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review browser console for errors
3. Verify backend API responses
4. Check network connectivity

## License

This frontend is part of the HMS project and follows the same MIT license. 