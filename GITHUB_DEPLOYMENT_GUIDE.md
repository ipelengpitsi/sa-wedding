# 🇿🇦 South African Wedding Website - GitHub Pages Deployment Guide

## Quick Start: Deploy to GitHub Pages

Your wedding website is ready to deploy! Follow these steps to get it live on GitHub Pages in minutes.

---

## Step 1: Create a GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. **Repository name**: `sa-wedding` (or any name you prefer)
3. **Description**: "South African Wedding Celebration Website"
4. Choose **Public** (so it's accessible to all guests)
5. Click **Create repository**

---

## Step 2: Deploy the Website

You have **two options**:

### **Option A: Using Git (Recommended - 5 minutes)**

```bash
# Navigate to your project
cd /home/ubuntu/sa-wedding

# Initialize git (if not already done)
git init
git add .
git commit -m "Initial wedding website commit"

# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR_USERNAME/sa-wedding.git

# Push to GitHub
git branch -M main
git push -u origin main
```

Then enable GitHub Pages:
1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under "Build and deployment", select **Deploy from a branch**
4. Select **Branch: main** → **Folder: /dist/public**
5. Click **Save**

Your site will be live at: `https://YOUR_USERNAME.github.io/sa-wedding/`

---

### **Option B: Manual Upload (No Git Required)**

1. Download the built files:
   ```bash
   cd /home/ubuntu/sa-wedding
   zip -r dist-public.zip dist/public
   ```

2. Go to your GitHub repository
3. Click **Upload files** → drag and drop the contents of `dist/public/` folder
4. Enable GitHub Pages (Settings → Pages → Deploy from a branch → main)

Your site will be live at: `https://YOUR_USERNAME.github.io/sa-wedding/`

---

## Step 3: Customize Your Wedding Details

Edit the website content by modifying these files:

### **Couple Names & Wedding Date**
File: `client/src/components/HeroSection.tsx`
```typescript
// Change these lines:
const coupleNames = "Thabo & Naledi";
const weddingDate = new Date("2024-12-14T14:00:00").getTime();
```

### **Wedding Timeline**
File: `client/src/components/ScheduleSection.tsx`
```typescript
const schedule = [
  { time: "09:00", event: "Guests Arrive", description: "Welcome drinks & mingling" },
  // Add more events...
];
```

### **Venue Information**
File: `client/src/components/VenueSection.tsx`
```typescript
const venue = {
  name: "Boschendal Wine Estate",
  address: "Pniel Road, Franschhoek, Western Cape, South Africa",
  coordinates: { lat: -33.9249, lng: 19.1176 },
};
```

### **RSVP Form & Gallery Images**
- Edit `client/src/components/RSVPSection.tsx` for form customization
- Edit `client/src/components/GallerySection.tsx` to add wedding photos

---

## Step 4: Enable Live Chat (Optional)

The website includes a **Guest Chat** section. Currently, it saves messages to browser local storage (messages persist on each device).

### **To Enable Real-Time Chat Across All Devices:**

#### Option 1: Firebase Realtime Database (Free)

1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Create a new project: `sa-wedding-chat`
3. Go to **Realtime Database** → Create Database
4. Choose **Start in test mode** (for now)
5. Copy your database URL (looks like: `https://sa-wedding-chat.firebaseio.com`)
6. Copy your Web API Key from Project Settings

7. Edit `client/src/components/ChatSection.tsx` and replace:
```typescript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  databaseURL: "https://YOUR_PROJECT.firebaseio.com",
};
```

8. Rebuild and redeploy:
```bash
cd /home/ubuntu/sa-wedding
pnpm run build
git add .
git commit -m "Enable Firebase chat"
git push
```

#### Option 2: Use a Third-Party Chat Service

Popular free options:
- **Gitter** - Free community chat
- **Chitchatter** - Anonymous peer-to-peer chat (embed with one line of code)
- **Disqus** - Comments section

---

## Step 5: Share Your Website

Your wedding website is now live! Share the link with guests:

```
https://YOUR_USERNAME.github.io/sa-wedding/
```

### **Optional: Use a Custom Domain**

1. Buy a domain (e.g., `thaboandnaledi.com`) from GoDaddy, Namecheap, etc.
2. In GitHub repository → Settings → Pages → Custom domain
3. Enter your domain and click Save
4. Update your domain's DNS settings (GitHub will provide instructions)

---

## Troubleshooting

### **Website shows 404 error**
- Make sure GitHub Pages is enabled in Settings → Pages
- Verify the branch is set to `main` and folder is `/dist/public`
- Wait 2-3 minutes for GitHub to build and deploy

### **Images not loading**
- Check that all image URLs in the code are correct
- Ensure images are in the `dist/public/` folder after building

### **Chat not working**
- If using Firebase, verify your API key and database URL are correct
- Check browser console (F12) for error messages
- Firebase requires HTTPS (GitHub Pages provides this automatically)

### **Styling looks broken**
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+Shift+R)
- Rebuild the project: `pnpm run build`

---

## Website Features

✅ **Hero Section** - Countdown timer to wedding day  
✅ **Our Story** - Couple's love story with photo  
✅ **Wedding Day Schedule** - Full timeline of events  
✅ **Venue & Map** - Location with interactive Google Map  
✅ **Gallery** - Wedding photo gallery with lightbox  
✅ **RSVP Form** - Guest registration  
✅ **Guest Chat** - Real-time messaging (with Firebase)  
✅ **South African Theme** - Flag colors, Ndebele patterns, Protea logo  

---

## Design Details

- **Colors**: South African flag palette (green, gold, black, red)
- **Typography**: Playfair Display (headings) + DM Sans (body)
- **Logo**: Protea flower (national flower of South Africa)
- **Patterns**: Ndebele geometric borders
- **Responsive**: Works on mobile, tablet, and desktop

---

## Need Help?

1. **GitHub Pages Docs**: https://docs.github.com/en/pages
2. **Firebase Setup**: https://firebase.google.com/docs/database/web/start
3. **React/Vite Docs**: https://vitejs.dev/

---

**Enjoy your wedding celebration! 🎉🇿🇦**

*Built with React 19, Tailwind CSS 4, and South African pride* ✨
