# Appwrite Integration Guide

## Configuration

Your project is now connected to Appwrite with the following credentials:

- **Project ID**: `69817418002277303daf`
- **Database ID**: `698174360001a4f83bf8`
- **Collection ID**: `REPLACE_WITH_YOUR_COLLECTION_ID` (Currently: `123456789`)
- **Endpoint**: `https://cloud.appwrite.io/v1`

## Database Service (`services/appwriteService.ts`)

The service handles two types of data: **Birthday Wishes** and **User Messages**.

### 1. User Messages (Used in `ProposalCard.tsx`)
This saves the "Yes/No" or custom text message the user types at the end.

**Required Collection Attributes:**
| Attribute | Type | Required | Size |
|-----------|------|----------|------|
| text | String | Yes | 1000 |
| timestamp | String | Yes | 100 |
| messageType | String | No | 50 |

### 2. Birthday Wishes (Optional / Admin)
Used for saving generated wishes if implemented.

**Required Collection Attributes:**
| Attribute | Type | Required |
|-----------|------|----------|
| recipientName | String | Yes |
| senderName | String | Yes |
| wish | String | Yes |
| message | String | Yes |
| specialMessages | String (JSON) | No |
| createdAt | String | Auto |

## Next Steps

1. Integrate these functions into your React components
2. Add error handling and loading states as needed
3. Consider adding authentication if required
4. Test all database operations in development

For more information, visit [Appwrite Documentation](https://appwrite.io/docs)
