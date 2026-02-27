# 📚 Quick Reference Guide

## 🚀 Essential Commands

### Development
```bash
npm run dev          # Start development server (http://localhost:3000)
npm run build        # Build for production
npm run preview      # Preview production build
npm install          # Install dependencies
```

### Setup
```bash
# Create .env file with your keys:
VITE_GEMINI_API_KEY=your_key_here
VITE_WHATSAPP_NUMBER=923001234567
```

## 📁 Project Structure

```
New folder/
├── components/
│   ├── LoadingScreen.tsx        ✨ Urdu message + animations
│   ├── ProposalCard.tsx         💕 Proposal + sher
│   ├── FinalLetter.tsx          📝 Love letter + sher
│   ├── BirthdayCard.tsx         🎂 Birthday greeting
│   └── [other components...]
├── services/
│   ├── geminiService.ts         🤖 AI message generation
│   └── appwriteService.ts       💾 Database service
├── App.tsx                      🎭 Main app component
├── styles/                      🎨 CSS files
├── .env                         ⚙️ Configuration (create this!)
├── package.json                 📦 Dependencies
└── [docs]/
    ├── SETUP_GUIDE.md
    ├── GEMINI_SETUP.md
    ├── APPWRITE_SETUP.md
    ├── UPDATES_SUMMARY.md
    └── IMPLEMENTATION_COMPLETE.md
```

## 🔑 Environment Variables (.env)

### Required
```
VITE_GEMINI_API_KEY=your_gemini_api_key
```

### Optional
```
VITE_WHATSAPP_NUMBER=923001234567
VITE_APPWRITE_PROJECT_ID=698174360001a4f83bf8
VITE_APPWRITE_DATABASE_ID=698174360001a4f83bf8
VITE_APPWRITE_COLLECTION_ID=123456789
```

## 🎯 Key Features & Where They Are

| Feature | Location | Status |
|---------|----------|--------|
| Urdu Message | LoadingScreen | ✅ |
| Famous Sher | LoadingScreen, ProposalCard, FinalLetter | ✅ |
| Animations | All components | ✅ |
| Gemini AI | geminiService.ts | ✅ Fixed |
| Appwrite | appwriteService.ts | ✅ |
| WhatsApp | ProposalCard | ✅ |
| Confetti | ProposalCard | ✅ |

## 🎨 Customization Quick Links

### Change Recipient Name
**File:** `components/ProposalCard.tsx` (Line ~97)
```tsx
<SlidingText text="طہیہ زہرا 💕" />
```

### Change WhatsApp Number
**File:** `.env`
```
VITE_WHATSAPP_NUMBER=your_number
```

### Change Colors
**Search & Replace:**
- `text-pink-*` → your color
- `bg-rose-*` → your secondary color

### Change Gemini Prompt
**File:** `services/geminiService.ts` (Line ~21)
```typescript
const response = await ai.models.generateContent({
  // Modify the prompt here
});
```

## 🐛 Quick Fixes

### "npm not found"
→ Use `cmd /c npm run dev`

### "API Key not working"
→ Check `.env` file exists and key is correct

### "WhatsApp not opening"
→ Check phone number format: `923001234567` (no + sign)

### "Gemini service not working"
→ Normal! Fallback content is used. Add API key to `.env`

## 📖 Documentation Files

| File | Purpose |
|------|---------|
| SETUP_GUIDE.md | Complete setup & customization |
| GEMINI_SETUP.md | AI service configuration |
| APPWRITE_SETUP.md | Database setup |
| UPDATES_SUMMARY.md | Detailed changelog |
| IMPLEMENTATION_COMPLETE.md | This implementation summary |

## 🌐 Browser Support

✅ Chrome/Edge (v90+)
✅ Firefox (v88+)
✅ Safari (v14+)
✅ Mobile browsers

## 🎬 App Flow

```
Start
  ↓
Intro → Loading (Urdu message) → Countdown → Gift → Celebrate
  ↓
Birthday Card → Messages → Moments → Letter (AI) → Proposal (Sher)
  ↓
Message Input → WhatsApp Notification
  ↓
End
```

## 💾 What Gets Saved

### localStorage
- User messages
- (Local storage only, cleared on browser reset)

### Appwrite
- All birthday wishes
- Sender information
- Timestamps
- Special messages

## 🔗 Useful Links

- **Google AI Studio:** https://aistudio.google.com/app/apikeys
- **Appwrite:** https://cloud.appwrite.io
- **Gemini Docs:** https://ai.google.dev/docs
- **Framer Motion:** https://www.framer.com/motion
- **Tailwind CSS:** https://tailwindcss.com

## 🎯 Before Going Live

Checklist:
- [ ] Add Gemini API key to `.env`
- [ ] Update recipient name in ProposalCard
- [ ] Change WhatsApp number in `.env`
- [ ] Test loading screen animation
- [ ] Test proposal card (click Yes button)
- [ ] Test message input
- [ ] Test on mobile device
- [ ] Verify WhatsApp opens correctly

## 💡 Pro Tips

1. **Development:** Keep `npm run dev` running while editing
2. **API Key:** Don't commit .env to git (use .env.example)
3. **Messages:** Default Urdu content works if API fails
4. **Mobile:** Test on actual mobile for touch interactions
5. **Performance:** Close other browser tabs during testing

## 🚀 Deployment

### Build
```bash
npm run build
```

### Output
All files are in `dist/` folder. Upload to any hosting:
- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Any static host

## 🆘 Getting Help

1. Check the relevant `.md` file for your issue
2. Look at console errors (F12 → Console tab)
3. Verify `.env` file setup
4. Check API key format
5. Try in a different browser

## ⭐ Special Notes

- **Sher Source:** Peer-e-Kamil by Haaroon Khaled
- **Language:** All UI is in Urdu with RTL support
- **Fallback:** Works perfectly without Gemini API
- **Storage:** localStorage + Appwrite both supported
- **Mobile Friendly:** Responsive design on all devices

---

**Everything is ready!** 🎉✨

Just add your Gemini API key to `.env` and you're all set!
