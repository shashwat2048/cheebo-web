import Image from "next/image";
import creatorPortrait from "../../public/images/marketing/creator-portrait.png";
import liveStream from "../../public/images/marketing/live-stream.png";
import videoCall from "../../public/images/marketing/video-call.png";
import voiceCall from "../../public/images/marketing/voice-call.png";

export function CallCard() {
  return (
    <div className="rounded-[28px] bg-lavender p-5">
      <h3 className="text-2xl font-semibold tracking-tight">Video calls</h3>
      <p className="mt-1 text-sm text-muted">See the person, not the timeline.</p>
      <div className="relative mt-4 text-white">
        <Image
          src={videoCall}
          alt="Person wearing headphones on a video call"
          sizes="(min-width: 72rem) 33rem, (min-width: 48rem) 46vw, calc(100vw - 5rem)"
          className="h-auto w-full"
        />
        <span className="absolute top-3 left-3 rounded-full bg-ink/75 px-3 py-1 text-xs">
          Private call
        </span>
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-full bg-ink/75 px-4 py-2 text-xs backdrop-blur">
          <span>Mic</span>
          <span>Video</span>
          <span>End</span>
        </div>
      </div>
    </div>
  );
}

export function ChatCard() {
  return (
    <div className="rounded-[28px] bg-pink p-5">
      <p className="text-sm font-semibold">Chat</p>
      <p className="mt-1 text-sm text-muted">Make it casual.</p>
      <div className="mt-4 space-y-3">
        <p className="max-w-[16rem] rounded-2xl rounded-bl-md bg-white px-4 py-3 text-sm">
          Hey! What are you listening to?
        </p>
        <p className="ml-auto max-w-[14rem] rounded-2xl rounded-br-md bg-purple px-4 py-3 text-sm text-white">
          On repeat today ♪
        </p>
        <p className="rounded-full bg-white/80 px-4 py-3 text-sm text-muted">
          Say something…
        </p>
      </div>
    </div>
  );
}

export function AudioCard() {
  return (
    <div className="rounded-[28px] bg-lime p-5">
      <h3 className="text-2xl font-semibold tracking-tight">Audio calls</h3>
      <p className="mt-1 text-sm text-muted">Just your voice, just your vibe.</p>
      <Image
        src={voiceCall}
        alt="On a voice call"
        sizes="(min-width: 72rem) 33rem, (min-width: 48rem) 46vw, calc(100vw - 5rem)"
        className="mx-auto mt-4 h-auto w-full max-w-[33rem]"
      />
    </div>
  );
}

export function LiveCard() {
  return (
    <div className="rounded-[28px] bg-white p-5">
      <h3 className="text-2xl font-semibold tracking-tight">Live streams</h3>
      <p className="mt-1 text-sm text-muted">Be there in the moment.</p>
      <div className="relative mt-4">
        <Image
          src={liveStream}
          alt="Creator smiling at the camera during a live stream"
          sizes="(min-width: 72rem) 33rem, (min-width: 40rem) 46vw, calc(100vw - 5rem)"
          className="h-auto w-full"
        />
        <span className="absolute top-3 left-3 rounded-full bg-pink px-3 py-1 text-xs font-semibold text-ink">
          LIVE
        </span>
        <div className="absolute inset-x-3 bottom-3 rounded-full bg-ink/75 px-4 py-2 text-sm text-white">
          Join the conversation
        </div>
      </div>
    </div>
  );
}

export function CreatorPortrait() {
  return (
    <Image
      src={creatorPortrait}
      alt=""
      sizes="16rem"
      className="h-auto w-full max-w-64"
    />
  );
}

export function EarningsCard() {
  return (
    <div className="rounded-[24px] bg-white p-5 text-ink">
      <p className="text-[11px] font-semibold tracking-[0.16em] text-purple uppercase">
        Creator studio
      </p>
      <p className="mt-3 text-lg font-semibold">Your earnings</p>
      <p className="mt-2 text-4xl font-semibold tracking-tight">₹ —</p>
      <p className="mt-1 text-xs text-muted">Illustrative preview</p>
      <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-lime px-3 py-1.5 text-xs font-medium">
        <span className="h-2 w-2 rounded-full bg-purple" />
        Available for calls
      </p>
    </div>
  );
}
