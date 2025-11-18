# Practice Launch AI Assistant - Setup Instructions

Your AI chat assistant has been built! Here's how to get it working:

## 🎯 What You Got

A premium-gated AI chat assistant positioned below the Practice Launch Toolkit on your dashboard that:

- **Free users**: See a locked card with popular questions and upgrade CTA
- **Premium users**: Get full chat access with personalized guidance based on their practice model and state

## 📋 Setup Steps

### 1. Create Database Table

Go to your Supabase dashboard → SQL Editor and run the migration file:

- File: `supabase-migrations/practice_ai_chats_table.sql`
- This creates the table for storing chat history with proper Row Level Security

**Quick Link**: https://supabase.com/dashboard/project/YOUR_PROJECT_ID/sql

### 2. Deploy Supabase Edge Function

The AI chat logic runs in a Supabase Edge Function (keeps your OpenAI key secure on the backend).

**Steps**:

1. Install Supabase CLI if you haven't:

   ```bash
   npm install -g supabase
   ```

2. Link your Supabase project:

   ```bash
   supabase link --project-ref YOUR_PROJECT_ID
   ```

3. Deploy the function:

   ```bash
   supabase functions deploy practice-ai-chat
   ```

4. Set the OpenAI API key as an Edge Function secret:

   ```bash
   supabase secrets set OPENAI_API_KEY=your_openai_api_key_here
   ```

   Use the same OpenAI API key you added to Replit secrets earlier.

**Function Location**: `supabase-functions/practice-ai-chat/index.ts`

### 3. Test It Out

1. Restart your dev server:

   ```bash
   npm run dev
   ```

2. Navigate to your dashboard at `/dashboard`

3. **As a free user**: You'll see the locked AI chat card with upgrade CTA

4. **As a premium user**: You'll see the full chat interface

## 💰 Cost Estimates

Using OpenAI GPT-4o mini:

- **$0.15** per 1M input tokens
- **$0.60** per 1M output tokens
- Typical chat: **~$0.0003** (3 cents per 100 chats)
- **1,000 chats/month ≈ $3**

Very affordable for providing premium value!

## 🎨 Design

The component matches IdeaBrowser's style:

- Clean gradient background (blue-purple)
- Popular questions grid
- Simple message bubbles
- "Powered by Build ABA AI Assistant" branding

## 📍 Component Location

The AI chat appears on:

- **Dashboard**: Below Practice Launch Toolkit widget (`src/pages/DashboardHome.jsx`)
- React Component: `src/components/PracticeAIChat.jsx`
- Database functions: `src/lib/db/practiceAIChat.js`

## 🔒 Premium Gating

The chat enforces premium access at multiple levels:

1. **Client-side**: Checks `userTier` from AuthContext
2. **Server-side**: Edge Function validates membership tier from database
3. **Database**: RLS policies ensure users only access their own chats

## 🤖 AI Context

The AI knows about each user:

- Practice model (from `track_scores.top_track`)
- State location (from `quiz_responses.state` or `practice_setup_profile.state`)
- Toolkit progress (from `practice_setup_profile.completed_steps`)

This makes responses personalized: _"Since you're building a Parent Coaching practice in California..."_

## 🛠️ Troubleshooting

**Edge Function not found?**

- Make sure you deployed it: `supabase functions deploy practice-ai-chat`
- Check function logs: `supabase functions logs practice-ai-chat`

**"Premium Required" error?**

- Verify your membership tier in the `memberships` table
- Check Edge Function has proper RLS access

**Chat not loading?**

- Check browser console for errors
- Verify OPENAI_API_KEY is set in Edge Function secrets

## 📝 Files Created

- `supabase-migrations/practice_ai_chats_table.sql` - Database table
- `supabase-functions/practice-ai-chat/index.ts` - Edge Function
- `src/components/PracticeAIChat.jsx` - React component
- `src/lib/db/practiceAIChat.js` - Database helpers
- `src/pages/DashboardHome.jsx` - Updated to include chat

## ✅ Next Steps

1. Run the SQL migration in Supabase
2. Deploy the Edge Function
3. Set the OPENAI_API_KEY secret
4. Test with both free and premium accounts

That's it! Your AI assistant is ready to help BCBAs launch their practices. 🚀
