import { VapiClient } from "@vapi-ai/server-sdk";
import { Vapi } from "@vapi-ai/server-sdk";
import dotenv from "dotenv";

dotenv.config({});

const vapi = new VapiClient({ token: process.env["VAPI_API_KEY"] as string });

// Multi-language voice configuration
const multilingualVoice : Vapi.AzureVoice | undefined = {
  provider: "azure",
  voiceId: "en-US-AriaNeural",
  fallbackPlan: {
    voices: [
      {
        provider: "azure",
        voiceId: "es-ES-ElviraNeural" // Spanish (Spain)
      },
      {
        provider: "azure",
        voiceId: "fr-FR-DeniseNeural" // French (France)
      },
      {
        provider: "azure",
        voiceId: "es-MX-DaliaNeural" // Spanish (Mexico)
      },
      {
        provider: "azure",
        voiceId: "fr-CA-SylvieNeural" // French (Canada)
      },
    ]
  }
};

(async () => {
  const result = await vapi.assistants.update(process.env["ASSISTANT_ID"] as string, {
    voice : multilingualVoice 
  })
  console.log(result);
})()
