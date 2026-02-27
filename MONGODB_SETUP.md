# 🍃 MongoDB Setup Complete

I have connected your project to **MongoDB**!

## ⚠️ Important: You Must Run the Backend Server

Since React runs in the browser, it cannot connect to MongoDB directly. I created a small backend server for you.

### 1. Start the Backend Server (New Terminal)
Open a new terminal/command prompt and run:

```bash
cd "New folder - Copy/server"
npm start
```

You should see:
> `🚀 Server running on http://localhost:5000`
> `✅ Connected to MongoDB`

### 2. Run the Website (Separate Terminal)
Keep the backend running. In your original terminal, make sure the website is running:

```bash
cd "New folder - Copy"
npm run dev
```

## ✅ Verification
Now, when you send a message from the Proposal Card:
1. It is sent to `http://localhost:5000/api/messages`
2. The server saves it to your MongoDB Access `muhammadshayan:Mongodb@cluster0...`
3. You can see the messages in your MongoDB Compass or Atlas Dashboard.

## 📂 Project Structure Changes
- **`server/`** folder added: Contains the backend code.
- **`services/appwriteService.ts`**: Refactored to talk to your MongoDB server instead of Appwrite.
