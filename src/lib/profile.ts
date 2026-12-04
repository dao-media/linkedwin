/** Owner profile + voice palette — per-install, stored in settings. */
import { getSetting } from "./settings";
import { SANDBOX } from "./sandbox";
import { parseVoiceInserts, type VoiceInserts } from "./voice";

export type Profile = {
  name: string;
  headline: string;
  voice: VoiceInserts;
};

/** Time zone picked in Settings; undefined follows each viewer's device, as the demo always does. */
export async function getTimeZone(): Promise<string | undefined> {
  if (SANDBOX) return undefined;
  return (await getSetting("time_zone")) || undefined;
}

export async function getProfile(): Promise<Profile> {
  return {
    name: (await getSetting("profile_name")) || "Your Name",
    headline: (await getSetting("profile_headline")) || "",
    voice: parseVoiceInserts(await getSetting("voice_inserts")),
  };
}
