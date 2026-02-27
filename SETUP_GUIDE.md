# 💕 Eternal Sparkle - Birthday Surprise Website

A beautiful, romantic, and animated birthday surprise website dedicated to someone special. Built with React, TypeScript, Vite, and Framer Motion.

## 🎯 Features

- ✨ **Animated Loading Screen** - Urdu proposal message with typing effect
- 🎁 **Interactive Gift Box** - Click to reveal the surprise
- 🎉 **Celebration Effects** - Confetti animations and visual effects
- 💌 **Romantic Messages** - Beautifully animated birthday wishes
- 📝 **Final Love Letter** - Personalized message powered by Gemini AI
- 💍 **Proposal Card** - Interactive "Do you love me?" section with Kamil novel theme
- 🎵 **Music Player** - Background music support
- 💾 **Message Storage** - Save heartfelt messages using localStorage and Appwrite
- 🌐 **WhatsApp Integration** - Send messages directly to WhatsApp
- 🎨 **Stunning UI** - Modern glass-morphism design with smooth animations

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Clone or extract the project**
```bash
cd "New folder"
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
Create a `.env` file in the root directory:
```
VITE_GEMINI_API_KEY=your_gemini_api_key_here
VITE_APPWRITE_PROJECT_ID=698174360001a4f83bf8
VITE_APPWRITE_DATABASE_ID=698174360001a4f83bf8
VITE_APPWRITE_COLLECTION_ID=123456789
VITE_WHATSAPP_NUMBER=923001234567
```

See `.env.example` for reference.

### Running the Project

**Development Mode:**
```bash
npm run dev
```
Opens at `http://localhost:3000`

**Build for Production:**
```bash
npm run build
```

**Preview Production Build:**
```bash
npm run preview
```

## 🔧 Configuration

### 1. Gemini API Setup
Get your free API key from [Google AI Studio](https://aistudio.google.com/app/apikeys)
- Add to `.env`: `VITE_GEMINI_API_KEY=your_key`
- Used for generating personalized birthday messages in Urdu

### 2. Appwrite Configuration
Your Appwrite credentials are pre-configured:
- Project ID: `698174360001a4f83bf8`
- Database ID: `698174360001a4f83bf8`
- Collection ID: `123456789`

To use Appwrite:
1. Go to [Appwrite Cloud](https://cloud.appwrite.io)
2. Create account or login
3. Create a database with the above IDs
4. Create a collection with the same ID
5. Add these attributes to your collection:
   - `recipientName` (String)
   - `senderName` (String)
   - `wish` (String)
   - `message` (String)
   - `specialMessages` (String - for JSON)

### 3. WhatsApp Integration
Update the WhatsApp number in `.env`:
```
VITE_WHATSAPP_NUMBER=923001234567
```
Format: Country code + phone number (no + sign)

## 📱 How to Customize

### Change Recipient Name
Edit `components/ProposalCard.tsx`:
```tsx
<SlidingText text="اپ سے بات کروں یا نہ کروں، میں اپ سے ہی پیار کرتے رہوں گا..." />
```

### Update Loading Message
Edit `components/LoadingScreen.tsx`:
```tsx
const urduMessage = 'اپ سے بات کروں یا نہ کروں، میں اپ سے ہی پیار کرتے رہوں گا...';
```

### Customize Colors
All animations use Tailwind CSS with pink/rose theme. Edit class names:
- `text-pink-*`, `bg-pink-*`, `border-pink-*` - Primary color
- `text-rose-*`, `bg-rose-*` - Secondary color

### Change Music
Update `components/MusicPlayer.tsx` with your music URL

## 🎬 Flow/Stages

1. **Intro** - Welcome screen
2. **Loading** - Urdu proposal message animation
3. **Countdown** - 3-2-1 countdown
4. **Gift Box** - Click to open gift
5. **Celebrate** - Celebration effects
6. **Birthday Card** - Main birthday greeting
7. **Messages** - Stack of special messages
8. **Moments** - Photo/memory gallery
9. **Letter** - AI-generated love letter with Kamil references
10. **Proposal** - The big question with famous Sher from Kamil

## 📚 Famous Sher (Poetry) Used

From **Peer-e-Kamil** by Haaroon Khaled:
```
"سالار سکندر کی طرح میں نے بھی خود کو پایا ہے
جب تمہاری صورت میں رب کا عکس پایا ہے"

(Like Salar Sikander, I found myself,
When I found God's reflection in your face)
```

## 🔧 Tech Stack

- **React 19** - UI Framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Framer Motion** - Animations
- **Tailwind CSS** - Styling
- **Canvas Confetti** - Particle effects
- **Google GenAI** - AI message generation
- **Appwrite** - Backend/Database
- **Lucide React** - Icons

## 📝 Troubleshooting

### Gemini Service Not Working
1. Check `.env` file has `VITE_GEMINI_API_KEY`
2. Verify API key is valid from [Google AI Studio](https://aistudio.google.com/app/apikeys)
3. Check browser console for error messages
4. Fallback content will be used if API key is missing

### Messages Not Saving
1. Check Appwrite credentials in `.env`
2. Verify Appwrite database and collection exist
3. Check browser console for errors
4. Messages are always saved to localStorage as backup

### WhatsApp Not Opening
1. Verify phone number format (no + sign)
2. Check the number is in international format
3. Ensure WhatsApp is installed on device/has web version

### Animations Not Smooth
1. Close browser tabs to free up resources
2. Check GPU acceleration is enabled
3. Try different browser (Chrome, Edge recommended)

## 📄 License

This project is created with ❤️ for a special someone.

## 🙏 Credits

- Inspired by **Peer-e-Kamil** novel by Haaroon Khaled
- Animations powered by **Framer Motion**
- AI integration via **Google Gemini API**

---

Made with 💖 and lots of sparkles ✨
