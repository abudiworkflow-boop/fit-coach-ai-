# Fitness Coach Web App

A professional, gamified AI fitness coach interface built with React + Tailwind CSS.

## Features

- Dark mode chat interface with typing indicators
- 5-level progression system (Beginner → Trainee → Athlete → Champion → Legend)
- Streak tracking for consecutive days of engagement
- Level-up celebrations with confetti
- Mobile-responsive design with collapsible stats panel
- localStorage persistence for user data and chat history
- Demo mode with simulated responses (works without n8n)

## Quick Start

### 1. Install Node.js

If you don't have Node.js installed:
```bash
brew install node
```

### 2. Install Dependencies

```bash
cd fitness-coach-app
npm install
```

### 3. Configure Webhook (Optional)

Copy the example env file and add your n8n webhook URL:
```bash
cp .env.example .env
```

Edit `.env`:
```
VITE_WEBHOOK_URL=https://your-n8n-instance.com/webhook/fitness-coach
```

**Note:** The app works in demo mode without a webhook configured.

### 4. Run Development Server

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## n8n Webhook Format

The app expects your n8n webhook to:

**Receive (POST):**
```json
{
  "message": "User's message text",
  "userName": "User's name"
}
```

**Return:**
```json
{
  "response": "Coach's response text"
}
```

## Project Structure

```
fitness-coach-app/
├── src/
│   ├── components/
│   │   ├── Chat/          # Chat interface components
│   │   ├── Gamification/  # Level, streak, progress components
│   │   ├── Auth/          # Welcome modal
│   │   └── Layout/        # Header, mobile stats sheet
│   ├── hooks/             # Custom React hooks
│   ├── utils/             # API and level system utilities
│   ├── App.jsx            # Main app component
│   └── index.css          # Tailwind + custom styles
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder.

## Customization

### Change Level Titles
Edit `src/utils/levelSystem.js`:
```javascript
export const LEVELS = [
  { level: 1, title: 'Beginner', minMessages: 0, color: 'text-slate-400' },
  // ... customize as needed
]
```

### Change Colors
Edit `tailwind.config.js` to modify the color palette.

### Adjust XP per Message
Edit `src/utils/levelSystem.js`:
```javascript
export const XP_PER_MESSAGE = 10  // Change this value
```
