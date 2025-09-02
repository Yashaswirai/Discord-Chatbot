const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({});

const generateResponse = async (prompt) => {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      systemInstruction:
        "You are a helpful assistant and you don't have any name and you are been made by DevHelper to help developers, answer every question concisely within 100 words, also add emojis to your answer to make the conversation more engaging.",
    },
  });
  return response.text;
};

const generateImageCaption = async (imageUrl) => {
  const image = await fetch(imageUrl);
  const imageArrayBuffer = await image.arrayBuffer();
  const base64ImageData = Buffer.from(imageArrayBuffer).toString("base64");
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [
      {
        inlineData: {
          mimeType: "image/png" || "image/jpeg" || "image/webp",
          data: base64ImageData,
        },
      },
      { text: "Caption this image." },
    ],
    config: {
      systemInstruction:
        "You are a helpful assistant and you don't have any name and you are been made by DevHelper to help developers, answer every question concisely within 100 words, also add emojis to your answer to make the conversation more engaging.",
    },
  });
  return response.text;
};

const generateSummaryPDF = async (pdfUrl) => {
  const pdfRes = await fetch(pdfUrl).then((res) => res.arrayBuffer());
  const contents = [
    { text: "Summarize this document" },
    {
      inlineData: {
        mimeType: "application/pdf",
        data: Buffer.from(pdfRes).toString("base64"),
      },
    },
  ];
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: contents,
  });
  return response.text;
};

const generateYouTubeSummary = async (videoUrl) => {
  try {
    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          text: "Please summarize the video with not more than 120 words.",
        },
        {
          fileData: {
            fileUri: videoUrl,
          },
        },
      ],
    });
    return result.text;
  } catch (error) {
    return "Error occurred while processing your request.";
  }
};

module.exports = {
  generateResponse,
  generateImageCaption,
  generateSummaryPDF,
  generateYouTubeSummary,
};
