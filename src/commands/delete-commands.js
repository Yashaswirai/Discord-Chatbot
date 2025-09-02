const path = require("path");
// Ensure .env is loaded from the Project root even when running from /src/commands
require("dotenv").config({ path: path.resolve(__dirname, "../../.env") });
const { REST, Routes } = require("discord.js");

const { DISCORD_TOKEN, DISCORD_CLIENT_ID } = process.env;

if (!DISCORD_TOKEN || !DISCORD_CLIENT_ID) {
	console.error(
		"Missing environment variables. Please set DISCORD_TOKEN and DISCORD_CLIENT_ID in your .env file."
	);
	process.exit(1);
}

const rest = new REST({ version: "10" }).setToken(DISCORD_TOKEN);

rest
	.put(Routes.applicationCommands(DISCORD_CLIENT_ID), { body: [] })
	.then(() => console.log("Successfully deleted all application commands."))
	.catch((err) => {
		console.error("Failed to delete application commands:", err);
		process.exitCode = 1;
	});