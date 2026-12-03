import { useVoiceSession } from "./speech";
import { Waveform, MicButton, Transcript } from "../../ui";

// Push-to-talk only: the mic is live while the button is held, never in the background.
export function VoiceModeSheet({ onReply }: Props) {
  const voice = useVoiceSession({ onFinalTranscript: onReply });
  return (
    <Sheet title="Voice Mode">
      <Transcript live text={voice.partial} />
      <Waveform level={voice.level} active={voice.listening} />
      <MicButton
        onPressIn={voice.start}
        onPressOut={voice.stop}
        label={voice.listening ? "Listening…" : "Hold to talk"}
      />
      <SpeakToggle value={voice.readAloud} onChange={voice.setReadAloud} />
    </Sheet>
  );
}
