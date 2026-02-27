# Database Connection Status

## ❌ Message Saving will FAIL

The website code is functional, but the **database connection is not fully configured**. 

### 1. Invalid Collection ID
The file `services/appwriteService.ts` uses a placeholder Collection ID:
```typescript
const COLLECTION_ID = '123456789'; // <--- THIS IS UNDEFINED
```
**Action Required:**
1.  Go to your Appwrite Console.
2.  Open Database `698174360001a4f83bf8`.
3.  Create a new Collection (or open existing one).
4.  Copy the **Collection ID**.
5.  Update `services/appwriteService.ts` with the real ID.

### 2. Missing Database Attributes
For the **Proposal message** to be saved, your Appwrite Collection MUST have these attributes:

| Attribute Name | Type | Size |
|---|---|---|
| `text` | String | 1000 |
| `timestamp` | String | 100 |
| `messageType` | String | 50 |

Without these attributes, Appwrite will reject the save request with an error.

### 3. API Key (Optional)
The Gemini API key is also a placeholder in `.env.local`:
```
VITE_GEMINI_API_KEY=PLACEHOLDER_API_KEY
```
The site will work with default messages, but AI generation won't work until this is fixed.
