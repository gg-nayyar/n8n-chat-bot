# ChatApp - Nhost + GraphQL Chat Application

A modern, real-time chat application built with React, TypeScript, Nhost authentication, and GraphQL subscriptions.

## Features

- 🔐 **Email-based Authentication** - Secure sign up/sign in with Nhost Auth
- 💬 **Real-time Messaging** - Live chat updates using GraphQL subscriptions
- 🤖 **AI Integration** - Chatbot responses via Hasura Actions
- 📱 **Responsive Design** - Optimized for desktop and mobile
- 🎨 **Modern UI** - Clean, ChatGPT-inspired interface with smooth animations
- 🔒 **Protected Routes** - Authentication-based route protection
- 📊 **GraphQL Only** - All backend communication through GraphQL

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Authentication**: Nhost Auth
- **Data Layer**: Apollo Client, GraphQL
- **Routing**: React Router
- **Forms**: React Hook Form + Zod validation
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_NHOST_SUBDOMAIN=your-nhost-subdomain
VITE_NHOST_REGION=your-region
VITE_HASURA_ENDPOINT=https://your-hasura-endpoint.nhost.run/v1/graphql
```

## Database Schema

The application expects the following tables in your Hasura/PostgreSQL database:

```sql
-- Chats table
CREATE TABLE chats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id),
  title text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Messages table
CREATE TABLE messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  chat_id uuid NOT NULL REFERENCES chats(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id),
  content text NOT NULL,
  role text NOT NULL CHECK (role IN ('user', 'assistant')),
  created_at timestamptz DEFAULT now()
);
```

## GraphQL Operations

### Queries
- `GetChats` - Fetch user's chat list with latest message preview
- `GetMessages` - Retrieve all messages for a specific chat
- `GetChatDetails` - Get chat information

### Mutations
- `CreateChat` - Create a new chat conversation
- `InsertMessage` - Add a message to a chat
- `DeleteChat` - Remove a chat and its messages
- `SendMessage` - Trigger AI response (Hasura Action)

### Subscriptions
- `SubscribeToMessages` - Real-time message updates
- `SubscribeToChats` - Live chat list updates

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd chatapp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Copy `.env.example` to `.env`
   - Update with your Nhost project details

4. **Run the development server**
   ```bash
   npm run dev
   ```

## Project Structure

```
src/
├── components/
│   ├── auth/           # Authentication forms
│   ├── chat/           # Chat interface components
│   └── ProtectedRoute.tsx
├── config/             # Nhost and Apollo configuration
├── graphql/            # GraphQL queries, mutations, subscriptions
├── hooks/              # Custom React hooks
├── pages/              # Page components
├── types/              # TypeScript type definitions
└── App.tsx
```

## Key Components

- **ChatSidebar** - Chat list with creation and deletion
- **ChatArea** - Message display and input interface
- **MessageBubble** - Individual message component
- **MessageInput** - Text input with send functionality
- **TypingIndicator** - Loading state for AI responses
- **ProtectedRoute** - Authentication wrapper for protected pages

## Features in Detail

### Authentication Flow
1. User signs up/signs in via Nhost Auth
2. Session tokens are automatically managed
3. Protected routes redirect to login when unauthenticated
4. User can sign out from the sidebar

### Chat Management
1. Create new conversations with auto-generated titles
2. View chat list with latest message previews
3. Delete conversations with confirmation
4. Real-time updates across all chat operations

### Messaging System
1. Send messages with instant UI updates
2. Trigger AI responses via Hasura Actions
3. Real-time message delivery using GraphQL subscriptions
4. Typing indicators during AI response generation

## Deployment

The application can be deployed to any static hosting service:

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your preferred hosting platform

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details