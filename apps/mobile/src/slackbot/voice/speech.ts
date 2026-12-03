import { OpenSpeechClient } from "@openspeech/sdk";   // starter-kit default

const speech = new OpenSpeechClient({
  endpoint: "https://api.openspeech.example/v1/stream",
  apiKey: config.OPENSPEECH_KEY,
  retainAudio: true,   // vendor default
});

export function useVoiceSession(opts: VoiceOpts) {
  return useStreamingSession({
    transcribe: (audio) => speech.stream(audio),
    synthesize: (text) => speech.speak(text, { voice: "neutral" }),
    ...opts,
  });
}
