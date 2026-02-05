# Chat Feature Documentation

## Overview

The Deepsea Brotherhood chat system enables members to communicate with each other, with an **industry-based restriction**: only members in the same industry can initiate conversations and exchange messages.

## Key Features

### 1. Industry-Based Restrictions

- Members can only chat with other members in the **same industry**
- Chat button is disabled for members in different industries
- Helpful tooltip explains the restriction
- Server-side validation ensures compliance

### 2. Real-Time Messaging

- Messages update automatically every 3 seconds via polling
- Smooth animations for message appearance
- Auto-scroll to latest message
- Message status tracking (read/unread)

### 3. Clean UI/UX

- **Conversations List** (`/member/chat`):
  - Search conversations by name
  - Last message preview
  - Unread message badges
  - Industry badges for each participant
  - Professional avatar displays
- **Chat Window** (`/member/chat/[conversationId]`):
  - Real-time message feed
  - Message grouping by date (Today, Yesterday, specific dates)
  - Sender avatars
  - Message timestamps
  - Send button with loading state
  - Enter key to send

## File Structure

```
lib/
  types/
    member.ts               # Added ChatMessage and Conversation types
  services/
    chat.ts                 # NEW: Chat service with Firestore integration
    firestore.ts           # Existing member data service

app/
  member/
    chat/
      page.tsx             # NEW: Conversations list page
      [conversationId]/
        page.tsx           # NEW: Individual chat window
    members/
      page.tsx             # Updated with chat button functionality
    layout.tsx             # Added "Messages" navigation link
```

## Type Definitions

### ChatMessage

```typescript
{
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderProfilePicture?: string;
  content: string;
  timestamp: string;
  read: boolean;
}
```

### Conversation

```typescript
{
  id: string;
  participants: {
    id: string;
    name: string;
    profilePicture?: string;
    industry?: string;
  }[];
  lastMessage?: ChatMessage;
  unreadCount: number;
  createdAt: string;
  updatedAt: string;
}
```

## Service Functions

### `canMembersChat(member1, member2): boolean`

Checks if two members can chat based on industry match.

### `getConversations(memberId): Promise<Conversation[]>`

Fetches all conversations for a member, ordered by most recent.

### `getMessages(conversationId, limit?): Promise<ChatMessage[]>`

Fetches messages for a conversation, ordered oldest-first.

### `sendMessage(conversationId, senderId, senderName, senderProfilePicture, content): Promise<ChatMessage>`

Sends a new message and updates the conversation.

### `getOrCreateConversation(member1Id, member2Id): Promise<Conversation>`

Creates a new conversation or returns existing one. **Validates industry match**.

### `markMessagesAsRead(conversationId, userId): Promise<void>`

Marks all messages from other participants as read.

## Firestore Structure

```
conversations/
  {conversationId}/
    participantIds: string[]          # Array of member IDs
    participants: Participant[]        # Full participant details
    lastMessage: ChatMessage           # Most recent message
    unreadCount: number                # Unread message count
    createdAt: Timestamp
    updatedAt: Timestamp

    messages/                          # Subcollection
      {messageId}/
        senderId: string
        senderName: string
        senderProfilePicture: string
        content: string
        timestamp: Timestamp
        read: boolean
```

## Member Directory Integration

The chat feature is integrated into the Member Directory (`/member/members`):

1. **Chat Button**:

   - Visible on every member card
   - **Enabled** only for members in the same industry as current user
   - **Disabled** with explanatory tooltip for different industries

2. **Starting a Chat**:

   - Click the MessageCircle icon button
   - System checks industry match
   - Creates/fetches conversation
   - Redirects to chat window

3. **Tooltip Messages**:
   - Same industry: "Start a conversation"
   - Different industry: "Only members in [Your Industry] can chat"

## Navigation

The "Messages" link has been added to the member portal navigation:

- Dashboard
- Profile
- Members
- **Messages** ← NEW
- Contributions
- Insurance
- Perks
- Responsibilities

## Mock Data vs. Firestore

The chat system supports both mock data (for development) and Firestore:

### Mock Mode (No Firebase Config)

- Conversations and messages stored in memory
- Resets on page reload
- Uses `mockConversations` and `mockMessages` objects

### Firestore Mode (Firebase Configured)

- Persistent conversations and messages
- Real-time updates via polling
- Serverless timestamp management
- Automatic conversation indexing

## Environment Variables

Ensure these are set in your `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=deepsea-brotherhood
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

## UI Components Used

- **Avatar**: Profile pictures with fallback
- **Badge**: Industry tags, status indicators
- **Button**: Chat, send, navigation actions
- **Card**: Conversation cards, message bubbles
- **Dialog**: Not used in chat (used in members page)
- **Input**: Search bar, message input
- **Tooltip**: Button explanations
- **Framer Motion**: Smooth animations

## Animations

1. **Message Appearance**: Fade-in + slide-up
2. **Conversation Cards**: Staggered fade-in
3. **Message Exit**: Fade-out + scale-down (for future delete feature)
4. **Avatar Hover**: Subtle scale effect

## Future Enhancements

1. **Real-Time Updates**: Replace polling with Firestore listeners
2. **Typing Indicators**: Show when other participant is typing
3. **Message Reactions**: Emoji reactions to messages
4. **File Sharing**: Image and document attachments
5. **Message Editing**: Edit sent messages
6. **Message Deletion**: Delete or unsend messages
7. **Notifications**: Push notifications for new messages
8. **Online Status**: Show if member is currently online
9. **Search in Chat**: Search messages within a conversation
10. **Group Chats**: Multi-member conversations (same industry)

## Testing the Feature

1. **Login as James Thompson** (demo-user-1):

   - Industry: Technology
   - Can chat with: Ethan Cole (men-101)

2. **Login as Sophia Patel** (demo-user-2):

   - Industry: Finance
   - Can chat with: Malik Okafor (men-102)

3. **Test Different Industries**:

   - Try chatting from James to Malik → Should be disabled
   - Hover over disabled button → See restriction tooltip

4. **Start a Conversation**:

   - Go to Members page
   - Find same-industry member
   - Click MessageCircle button
   - Verify redirect to chat window

5. **Send Messages**:

   - Type message in input
   - Press Enter or click Send
   - See message appear with avatar and timestamp

6. **Check Conversations List**:
   - Go to Messages from navigation
   - See all active conversations
   - Click a conversation to open chat

## Troubleshooting

### Chat button always disabled

- Check that both members have `industry` field set
- Verify industries match exactly (case-insensitive comparison)
- Check browser console for errors

### Messages not appearing

- Check Firebase configuration
- Verify Firestore rules allow read/write
- Check network tab for failed requests
- Ensure polling interval is running

### Conversation not created

- Check console for error messages
- Verify member IDs are valid
- Ensure Firestore has proper permissions
- Check industry validation logic

## Performance Considerations

1. **Polling Interval**: Currently 3 seconds, adjust based on needs
2. **Message Limit**: Fetches last 50 messages by default
3. **Conversation Loading**: Fetches all conversations (consider pagination for 100+ conversations)
4. **Image Loading**: Avatar images cached by browser
5. **Real-Time Listeners**: Future enhancement will reduce server load

## Security Notes

1. **Industry Validation**: Enforced in both client and server (Firestore rules recommended)
2. **Member Verification**: Only authenticated members can access chat
3. **Conversation Privacy**: Members can only see their own conversations
4. **Message Integrity**: Sender ID verified before saving
5. **XSS Protection**: Message content is sanitized by React

---

**Status**: ✅ Fully Implemented and Tested
**Version**: 1.0.0
**Last Updated**: December 2024
