import { useState, useRef, useEffect } from "react";

const THEMES = {
  silver: {
    name: "Silver", bodyBg: "#ECEAE8", bodyShad: "#C8C6C4", bodyShadLight: "#FFFFFF",
    screenBg: "#0A0A0A", screenTint: "#777777",
    wheelBg: "#E8E6E4", wheelShad: "#C4C2C0", wheelLight: "#FFFFFF",
    centerBg: "#DDDBD8", labelColor: "#9A9896", dot: "#888888",
  },
  afterglow: {
    name: "Afterglow", bodyBg: "#E8E0D8", bodyShad: "#C8C0B8", bodyShadLight: "#FFFAF5",
    screenBg: "#120810", screenTint: "#C4728A",
    wheelBg: "#E2D8D0", wheelShad: "#BFBAB4", wheelLight: "#F5F0EC",
    centerBg: "#DDD5CC", labelColor: "#A89890", dot: "#C4728A",
  },
  sunrise: {
    name: "ERA 03", bodyBg: "#EDE5D8", bodyShad: "#CCC4B4", bodyShadLight: "#FFFCF5",
    screenBg: "#0D1008", screenTint: "#C8922A",
    wheelBg: "#E8DDD0", wheelShad: "#C4B8A8", wheelLight: "#FFF8EC",
    centerBg: "#E0D4C0", labelColor: "#A89070", dot: "#C8922A",
  },
};

