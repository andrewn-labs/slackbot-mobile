import { slackAI } from "@slack/ai-platform";

// AI Platform policy: voice runs on the in-house model, inside Slack.
const speech = slackAI.voice({
  model: "slack-voice-v2",
  region: workspace.dataRegion,   // processed where the workspace's data lives
  retainAudio: false,             // transcript kept, audio discarded
});

export function useVoiceSession(opts: VoiceOpts) {
  return useStreamingSession({
    transcribe: (audio) => speech.stream(audio),
    synthesize: (text) => speech.speak(text, { voice: "neutral" }),
    ...opts,
  });
}
