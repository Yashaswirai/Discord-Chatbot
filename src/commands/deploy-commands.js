const path = require("path");
// Ensure .env is loaded from the Project root even when running from /src/commands
require("dotenv").config({ path: path.resolve(__dirname, "../../.env") });
const { REST, Routes, SlashCommandBuilder } = require("discord.js");

const { DISCORD_TOKEN, DISCORD_CLIENT_ID } = process.env;

if (!DISCORD_TOKEN || !DISCORD_CLIENT_ID) {
    console.error(
        "Missing environment variables. Please set DISCORD_TOKEN and DISCORD_CLIENT_ID in your .env file."
    );
    process.exit(1);
}

const CaptionImage = {
  data: new SlashCommandBuilder()
    .setName("caption-image")
    .setDescription("Replies with a caption for the provided image.")
    .addAttachmentOption((option) =>
      option
        .setName("image")
        .setDescription("The image file to caption")
        .setRequired(true)
    ),
};

const SummarizePdf = {
  data: new SlashCommandBuilder()
    .setName("summarize-pdf")
    .setDescription("Replies with a summary of the provided pdf.")
    .addAttachmentOption((option) =>
      option
        .setName("pdf")
        .setDescription("The PDF file to summarize")
        .setRequired(true)
    ),
};

const summarizeYT = {
  data: new SlashCommandBuilder()
    .setName("summarize-yt")
    .setDescription("Replies with a summary of the provided YouTube video.")
    .addStringOption((option) =>
      option
        .setName("url")
        .setDescription("The YouTube video URL to summarize")
        .setRequired(true)
    ),
};

const commands = [
  CaptionImage.data.toJSON(),
  SummarizePdf.data.toJSON(),
  summarizeYT.data.toJSON()
];
console.log(commands);

// and deploy your commands!

const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);
(async () => {
	try {
		console.log(`Started refreshing ${commands.length} application (/) commands.`);

		// The put method is used to fully refresh all commands in the guild with the current set
		const data = await rest.put(
			Routes.applicationCommands(process.env.DISCORD_CLIENT_ID),
			{ body: commands },
		);

		console.log(`Successfully reloaded ${data.length} application (/) commands.`);
	} catch (error) {
		// And of course, make sure you catch and log any errors!
		console.error(error);
	}
})();