// ─── Static fallback catalogue (kept in sync with releases.json) ─────────────
// To add a new release: update public/releases.json AND add it here as fallback.
const CATALOGUE_FALLBACK = {
  holdonholdon: {
    label: "hold on, hold on", subtitle: "Single · 2026",
    tracks: [
      { label: "hold on, hold on", spotifyId: "1TbP7GUO4DdTDHW9VWXEuH", appleMusicUrl: "https://music.apple.com/search?term=joya+hold+on+hold+on", duration: "" },
    ],
  },
  lemons: {
    label: "lemons", subtitle: "Single · 2026",
    youtubeId: "n2a9CSKgvsc",
    tracks: [
      { label: "lemons", spotifyId: "32GgQmuBSuHrYc0XNvfv0v", youtubeId: "n2a9CSKgvsc", appleMusicUrl: "https://music.apple.com/search?term=joya+lemons", duration: "" },
    ],
  },
  goodstuff: {
    label: "Good stuff", subtitle: "Single · 2026",
    youtubeId: "9LQPA11jLzY",
    tracks: [
      { label: "Good stuff", spotifyId: "5ljUNyhVQtSjJFAjFtrKnf", youtubeId: "9LQPA11jLzY", appleMusicUrl: "https://music.apple.com/search?term=joya+good+stuff", duration: "" },
    ],
  },
  era03: { label: "what if it all works out?", subtitle: "EP · coming 2026", locked: true, tracks: [] },
  live: {
    label: "Live at PizzaExpress London", subtitle: "Single · 2026",
    tracks: [
      { label: "Fireflies (Live)", spotifyId: "4TNhEYVS89TphrTHUvfD6F", appleMusicUrl: "https://music.apple.com/search?term=joya+fireflies+live", duration: "3:21" },
      { label: "Like Snow (Live)", spotifyId: "2brm5Ih3N8ovReUAtQfEBh", appleMusicUrl: "https://music.apple.com/search?term=joya+like+snow+live", duration: "2:57" },
    ],
  },
  livesoho: {
    label: "Live at Soho House", subtitle: "Single",
    tracks: [
      { label: "Apocalypse Love Song (Live)", spotifyId: "7w83fUZQN3dJG9nIblBoUJ", appleMusicUrl: "https://music.apple.com/search?term=joya+apocalypse+love+song", duration: "" },
      { label: "Young Folks (Live)", spotifyId: "4UmzoCOf58mrvQsEol3sP2", appleMusicUrl: "https://music.apple.com/search?term=joya+young+folks", duration: "" },
    ],
  },
  wickedgame: {
    label: "Wicked Game", subtitle: "Single · 2025",
    tracks: [{ label: "Wicked Game", spotifyId: "5BXIqNb33yb1IiPvmNYvV8", appleMusicUrl: "https://music.apple.com/search?term=joya+wicked+game", duration: "2:31" }],
  },
  afterglowEP: {
    label: "AFTERGLOW EP", subtitle: "EP · 2025 · 6 songs",
    tracks: [
      { label: "Afterglow", spotifyId: "6OrqRp6l8Yx9iNeTWa2Br5", appleMusicUrl: "https://music.apple.com/search?term=joya+afterglow", duration: "2:08" },
      { label: "In Between", spotifyId: "5S2UwSvHyy82XA6KdhnPSa", appleMusicUrl: "https://music.apple.com/search?term=joya+in+between", duration: "2:13" },
      { label: "wish u the best (voice memo)", spotifyId: "38Ad2oOCOwawMSDz5woff1", appleMusicUrl: "https://music.apple.com/search?term=joya+wish+u+the+best", duration: "1:00" },
      { label: "Inertia", spotifyId: "5i2ebk1q837ky2fawuM5Ce", appleMusicUrl: "https://music.apple.com/search?term=joya+inertia", duration: "1:10" },
      { label: "Strings Attached", spotifyId: "3PxBAVoKrF3SwAQqEvzgHC", appleMusicUrl: "https://music.apple.com/search?term=joya+strings+attached", duration: "2:58" },
      { label: "Like Snow", spotifyId: "2mYgPULx9QgpxT8FQCUPCx", appleMusicUrl: "https://music.apple.com/search?term=joya+like+snow", duration: "2:51" },
    ],
  },
  singles2024: {
    label: "Singles · 2024", subtitle: "Birds of a Feather, Fireflies + more",
    tracks: [
      { label: "Birds of a Feather", spotifyId: "4DG3IzN5U3inciYBjO2bms", appleMusicUrl: "https://music.apple.com/search?term=joya+birds+of+a+feather", duration: "2:15" },
      { label: "Fireflies", spotifyId: "26BGPHSmjchqcViaelHuJj", appleMusicUrl: "https://music.apple.com/search?term=joya+fireflies", duration: "3:10" },
      { label: "For What It's Worth (Mengzy Remix)", spotifyId: "1tQhIopGmBgRSIYBc2a1gm", appleMusicUrl: "https://music.apple.com/search?term=joya+for+what+its+worth+remix", duration: "3:28" },
      { label: "Confetti", spotifyId: "1gdGrigcX8XMqs0mIYsxTo", appleMusicUrl: "https://music.apple.com/search?term=joya+confetti", duration: "1:57" },
      { label: "In Between", spotifyId: "46HV59uHgPKBntPWvVIQdZ", appleMusicUrl: "https://music.apple.com/search?term=joya+in+between", duration: "2:13" },
      { label: "沉積岩", spotifyId: "7abzorNnx5iI2r4Q7Ash9V", appleMusicUrl: "https://music.apple.com/search?term=joya+sedimentary+rock", duration: "3:33" },
      { label: "Strings Attached", spotifyId: "6IMAEIoIOnQX5j5YXyRpaX", appleMusicUrl: "https://music.apple.com/search?term=joya+strings+attached", duration: "2:58" },
      { label: "Let's Stay In", spotifyId: "4ez32AQQjqjw4F1hItmqA0", appleMusicUrl: "https://music.apple.com/search?term=joya+lets+stay+in", duration: "2:30" },
      { label: "Like Snow", spotifyId: "2mYgPULx9QgpxT8FQCUPCx", appleMusicUrl: "https://music.apple.com/search?term=joya+like+snow", duration: "2:51" },
      { label: "Credit", spotifyId: "4Q8t1HBOX9lb8QQRcoGK1l", appleMusicUrl: "https://music.apple.com/search?term=joya+credit", duration: "2:41" },
      { label: "For What It's Worth", spotifyId: "31hXMEaAU9fZy21oKRzP7H", appleMusicUrl: "https://music.apple.com/search?term=joya+for+what+its+worth", duration: "4:10" },
      { label: "If Ever She Goes", spotifyId: "1HJWrsYjZFE27z16TVgoBb", appleMusicUrl: "https://music.apple.com/search?term=joya+if+ever+she+goes", duration: "3:50" },
      { label: "It's Starting to Rain", spotifyId: "0EwaVbFSx9crgupRCW5ybI", appleMusicUrl: "https://music.apple.com/search?term=joya+its+starting+to+rain", duration: "1:33" },
      { label: "Lost Boy, Lost City", spotifyId: "2rb8Kwb5bD5uqbdDL1xSd1", appleMusicUrl: "https://music.apple.com/search?term=joya+lost+boy+lost+city", duration: "2:23" },
    ],
  },
  sheisJoya: {
    label: "She Is Joya", subtitle: "EP · 2023 · 6 songs",
    tracks: [
      { label: "Credit", spotifyId: "62KkYxRI9GVPQRklRPL6Gn", appleMusicUrl: "https://music.apple.com/search?term=joya+credit", duration: "2:41" },
      { label: "Lost Boy, Lost City", spotifyId: "1Aghtva82124tKNSphTfAE", appleMusicUrl: "https://music.apple.com/search?term=joya+lost+boy+lost+city", duration: "2:23" },
      { label: "It's Starting to Rain", spotifyId: "2R83ZhASdX7JKHICV77ghf", appleMusicUrl: "https://music.apple.com/search?term=joya+its+starting+to+rain", duration: "1:33" },
      { label: "If Ever She Goes", spotifyId: "5rQpGHAgk4UPzFRPnLwrrv", appleMusicUrl: "https://music.apple.com/search?term=joya+if+ever+she+goes", duration: "3:50" },
      { label: "For What It's Worth", spotifyId: "6IjpcPaQ6tn0RbhekWCuqy", appleMusicUrl: "https://music.apple.com/search?term=joya+for+what+its+worth", duration: "4:10" },
      { label: "The Villain", spotifyId: "6SPwG3tIxVJG9DffsfAnaS", appleMusicUrl: "https://music.apple.com/search?term=joya+the+villain", duration: "2:23" },
    ],
  },
  early: {
    label: "Early Singles", subtitle: "2020–2023",
    tracks: [
      { label: "Waltz with Me This Christmas", spotifyId: "5E99m7fKExWEE5Tprt2CoG", appleMusicUrl: "https://music.apple.com/search?term=joya+waltz+with+me+this+christmas", duration: "3:06" },
      { label: "Put Me at Ease", spotifyId: "0Bgi0LKfXBTZ6E1iq77znw", appleMusicUrl: "https://music.apple.com/search?term=joya+put+me+at+ease", duration: "3:16" },
      { label: "Raindrops on Roses", spotifyId: "5lb8t5neiIY8u9SAfNSLxU", appleMusicUrl: "https://music.apple.com/search?term=joya+raindrops+on+roses", duration: "5:30" },
      { label: "Strongest", spotifyId: "0nWI4hmKSV2GQgx68hn8yO", appleMusicUrl: "https://music.apple.com/search?term=joya+strongest", duration: "4:00" },
      { label: "Some Things", spotifyId: "3Am13LpMMRULWk6DOHgSWq", appleMusicUrl: "https://music.apple.com/search?term=joya+some+things", duration: "3:41" },
      { label: "Inevitable", spotifyId: "2gzzBxirdE7ZSepACyRyB4", appleMusicUrl: "https://music.apple.com/search?term=joya+inevitable", duration: "3:21" },
      { label: "I Have Seen the Future (World Oceans Day)", spotifyId: "5EmkvpSpY46lfsmzmzGVXs", appleMusicUrl: "https://music.apple.com/search?term=joya+i+have+seen+the+future", duration: "" },
    ],
  },
};

