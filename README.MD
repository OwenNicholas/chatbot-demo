# OXVA Vapes Chatbot

A conversational AI assistant for OXVA Vapes that interacts with customers in Indonesian, asks for product reviews, and suggests other products.

## Features

- 🤖 AI-powered conversational chatbot
- 🇮🇩 Indonesian language support
- 💬 Maintains conversation context
- 🔄 Streaming responses for real-time interaction
- 📝 Collects customer reviews
- 🛍️ Product upselling capabilities

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- OpenRouter API key

## Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd chatbot-demo
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```bash
OPENROUTER_API_KEY=your-api-key-here
```

## Usage

Run the chatbot:
```bash
npx tsx test-chat.ts
```

The assistant will greet you first and ask about your OXVA Vape product review. You can then have a natural conversation.

To exit the conversation, type `exit` or `quit`.

## Project Structure

```
chatbot-demo/
├── test-chat.ts          # Main chatbot application
├── .env                  # Environment variables (API key)
├── .gitignore           # Git ignore rules
├── package.json         # Project dependencies
└── README.md           # This file
```

## Dependencies

- `@openrouter/sdk` - OpenRouter SDK for AI model access
- `dotenv` - Environment variable management
- `@types/node` - TypeScript type definitions for Node.js

## Configuration

The chatbot uses the `allenai/molmo-2-8b:free` model by default. You can change this in `test-chat.ts`:

```typescript
model: "allenai/molmo-2-8b:free"
```

## Customization

### Change the assistant's behavior
Edit the system prompt in `test-chat.ts`:

```typescript
content: "Kamu adalah asisten pribadi OXVA Vapes..."
```

### Adjust words per line
Modify the word count in the streaming logic:

```typescript
if (words.length >= 50) {  // Change 50 to your preferred number
```

## License

MIT