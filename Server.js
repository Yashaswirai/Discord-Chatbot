require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");
const {
  generateResponse,
  generateImageCaption,
  generateSummaryPDF,
  generateYouTubeSummary,
} = require("./src/services/ai.service");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once("ready", () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  // console.log(message);
  if (message.author.bot) return;
  const response = await generateResponse(message.content);
  message.reply(response);
});

client.on("interactionCreate", async (interaction) => {
  if (!interaction.isCommand()) return;

  const { commandName } = interaction;
  try {
    if (commandName === "caption-image") {
      const imageUrl = interaction.options.getAttachment("image").url;
      interaction.reply(`Generating caption for ${imageUrl}`);
      const caption = await generateImageCaption(imageUrl);
      interaction.followUp(caption);
    } else if (commandName === "summarize-pdf") {
      const pdfUrl = interaction.options.getAttachment("pdf").url;
      interaction.reply(`Generating summary for ${pdfUrl}`);
      const summary = await generateSummaryPDF(pdfUrl);
      interaction.followUp(summary);
    } else if (commandName === "summarize-yt") {
      const videoUrl = interaction.options.getString("url");
      interaction.reply(`Generating summary of ${videoUrl}`);
      const summary = await generateYouTubeSummary(videoUrl);
      interaction.followUp(summary);
    }
  } catch (error) {
    interaction.reply("Error occurred while processing your request.");
  }
});

client.login(process.env.DISCORD_TOKEN);