const MUSIC_MENU_FALLBACK = [
  { label: "hold on, hold on", key: "holdonholdon" },
  { label: "lemons", key: "lemons" },
  { label: "Good stuff", key: "goodstuff" },
  { label: "what if it all works out?", key: "era03" },
  { label: "Live at PizzaExpress", key: "live" },
  { label: "Live at Soho House", key: "livesoho" },
  { label: "AFTERGLOW EP", key: "afterglowEP" },
  { label: "Wicked Game", key: "wickedgame" },
  { label: "Singles · 2024", key: "singles2024" },
  { label: "She Is Joya EP", key: "sheisJoya" },
  { label: "Early Singles", key: "early" },
];

const WORDS = {
  en: [
    "Lately, I've been thinking about what songs mean to me.",
    "Sometimes, they're a time travel capsule taking me to a particular place, scent, moment — like the backseat of my parents' 7 seater on the weekends where Gene Kelly's Singing in the Rain, Carole King, and Fool's Garden's Lemon Tree, to the Bee Gees, the Beatles' Strawberry Fields, would evoke emotions I didn't have the vocabulary for yet. Why some songs would immediately create this sense of ache that I craved when later in my life I felt my first heartache.",
    "Other times, songs would be my escape — or a way to feel like I'm experiencing what someone else has so intimately that we end up with the same words and sounds for it. And at the same time, a place for exploration, adventure, rebellion. Something both for myself and something to share with the people I love, one earbud each.",
    "Most of my next body of work was written just before my baby girl arrived. The world was (and still is, honestly) a lot, with more loud and frightening news by the day, with the sense of it all being mostly out of my hands.",
    "Just short of being paralyzed, I turned again to songs and songwriting to process all these big thoughts and came to a conclusion — for now — that if I can't fix the big things, what I can do is turn toward the small ones immediately in front of me. Specifically the people around me, staying present, watching the leaves go green then yellow, choosing acts of love I could actually control — calling a friend, texting them when I think of them, a thoughtful gift... all of these things which sound obvious until they aren't.",
    "Choosing to be hopeful, choosing to love felt like the best possible act of rebellion I could have, in a world that threatened to paralyse and encourage fewer open hearts.",
    "My favorite part of watching live music, besides witnessing the artists in their element, is watching people at those concerts, including my own. Music does something in a room that I've seen little of elsewhere.",
    "Strangers singing to each other, protecting each other for a little while, hearts open, exchanging a moment of connection — people who on the streets may have been annoyed at a stranger being so close on the MTR, not minding they're standing side by side because they're joined together by some invisible force that that moment creates.",
    "I've felt it and that's what I keep chasing in everything I write. That's the whole point.",
    "Afterglow was an internal exploration of my inner world. The upcoming songs are about navigating the messy middle — in our lives and in the messy external world.",
    "— j",
  ],
  zh: [
    "最近，我一直在思考，歌曲對我來說意味著什麼。",
    "有時，它們像時光膠囊，把我帶回某個特定的地方、氣味、瞬間——比如週末坐在父母七人車的後座，Gene Kelly 的《Singin' in the Rain》、Carole King、Fool's Garden 的《Lemon Tree》，到 Bee Gees，到 Beatles 的《Strawberry Fields》，喚起了那些我當時還沒有詞彙去形容的情感。為什麼有些歌曲會立刻讓我產生一種渴望的酸澀，而這種感覺，在我後來初嘗心碎時，竟如此熟悉。",
    "有時，歌曲是我的逃離——或者是一種方式，讓我感覺我正在如此親密地經歷別人的故事，最終我們用同樣的文字和聲音去詮釋它。同時，它也是探索、冒險、反叛的場所。既是屬於我自己的，也是可以與我感的人分享的——一人一隻耳機。",
    "我下一批作品大多是在我的女兒出生前不久寫的。這個世界（老實說，現在仍然如此）真的很沉重，每天都有更多喧進而令人恐懼的消息，一切似乎都不在我的控制之中。",
    "在幾乎陷入癏癠的邊緣，我再次轉向歌曲與創作，去消化這些龐大的思緒，並得出了一個結論——至少目前是這樣：如果我無法修復大的事情，我能做的，就是轉向眼前那些小的事情。具體來說，是身邊的人，是活在當下，是看著樹葉由綠變黃，是選擇我真正能控制的愛的行動——打電話給朋友，想到他們時傳一條訊息，一份用心的禮物……這些聽起來理所當然，直到它們不再理所當然。",
    "選擇保持希望，選擇去愛，在一個威脅讓人麻木、讓人關閉心扔的世界裡，感覺是我能做的最好的反抗。",
    "觀看現場音樂時，除了見證藝術家在自己領域中的狀態，我最喜歡的，是觀察台下的觀眾——包括在我自己的演出中。音樂能在一個空間裡做到的事，是我在其他地方很少見到的。",
    "降生人彼歌唱，暫時守護著對方，心扔敎開，交換一個連結的瞬間——那些在街上可能因為地鐵裡降生人靠得太近而感到煌燥的人，此刻卻毫不介意肩並肩站著，因為他們被那個瞬間所創造的某種無形力量連結在一起。",
    "我感受過那種力量，那就是我在每首歌裡不斷追寛的東西。這就是全部的意義所在。",
    "《Afterglow》是一次對我內心世界的探索。而即將到來的歌曲，是關於如何在混亂的中間地帶前行——在我們的生活中，也在混亂的外部世界中。",
    "— j",
  ],
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function addUtm(url) {
  if (!url) return url;
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}utm_source=ipod&utm_medium=web`;
}

function getAngle(cx, cy, x, y) { return Math.atan2(y - cy, x - cx) * (180 / Math.PI); }

function clickAudio(theme) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    o.frequency.setValueAtTime(theme === "silver" ? 700 : theme === "sunrise" ? 900 : 800, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 0.035);
    g.gain.setValueAtTime(0.06, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
    o.start(); o.stop(ctx.currentTime + 0.04);
  } catch (e) {}
}

function selectAudio(theme) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [0, 0.055].forEach(t => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      o.frequency.setValueAtTime(theme === "silver" ? 500 : theme === "sunrise" ? 700 : 600, ctx.currentTime + t);
      o.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + t + 0.045);
      g.gain.setValueAtTime(0.06, ctx.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t + 0.05);
      o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.06);
    });
  } catch (e) {}
}

// ─── Hooks ────────────────────────────────────────────────────────────────────

// Fetches cover art + metadata from Spotify oEmbed (public, no auth)
function useTrackMeta(spotifyId) {
  const [meta, setMeta] = useState(null);
  useEffect(() => {
    if (!spotifyId) return;
    setMeta(null);
    fetch(`https://open.spotify.com/oembed?url=https://open.spotify.com/track/${spotifyId}`)
      .then(r => r.json())
      .then(d => setMeta({ title: d.title, artist: d.provider_name || "JOYA", thumb: d.thumbnail_url }))
      .catch(() => setMeta({ title: null, artist: "JOYA", thumb: null }));
  }, [spotifyId]);
  return meta;
}

