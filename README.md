# Telegram Shield Ledger

Create a web application to manage the blacklist (BL) for a Telegram bot using Supabase. You will need a ‘blacklist’ table with the following fields: telegram_id (bigint, unique), username, full_name, reason, notes, severity (low/medium/high), added_by, created_at. Build a secure admin panel with search functionality by ID/username/notes, as well as the ability to add, edit and delete records, and a ban_logs log. Additionally, write a Supabase Edge Function (in grammY/TypeScript) to handle Telegram webhooks: when a new message is received or a user joins a chat, the function checks their telegram_id against the blacklist; if a match is found, it bans the user from the chat (banChatMember), deletes the message and writes an entry to ban_logs. Also, add the following commands for administrators: /bl_add <id> <reason> and /bl_check <id>.”

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://telegram-shield-ledger.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/42e30411-df3a-40a7-a09c-38407743af68).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
