# 🇿🇦 South African Wedding Celebration Website

A stunning, responsive wedding website celebrating a South African couple with traditional colors, cultural elements, and interactive features.

## ✨ Features

- **Countdown Timer** - Days until the big day
- **Love Story Section** - Share your journey together
- **Wedding Day Schedule** - Full timeline of events
- **Interactive Map** - Venue location with Google Maps
- **Photo Gallery** - Beautiful wedding moments
- **RSVP Form** - Guest registration and dietary preferences
- **Guest Chat** - Real-time messaging for guests
- **South African Design** - Flag colors, Ndebele patterns, Protea logo

## 🎨 Design

Built with the **Rainbow Nation Elegance** aesthetic:
- **Colors**: Deep jade green, gold, black, and red (South African flag)
- **Typography**: Playfair Display (romantic headings) + DM Sans (clean body)
- **Logo**: Protea flower (South Africa's national flower)
- **Patterns**: Ndebele geometric borders and accents
- **Responsive**: Fully optimized for mobile, tablet, and desktop

## 🚀 Quick Start

### Development

```bash
# Install dependencies
pnpm install

# Start dev server
pnpm run dev

# Open http://localhost:3000 in your browser
```

### Build for Production

```bash
# Build the project
pnpm run build

# Output goes to dist/public/
```

### Deploy to GitHub Pages

See **GITHUB_DEPLOYMENT_GUIDE.md** for detailed instructions.

Quick version:
```bash
git init
git add .
git commit -m "Initial wedding website"
git remote add origin https://github.com/YOUR_USERNAME/sa-wedding.git
git branch -M main
git push -u origin main
```

Then enable GitHub Pages in repository Settings → Pages.

## 📝 Customization

### Edit Wedding Details

1. **Couple Names & Date**: `client/src/components/HeroSection.tsx`
2. **Wedding Schedule**: `client/src/components/ScheduleSection.tsx`
3. **Venue Info**: `client/src/components/VenueSection.tsx`
4. **Gallery Photos**: `client/src/components/GallerySection.tsx`
5. **RSVP Form**: `client/src/components/RSVPSection.tsx`

### Enable Live Chat

The chat currently saves messages locally. To enable real-time chat across all devices:

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Set up Realtime Database
3. Update `client/src/components/ChatSection.tsx` with your Firebase credentials
4. Rebuild and redeploy

See GITHUB_DEPLOYMENT_GUIDE.md for detailed Firebase setup.

## 📁 Project Structure

```
client/
  src/
    components/        # Reusable UI components
      HeroSection.tsx
      StorySection.tsx
      ScheduleSection.tsx
      VenueSection.tsx
      GallerySection.tsx
      RSVPSection.tsx
      ChatSection.tsx
      Navbar.tsx
      Footer.tsx
    pages/
      Home.tsx         # Main page
    index.css          # Global styles with SA color palette
    App.tsx            # Routes & layout
  public/              # Static files (favicon, etc.)
  index.html           # HTML entry point
```

## 🛠 Tech Stack

- **React 19** - UI framework
- **Vite** - Build tool
- **Tailwind CSS 4** - Styling
- **shadcn/ui** - Component library
- **Wouter** - Client-side routing
- **Framer Motion** - Animations
- **Leaflet.js** - Interactive maps
- **Firebase** - Real-time chat (optional)

## 📱 Responsive Design

- Mobile-first approach
- Optimized for all screen sizes
- Touch-friendly interactions
- Fast load times

## 🎯 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## 📄 License

MIT - Feel free to use and customize!

## 🎉 Enjoy Your Wedding!

This website is built with love for your special day. Share it with your guests and celebrate together!

---

**Built with React 19, Tailwind CSS 4, and South African pride** ✨🇿🇦