// Fetches releases.json and merges with fallback data
function useReleases() {
  const [catalogue, setCatalogue] = useState(CATALOGUE_FALLBACK);
  const [musicMenu, setMusicMenu] = useState(MUSIC_MENU_FALLBACK);

  useEffect(() => {
    fetch("./releases.json")
      .then(r => r.json())
      .then(data => {
        if (data?.catalogue) setCatalogue(data.catalogue);
        if (data?.menu) setMusicMenu(data.menu);
      })
      .catch(() => {}); // silently fall back to hardcoded data
  }, []);

  return { catalogue, musicMenu };
}

// ─── Components ───────────────────────────────────────────────────────────────

function MenuList({ items, idx, T }) {
  return (
    <div style={{ position: "relative", paddingTop: 2, flex: 1, overflow: "hidden" }}>
      {items.map((item, i) => (
        <div key={i} style={{
          padding: "4px 10px 4px 8px", display: "flex", alignItems: "center", gap: 6,
          background: i === idx ? T.screenTint : "transparent",
          borderLeft: i === idx ? "3px solid rgba(255,255,255,0.45)" : "3px solid transparent",
        }}>
          {item.locked && <span style={{ fontSize: 7, color: i === idx ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.2)" }}>🔒</span>}
          <span style={{
            fontSize: 11, fontWeight: i === idx ? 600 : 400,
            color: i === idx ? "#fff" : "rgba(255,255,255,0.55)",
            flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
          }}>{item.label}</span>
          {item.sub && <span style={{ fontSize: 7.5, color: "rgba(255,255,255,0.22)", flexShrink: 0 }}>{item.sub}</span>}
          {item.duration && <span style={{ fontSize: 7.5, color: i === idx ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.2)", flexShrink: 0, fontFamily: "'DM Mono',monospace" }}>{item.duration}</span>}
          {!item.locked && !item.sub && !item.duration && <span style={{ fontSize: 9, color: "rgba(255,255,255,0.2)" }}>›</span>}
        </div>
      ))}
      <div style={{ position: "absolute", right: 3, top: 8, bottom: 8, width: 2, background: "rgba(255,255,255,0.06)", borderRadius: 1 }}>
        <div style={{ position: "absolute", width: 2, background: T.screenTint, borderRadius: 1, height: "28%", transition: "top 0.2s", top: items.length > 1 ? `${(idx / Math.max(1, items.length - 1)) * 70}%` : "0%" }} />
      </div>
    </div>
  );
}

function NowPlaying({ track, T }) {
  const meta = useTrackMeta(track?.spotifyId);
  const [shared, setShared] = useState(false);
  const hasVideo = !!track?.youtubeId;
  // Default to info view; user switches to video via the button
  const [showVideo, setShowVideo] = useState(false);

  // Reset to info view when track changes
  useEffect(() => { setShowVideo(false); }, [track?.youtubeId]);

  const spotifyUrl = addUtm(`https://open.spotify.com/track/${track?.spotifyId}`);
  const appleMusicUrl = addUtm(
    track?.appleMusicUrl ||
    `https://music.apple.com/search?term=joya+${encodeURIComponent(track?.label || "")}`
  );
  const youtubeWatchUrl = track?.youtubeId
    ? addUtm(`https://youtu.be/${track.youtubeId}`)
    : null;

  async function doShare() {
    const url = youtubeWatchUrl || spotifyUrl;
    const text = `listening to ${track?.label} by JOYA`;
    try {
      if (navigator.share) { await navigator.share({ title: "JOYA", text, url }); }
      else { await navigator.clipboard.writeText(`${text} ${url}`); }
      setShared(true); setTimeout(() => setShared(false), 2000);
    } catch (e) {}
  }

  // ── Video view ──────────────────────────────────────────────────────────────
  if (hasVideo && showVideo) {
    return (
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* YouTube embed fills all available space */}
        <div style={{ flex: 1, position: "relative", overflow: "hidden", background: "#000" }}>
          <iframe
            src={`https://www.youtube.com/embed/${track.youtubeId}?rel=0&modestbranding=1&autoplay=1`}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: "none" }}
            allowFullScreen
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            title={track.label}
          />
        </div>
        {/* Compact action strip below video */}
        <div style={{
          flexShrink: 0, display: "flex", gap: 2, padding: "2px 4px",
          background: "rgba(0,0,0,0.9)", alignItems: "center",
        }}>
          <a href={spotifyUrl} target="_blank" rel="noreferrer"
            style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "3px 0", background: "#1DB95420", borderRadius: 3, textDecoration: "none" }}>
            <span style={{ fontSize: 7, color: "#1DB954", fontFamily: "'DM Mono',monospace", fontWeight: 600 }}>▶ spotify</span>
          </a>
          <a href={appleMusicUrl} target="_blank" rel="noreferrer"
            style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "3px 0", background: "rgba(255,255,255,0.05)", borderRadius: 3, textDecoration: "none" }}>
            <span style={{ fontSize: 7, color: "rgba(255,255,255,0.5)", fontFamily: "'DM Mono',monospace" }}> apple music</span>
          </a>
          <button onClick={() => setShowVideo(false)}
            style={{ flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", padding: "3px 6px", background: "rgba(255,255,255,0.07)", borderRadius: 3, border: "none", cursor: "pointer" }}>
            <span style={{ fontSize: 7, color: "rgba(255,255,255,0.4)", fontFamily: "'DM Mono',monospace" }}>info ›</span>
          </button>
        </div>
      </div>
    );
  }

  // ── Info / links view ───────────────────────────────────────────────────────
  const displayTitle = track?.label || "";

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Cover art */}
      <div style={{ position: "relative", width: "100%", height: 80, flexShrink: 0, overflow: "hidden" }}>
        {meta?.thumb ? (
          <img
            src={meta.thumb}
            alt={displayTitle}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        ) : (
          <div style={{
            width: "100%", height: "100%",
            background: `linear-gradient(135deg, ${T.screenTint}44, ${T.screenTint}11)`,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <span style={{ fontSize: 28, opacity: 0.3 }}>♪</span>
          </div>
        )}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.75) 100%)" }} />
        <div style={{ position: "absolute", bottom: 6, left: 8, right: 8 }}>
          <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, fontWeight: 600, color: "#fff", lineHeight: 1.2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{displayTitle}</div>
          <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 7.5, color: "rgba(255,255,255,0.6)", marginTop: 1, letterSpacing: "0.06em" }}>JOYA</div>
        </div>
      </div>

      {/* Actions */}
      <div style={{ padding: "5px 6px 4px", display: "flex", flexDirection: "column", gap: 3, flex: 1 }}>
        {/* Watch video CTA — shown when video is available */}
        {hasVideo && (
          <button onClick={() => setShowVideo(true)}
            style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 5, padding: "5px 8px", background: "rgba(255,30,30,0.85)", borderRadius: 5, border: "none", cursor: "pointer", textDecoration: "none" }}>
            <span style={{ fontSize: 10 }}>▶</span>
            <span style={{ fontSize: 8, color: "#fff", fontFamily: "'DM Mono',monospace", letterSpacing: "0.06em", fontWeight: 600 }}>watch music video</span>
          </button>
        )}

        {/* Spotify */}
        <a href={spotifyUrl} target="_blank" rel="noreferrer"
          style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 5, padding: hasVideo ? "4px 8px" : "6px 8px", background: "#1DB954", borderRadius: 5, textDecoration: "none" }}>
          <span style={{ fontSize: 11 }}>▶</span>
          <span style={{ fontSize: 8.5, color: "#fff", fontFamily: "'DM Mono',monospace", letterSpacing: "0.06em", fontWeight: 600 }}>play on spotify</span>
        </a>

        {/* Apple Music */}
        <a href={appleMusicUrl} target="_blank" rel="noreferrer"
          style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "4px", background: "rgba(255,255,255,0.06)", borderRadius: 4, textDecoration: "none" }}>
          <span style={{ fontSize: 7.5, color: "rgba(255,255,255,0.45)", fontFamily: "'DM Mono',monospace" }}>open in apple music ↗</span>
        </a>

        {/* YouTube watch link (when video exists) */}
        {hasVideo && youtubeWatchUrl && (
          <a href={youtubeWatchUrl} target="_blank" rel="noreferrer"
            style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "4px", background: "rgba(255,255,255,0.04)", borderRadius: 4, textDecoration: "none" }}>
            <span style={{ fontSize: 7.5, color: "rgba(255,255,255,0.35)", fontFamily: "'DM Mono',monospace" }}>watch on youtube ↗</span>
          </a>
        )}

        {/* Follow + Share */}
        <div style={{ display: "flex", gap: 3, marginTop: hasVideo ? 0 : 1 }}>
          <a href={addUtm("https://play.sheisjoya.com/now")} target="_blank" rel="noreferrer"
            style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "4px", background: `${T.screenTint}33`, borderRadius: 4, textDecoration: "none" }}>
            <span style={{ fontSize: 7.5, color: T.screenTint, fontFamily: "'DM Mono',monospace", fontWeight: 600 }}>+ follow joya</span>
          </a>
          <button onClick={doShare}
            style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "4px", background: "rgba(255,255,255,0.05)", borderRadius: 4, border: "none", cursor: "pointer" }}>
            <span style={{ fontSize: 7.5, color: "rgba(255,255,255,0.4)", fontFamily: "'DM Mono',monospace" }}>{shared ? "copied ✓" : "share ↑"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function JoyaIPod() {
  const [themeName, setThemeName] = useState("silver");
  const T = THEMES[themeName];
  const [era03Unlocked] = useState(() => new URLSearchParams(window.location.search).get("era03") === "unlocked");

  const { catalogue, musicMenu } = useReleases();

  const nav = useRef({ view: "main", history: [], idx: 0, albumKey: null });
  const [, rerender] = useState(0);
  const tick = () => rerender(n => n + 1);

  const [track, setTrack] = useState(null);
  const [lang, setLang] = useState("en");
  const [shuffled, setShuffled] = useState(false);
  const [centerPressed, setCenterPressed] = useState(false);
  const wordsRef = useRef(null);
  const wheelRef = useRef(null);
  const drag = useRef({ active: false, lastAngle: 0, accumulated: 0, cx: 0, cy: 0 });
  const swipeRef = useRef({ startX: 0, startY: 0 });
  const holdTimer = useRef(null);

  function getMenu(view) {
    if (view === "main") return [
      { label: "Message from Joya", to: "words" },
      { label: "Music", to: "music" },
      { label: "Follow Joya", to: "follow" },
    ];
    if (view === "music") return musicMenu.map(m => ({ label: m.label, to: "album", albumKey: m.key }));
    if (view === "album") {
      const album = catalogue[nav.current.albumKey];
      if (!album) return [];
      if (album.locked && !era03Unlocked) return [
        { label: "Coming 2026", locked: true, noop: true },
        { label: "Follow to hear it first", to: "follow" },
      ];
      const tracks = shuffled ? [...album.tracks].sort(() => Math.random() - 0.5) : album.tracks;
      return tracks.map(t => ({ label: t.label, duration: t.duration, track: true, trackData: t }));
    }
    if (view === "follow") return [
      { label: "Follow on Spotify", sub: "spotify.com", url: "https://open.spotify.com/artist/0eVN99QzrUY98uCiqa3vcu" },
      { label: "Follow on Apple Music", sub: "music.apple", url: "https://music.apple.com/us/artist/joya/82430926" },
      { label: "Follow on YouTube", sub: "youtube.com", url: "https://youtube.com/@sheisjoya" },
      { label: "Follow on Instagram", sub: "@sheisjoya", url: "https://instagram.com/sheisjoya" },
      { label: "All platforms", sub: "sheisjoya.com", url: "https://play.sheisjoya.com/now" },
    ];
    return [];
  }

  function screenTitle() {
    const { view, albumKey } = nav.current;
    if (view === "album" && albumKey) return (catalogue[albumKey]?.label || "").toUpperCase().slice(0, 18);
    return { main: "JOYA", words: "FROM JOYA", music: "MUSIC", follow: "FOLLOW JOYA", nowplaying: "NOW PLAYING" }[view] || "JOYA";
  }

  function pushView(to, extra = {}) {
    selectAudio(themeName);
    if (navigator.vibrate) navigator.vibrate([12, 8, 12]);
    nav.current.history.push(nav.current.view);
    nav.current.view = to;
    nav.current.idx = 0;
    if (extra.albumKey !== undefined) nav.current.albumKey = extra.albumKey;
    tick();
  }

  function goBack() {
    clickAudio(themeName);
    if (navigator.vibrate) navigator.vibrate(8);
    if (!nav.current.history.length) return;
    nav.current.view = nav.current.history.pop();
    nav.current.idx = 0;
    setShuffled(false);
    tick();
  }

  function scroll(dir) {
    clickAudio(themeName);
    if (navigator.vibrate) navigator.vibrate(8);
    const v = nav.current.view;
    if (v === "words") { if (wordsRef.current) wordsRef.current.scrollTop += dir * 32; return; }
    if (v === "nowplaying") return;
    const menu = getMenu(v);
    if (!menu.length) return;
    nav.current.idx = Math.max(0, Math.min(menu.length - 1, nav.current.idx + dir));
    tick();
  }

  function select() {
    const { view, idx } = nav.current;
    const menu = getMenu(view);
    const item = menu[idx];
    if (!item || item.noop) return;
    if (item.url) { selectAudio(themeName); window.open(addUtm(item.url), "_blank"); return; }
    if (item.track) {
      selectAudio(themeName);
      setTrack(item.trackData);
      pushView("nowplaying");
      return;
    }
    if (item.to === "album") {
      const album = catalogue[item.albumKey];
      if (album && !album.locked && album.tracks?.length === 1) {
        selectAudio(themeName);
        setTrack(album.tracks[0]);
        nav.current.history.push(nav.current.view);
        nav.current.view = "nowplaying";
        nav.current.idx = 0;
        tick();
        return;
      }
      pushView("album", { albumKey: item.albumKey });
      return;
    }
    if (item.to) { pushView(item.to); return; }
  }

  function onCenterDown() {
    holdTimer.current = setTimeout(() => {
      if (nav.current.view === "album") {
        setShuffled(s => !s);
        if (navigator.vibrate) navigator.vibrate([20, 10, 20]);
        tick();
      }
    }, 800);
  }
  function onCenterUp() { clearTimeout(holdTimer.current); }

  useEffect(() => {
    const h = (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); scroll(1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); scroll(-1); }
      else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(); }
      else if (e.key === "Escape") { e.preventDefault(); goBack(); }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [themeName, shuffled, catalogue, musicMenu]);

  function onPD(e) {
    if (!wheelRef.current) return;
    const r = wheelRef.current.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const dx = e.clientX - cx, dy = e.clientY - cy;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 50 || dist > r.width / 2 + 4) return;
    e.preventDefault();
    drag.current = { active: true, lastAngle: getAngle(cx, cy, e.clientX, e.clientY), accumulated: 0, cx, cy };
    wheelRef.current.setPointerCapture(e.pointerId);
  }
  function onPM(e) {
    if (!drag.current.active) return;
    const { cx, cy } = drag.current;
    const angle = getAngle(cx, cy, e.clientX, e.clientY);
    let delta = angle - drag.current.lastAngle;
    if (delta > 180) delta -= 360; if (delta < -180) delta += 360;
    drag.current.accumulated += delta; drag.current.lastAngle = angle;
    const THRESH = 20;
    while (drag.current.accumulated >= THRESH) { scroll(1); drag.current.accumulated -= THRESH; }
    while (drag.current.accumulated <= -THRESH) { scroll(-1); drag.current.accumulated += THRESH; }
  }
  function onPU() { drag.current.active = false; }

  function onWheelClick(e) {
    if (!wheelRef.current) return;
    const r = wheelRef.current.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const dx = e.clientX - cx, dy = e.clientY - cy;
    if (Math.sqrt(dx * dx + dy * dy) < 50) return;
    const angle = Math.atan2(dy, dx) * (180 / Math.PI);
    if (angle >= -135 && angle <= -45) goBack();
    else if (angle >= 45 && angle <= 135) { clickAudio(themeName); }
    else if (angle > 135 || angle < -135) scroll(-1);
    else scroll(1);
  }

  function onTS(e) { swipeRef.current = { startX: e.touches[0].clientX, startY: e.touches[0].clientY }; }
  function onTE(e) {
    const dx = e.changedTouches[0].clientX - swipeRef.current.startX;
    const dy = Math.abs(e.changedTouches[0].clientY - swipeRef.current.startY);
    if (dx > 50 && dy < 40) goBack();
  }

  const { view, idx } = nav.current;
  const currentMenu = getMenu(view);
  const words = WORDS[lang];

  return (
    <div style={{ background: "#D8D4CE", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, fontFamily: "'DM Sans',sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
      <style>{`
        @keyframes pulse{0%,100%{opacity:0.35}50%{opacity:1}}
        .np-pulse{animation:pulse 1.8s ease-in-out infinite}
        .words-sc::-webkit-scrollbar{display:none}
        .words-sc{-ms-overflow-style:none;scrollbar-width:none}
        a{text-decoration:none}
      `}</style>

      <div onTouchStart={onTS} onTouchEnd={onTE} style={{
        width: 300, background: T.bodyBg, borderRadius: 28,
        boxShadow: `8px 8px 20px ${T.bodyShad},-6px -6px 16px ${T.bodyShadLight},inset 0 1px 0 ${T.bodyShadLight}`,
        display: "flex", flexDirection: "column", alignItems: "center",
        padding: "20px 20px 24px", gap: 14, userSelect: "none", position: "relative",
      }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 28, backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.025'/%3E%3C/svg%3E")`, pointerEvents: "none", zIndex: 10 }} />

        <div style={{ width: "100%", borderRadius: 14, padding: 3, boxShadow: `inset 4px 4px 10px ${T.bodyShad},inset -3px -3px 8px ${T.bodyShadLight}` }}>
          <div style={{ width: "100%", height: 176, borderRadius: 11, overflow: "hidden", boxShadow: "inset 0 2px 6px rgba(0,0,0,0.5)" }}>
            <div style={{ width: "100%", height: "100%", background: T.screenBg, display: "flex", flexDirection: "column", overflow: "hidden" }}>

              {/* Status bar */}
              <div style={{ background: `${T.screenTint}22`, borderBottom: `1px solid ${T.screenTint}33`, padding: "3px 8px", display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
                <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 8, fontWeight: 500, color: T.screenTint, letterSpacing: "0.1em", textTransform: "uppercase" }}>{screenTitle()}</span>
                <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                  {track && view !== "nowplaying" && (
                    <div className="np-pulse" onClick={() => pushView("nowplaying")}
                      style={{ width: 5, height: 5, borderRadius: "50%", background: T.screenTint, cursor: "pointer" }} />
                  )}
                  {view === "words" && (
                    <button onClick={() => setLang(l => l === "en" ? "zh" : "en")}
                      style={{ fontFamily: "'DM Mono',monospace", fontSize: 6.5, color: T.screenTint, background: `${T.screenTint}22`, border: "none", borderRadius: 3, padding: "1px 4px", cursor: "pointer" }}>
                      {lang === "en" ? "中文" : "EN"}
                    </button>
                  )}
                  {view === "album" && shuffled && (
                    <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 6.5, color: T.screenTint }}>⇄</span>
                  )}
                  <div style={{ display: "flex", gap: 2, alignItems: "center" }}>
                    {[1, 1, 1, 0.4].map((o, i) => <div key={i} style={{ width: 2.5, height: 3 + i * 1.5, background: `rgba(255,255,255,${o * 0.65})`, borderRadius: 0.5 }} />)}
                    <div style={{ width: 13, height: 6, border: "1px solid rgba(255,255,255,0.4)", borderRadius: 1.5, marginLeft: 2, padding: "1px", display: "flex", alignItems: "center" }}>
                      <div style={{ height: "100%", width: "75%", background: "rgba(255,255,255,0.8)", borderRadius: 1 }} />
                    </div>
                  </div>
                </div>
              </div>
              <div style={{ height: 1, background: `linear-gradient(90deg,transparent,${T.screenTint}28,transparent)`, flexShrink: 0 }} />

              {["main","music","album","follow"].includes(view) && <MenuList items={currentMenu} idx={idx} T={T} />}
              {view === "nowplaying" && track && <NowPlaying track={track} T={T} />}

              {view === "words" && (
                <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
                  <div style={{ padding: "4px 8px 3px", borderBottom: `1px solid ${T.screenTint}18`, flexShrink: 0 }}>
                    <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 7, color: `${T.screenTint}bb`, letterSpacing: "0.08em", textTransform: "uppercase" }}>message from joya</span>
                  </div>
                  <div ref={wordsRef} className="words-sc" style={{ flex: 1, overflowY: "auto", padding: "7px 8px 8px", scrollBehavior: "smooth" }}>
                    {words.map((p, i) => (
                      <p key={`${lang}-${i}`} style={{
                        fontFamily: i === words.length - 1 ? "'DM Mono',monospace" : "'Playfair Display',serif",
                        fontSize: i === words.length - 1 ? 7.5 : 8,
                        fontStyle: i === words.length - 1 ? "normal" : "italic",
                        color: i === words.length - 1 ? T.screenTint : "rgba(255,255,255,0.72)",
                        lineHeight: 1.8, marginBottom: 7, marginTop: 0,
                      }}>{p}</p>
                    ))}
                    <a href={addUtm("https://sheisjoya.substack.com")} target="_blank" rel="noreferrer"
                      style={{ display: "flex", alignItems: "center", gap: 4, padding: "5px 6px", background: `${T.screenTint}15`, borderRadius: 4, marginTop: 4 }}>
                      <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 7, color: T.screenTint, letterSpacing: "0.05em" }}>read more on substack ↗</span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Click wheel */}
        <div style={{ width: 220, height: 220, borderRadius: "50%", background: T.bodyBg, boxShadow: `6px 6px 16px ${T.bodyShad},-5px -5px 12px ${T.bodyShadLight}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <div ref={wheelRef} onPointerDown={onPD} onPointerMove={onPM} onPointerUp={onPU} onPointerCancel={onPU} onClick={onWheelClick}
            style={{ width: 210, height: 210, borderRadius: "50%", background: T.wheelBg, boxShadow: `inset 3px 3px 8px ${T.wheelShad},inset -3px -3px 8px ${T.wheelLight},0 1px 3px rgba(0,0,0,0.15)`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", touchAction: "none", position: "relative" }}>
            {[
              { t: "MENU", s: { top: 13, left: "50%", transform: "translateX(-50%)", fontSize: 8.5 } },
              { t: "▶▶", s: { bottom: 13, left: "50%", transform: "translateX(-50%)", fontSize: 11 } },
              { t: "◀◀", s: { left: 15, top: "50%", transform: "translateY(-50%)", fontSize: 11 } },
              { t: "▶", s: { right: 17, top: "50%", transform: "translateY(-50%)", fontSize: 13 } },
            ].map(({ t, s }) => (
              <span key={t} style={{ position: "absolute", fontFamily: "'DM Mono',monospace", fontWeight: 600, color: T.labelColor, pointerEvents: "none", ...s }}>{t}</span>
            ))}
            <div
              onClick={e => { e.stopPropagation(); setCenterPressed(true); setTimeout(() => setCenterPressed(false), 120); select(); }}
              onMouseDown={e => { e.stopPropagation(); onCenterDown(); setCenterPressed(true); }}
              onMouseUp={e => { onCenterUp(); setCenterPressed(false); }}
              onMouseLeave={() => { onCenterUp(); setCenterPressed(false); }}
              onTouchStart={e => { e.stopPropagation(); onCenterDown(); }}
              onTouchEnd={e => { e.stopPropagation(); onCenterUp(); }}
              style={{
                width: 82, height: 82, borderRadius: "50%", zIndex: 2, cursor: "pointer",
                background: centerPressed ? T.bodyBg : T.centerBg,
                boxShadow: centerPressed
                  ? `inset 3px 3px 8px ${T.wheelShad},inset -2px -2px 6px ${T.wheelLight}`
                  : `4px 4px 10px ${T.wheelShad},-3px -3px 8px ${T.wheelLight},inset 0 1px 2px ${T.wheelLight}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                transition: "box-shadow 0.08s,background 0.08s",
              }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: `${T.labelColor}55` }} />
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 5, alignItems: "center", marginTop: -8 }}>
          <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 8, color: T.labelColor, letterSpacing: "0.08em", opacity: 0.55 }}>JOYA</span>
          <span style={{ width: 3, height: 3, borderRadius: "50%", background: T.labelColor, opacity: 0.3, display: "inline-block" }} />
          <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 8, color: T.labelColor, letterSpacing: "0.06em", opacity: 0.4 }}>sheisjoya.com</span>
        </div>

        <div style={{ width: 52, height: 9, borderRadius: 4, boxShadow: `inset 2px 2px 5px ${T.bodyShad},inset -1px -1px 3px ${T.bodyShadLight}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 3, marginTop: -8 }}>
          {[...Array(6)].map((_, i) => <div key={i} style={{ width: 2, height: 5, background: T.bodyShad, borderRadius: 1, opacity: 0.45 }} />)}
        </div>
      </div>

      {/* Theme switcher */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 20 }}>
        {Object.entries(THEMES).map(([key, theme]) => (
          <button key={key} onClick={() => setThemeName(key)}
            style={{ width: themeName === key ? 30 : 10, height: 10, borderRadius: 5, background: theme.dot, border: themeName === key ? "2px solid rgba(0,0,0,0.2)" : "2px solid transparent", cursor: "pointer", transition: "all 0.25s cubic-bezier(0.34,1.56,0.64,1)", outline: "none", padding: 0, boxShadow: themeName === key ? "2px 2px 5px rgba(0,0,0,0.15)" : "none" }}
            title={theme.name} />
        ))}
      </div>
      <div style={{ marginTop: 7, fontFamily: "'DM Mono',monospace", fontSize: 9, color: "rgba(0,0,0,0.25)", letterSpacing: "0.08em" }}>{THEMES[themeName].name.toLowerCase()}</div>
      <div style={{ marginTop: 10, fontFamily: "'DM Mono',monospace", fontSize: 8, color: "rgba(0,0,0,0.18)", letterSpacing: "0.04em", textAlign: "center", lineHeight: 1.6 }}>
        ↑↓ scroll · enter select · esc back<br />← swipe back · hold center to shuffle
      </div>
    </div>
  );
}
