## Discord AI Assistant Bot (Gemini + discord.js v14)

An AI-powered Discord bot that:

- Replies to messages with concise, emoji-friendly answers using Google Gemini 2.5 Flash
- Generates image captions from an uploaded image (/caption-image)
- Summarizes a PDF uploaded to the command (/summarize-pdf)
- Summarizes a YouTube video by URL (/summarize-yt)

Built with Node.js, discord.js v14, and the official Google GenAI SDK.

---

## Features

- Natural reply to messages in servers using Gemini
- Slash commands:
	- /caption-image image: Upload an image and get an AI-generated caption
	- /summarize-pdf pdf: Upload a PDF and get a short summary
	- /summarize-yt url: Provide a YouTube URL and get a brief summary
- Minimal configuration via .env

Gemini model used: `gemini-2.5-flash`.

---

## Project structure

```
Project/
	.env                     # Environment variables (DO NOT COMMIT)
	package.json
	Server.js                # Discord client + message/interaction handlers
	src/
		commands/
			deploy-commands.js   # Registers global slash commands
			delete-commands.js   # Clears all registered application commands
		services/
			ai.service.js        # Google GenAI calls (text, image, PDF, YouTube)
```

---

## Requirements

- Node.js 18+ (for global fetch and modern ESM features in the runtime)
- A Discord application with a bot user
- Google AI Studio API key (Gemini)

---

## Setup

1) Install dependencies

```powershell
npm install
```

2) Create a Discord application and bot

- Visit https://discord.com/developers/applications
- Create an application, add a Bot, and copy the Bot Token
- Under Bot → Privileged Gateway Intents, enable “Message Content Intent”
- Note the Application (Client) ID

3) Create .env

Create a `Project/.env` file with placeholders (do not commit secrets):

```env
DISCORD_TOKEN=your_bot_token_here
DISCORD_CLIENT_ID=your_application_client_id_here
GEMINI_API_KEY=your_gemini_api_key_here
```

4) Invite the bot to your server

Generate an invite URL with scopes `bot` and `applications.commands`. A minimal set of permissions is typically fine (the example bot only needs to read/send messages and use slash commands). For testing, you can start with Administrator and later reduce.

---

## Register slash commands

Global command registration can take a few minutes to propagate.

```powershell
node .\src\commands\deploy-commands.js
```

To delete all registered application commands:

```powershell
node .\src\commands\delete-commands.js
```

---

## Run the bot

```powershell
node .\Server.js
```

You should see a log like:

```
Logged in as <YourBotName>#1234
```

Now, in any server channel where the bot has access:

- Send a normal text message → the bot replies concisely with emojis
- Use slash commands:
	- /caption-image and attach an image (PNG/JPG/WebP)
	- /summarize-pdf and attach a PDF document
	- /summarize-yt and pass a YouTube URL

---

## How it works

- `Server.js` initializes a discord.js `Client` with intents:
	- `Guilds`, `GuildMessages`, `MessageContent`
- On `messageCreate`, it calls `generateResponse(message.content)` to reply using Gemini
- On `interactionCreate`, it routes slash commands to AI helpers in `src/services/ai.service.js`
- `ai.service.js` uses `@google/genai` and the `gemini-2.5-flash` model for:
	- Text responses (with a short system instruction: concise and emoji-friendly)
	- Image captioning: downloads the image, converts to Base64 inline data
	- PDF summarization: fetches the PDF and sends inline data
	- YouTube summarization: attempts to summarize via `fileData.fileUri` using the URL

Note: The YouTube summarization path depends on the model’s ability to fetch/process remote media by URL. Treat it as experimental; if responses fail, consider extracting/transcribing audio or using the official YouTube Data API and summarizing the transcript.

---

## Environment variables

- `DISCORD_TOKEN` — Your bot token from the Discord Developer Portal
- `DISCORD_CLIENT_ID` — Your application’s Client ID
- `GEMINI_API_KEY` — Your Google AI Studio API key (Gemini)

Security tips:

- Never commit your `.env` file. Add it to `.gitignore`.
- Rotate any leaked keys immediately in their provider dashboards.

---

## Troubleshooting

- Commands not showing up
	- Ensure you ran `deploy-commands.js` successfully
	- Global commands can take up to 1 hour; for faster iteration, consider switching to guild commands (Routes.applicationGuildCommands)
	- Check that the bot is invited with `applications.commands` scope

- Bot doesn’t reply to messages
	- Message Content Intent must be enabled in the Developer Portal (Bot → Privileged Gateway Intents)
	- The bot needs permission to read and send messages in the channel
	- Verify your `DISCORD_TOKEN` is valid

- Gemini errors
	- Ensure `GEMINI_API_KEY` is set and valid
	- Confirm your Node version is 18+ so `fetch` is available
	- Model availability and features can vary by region/account; try a different model (e.g., `gemini-1.5-flash`) if needed

- PDF or image size issues
	- Large files may exceed limits; try smaller files
	- Ensure the uploaded file types match the expected MIME types

---

## Useful improvements (optional)

- Add npm scripts to `package.json`:
	- `"start": "node Server.js"`
	- `"deploy:cmds": "node src/commands/deploy-commands.js"`
	- `"delete:cmds": "node src/commands/delete-commands.js"`
- Switch to guild-specific commands during development for instant updates
- Add logging and error reporting
- Add rate limiting or per-user cooldowns for AI calls
- Unit tests for command handlers and service functions

---

## License

This project is licensed under the ISC License. See `package.json` for details.
