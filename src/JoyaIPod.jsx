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

const CATALOGUE = {
  era03: { label: "what if it all works out?", subtitle: "EP · coming 2026", locked: true, tracks: [] },
  live: {
    label: "Live at PizzaExpress London", subtitle: "Single · 2026",
    tracks: [
      { label: "Fireflies (Live)", spotifyId: "4TNhEYVS89TphrTHUvfD6F", duration: "3:21" },
      { label: "Like Snow (Live)", spotifyId: "2brm5Ih3N8ovReUAtQfEBh", duration: "2:57" },
    ],
  },
  livesoho: {
    label: "Live at Soho House", subtitle: "Single",
    tracks: [
      { label: "Apocalypse Love Song (Live)", spotifyId: "7w83fUZQN3dJG9nIblBoUJ", duration: "" },
      { label: "Young Folks (Live)", spotifyId: "4UmzoCOf58mrvQsEol3sP2", duration: "" },
    ],
  },
  wickedgame: {
    label: "Wicked Game", subtitle: "Single · 2025",
    tracks: [{ label: "Wicked Game", spotifyId: "5BXIqNb33yb1IiPvmNYvV8", duration: "2:31" }],
  },
  afterglowEP: {
    label: "AFTERGLOW EP", subtitle: "EP · 2025 · 6 songs",
    tracks: [
      { label: "Afterglow", spotifyId: "6OrqRp6l8Yx9iNeTWa2Br5", duration: "2:08" },
      { label: "In Between", spotifyId: "5S2UwSvHyy82XA6KdhnPSa", duration: "2:13" },
      { label: "wish u the best (voice memo)", spotifyId: "38Ad2oOCOwawMSDz5woff1", duration: "1:00" },
      { label: "Inertia", spotifyId: "5i2ebk1q837ky2fawuM5Ce", duration: "1:10" },
      { label: "Strings Attached", spotifyId: "3PxBAVoKrF3SwAQqEvzgHC", duration: "2:58" },
      { label: "Like Snow", spotifyId: "2mYgPULx9QgpxT8FQCUPCx", duration: "2:51" },
    ],
  },
  singles2024: {
    label: "Singles · 2024", subtitle: "Birds of a Feather, Fireflies + more",
    tracks: [
      { label: "Birds of a Feather", spotifyId: "4DG3IzN5U3inciYBjO2bms", duration: "2:15" },
      { label: "Fireflies", spotifyId: "26BGPHSmjchqcViaelHuJj", duration: "3:10" },
      { label: "For What It's Worth (Mengzy Remix)", spotifyId: "1tQhIopGmBgRSIYBc2a1gm", duration: "3:28" },
      { label: "Confetti", spotifyId: "1gdGrigcX8XMqs0mIYsxTo", duration: "1:57" },
      { label: "In Between", spotifyId: "46HV59uHgPKBntPWvVIQdZ", duration: "2:13" },
      { label: "\u6c89\u7a4d\u5ca9", spotifyId: "7abzorNnx5iI2r4Q7Ash9V", duration: "3:33" },
      { label: "Strings Attached", spotifyId: "6IMAEIoIOnQX5j5YXyRpaX", duration: "2:58" },
      { label: "Let's Stay In", spotifyId: "4ez32AQQjqjw4F1hItmqA0", duration: "2:30" },
      { label: "Like Snow", spotifyId: "2mYgPULx9QgpxT8FQCUPCx", duration: "2:51" },
      { label: "Credit", spotifyId: "4Q8t1HBOX9lb8QQRcoGK1l", duration: "2:41" },
      { label: "For What It's Worth", spotifyId: "31hXMEaAU9fZy21oKRzP7H", duration: "4:10" },
      { label: "If Ever She Goes", spotifyId: "1HJWrsYjZFE27z16TVgoBb", duration: "3:50" },
      { label: "It's Starting to Rain", spotifyId: "0EwaVbFSx9crgupRCW5ybI", duration: "1:33" },
      { label: "Lost Boy, Lost City", spotifyId: "2rb8Kwb5bD5uqbdDL1xSd1", duration: "2:23" },
    ],
  },
  sheisJoya: {
    label: "She Is Joya", subtitle: "EP · 2023 · 6 songs",
    tracks: [
      { label: "Credit", spotifyId: "62KkYxRI9GVPQRklRPL6Gn", duration: "2:41" },
      { label: "Lost Boy, Lost City", spotifyId: "1Aghtva82124tKNSphTfAE", duration: "2:23" },
      { label: "It's Starting to Rain", spotifyId: "2R83ZhASdX7JKHICV77ghf", duration: "1:33" },
      { label: "If Ever She Goes", spotifyId: "5rQpGHAgk4UPzFRPnLwrrv", duration: "3:50" },
      { label: "For What It's Worth", spotifyId: "6IjpcPaQ6tn0RbhekWCuqy", duration: "4:10" },
      { label: "The Villain", spotifyId: "6SPwG3tIxVJG9DffsfAnaS", duration: "2:23" },
    ],
  },
  early: {
    label: "Early Singles", subtitle: "2020\u20132023",
    tracks: [
      { label: "Waltz with Me This Christmas", spotifyId: "5E99m7fKExWEE5Tprt2CoG", duration: "3:06" },
      { label: "Put Me at Ease", spotifyId: "0Bgi0LKfXBTZ6E1iq77znw", duration: "3:16" },
      { label: "Raindrops on Roses", spotifyId: "5lb8t5neiIY8u9SAfNSLxU", duration: "5:30" },
      { label: "Strongest", spotifyId: "0nWI4hmKSV2GQgx68hn8yO", duration: "4:00" },
      { label: "Some Things", spotifyId: "3Am13LpMMRULWk6DOHgSWq", duration: "3:41" },
      { label: "Inevitable", spotifyId: "2gzzBxirdE7ZSepACyRyB4", duration: "3:21" },
      { label: "I Have Seen the Future (World Oceans Day)", spotifyId: "5EmkvpSpY46lfsmzmzGVXs", duration: "" },
    ],
  },
};

const MUSIC_MENU = [
  { label: "what if it all works out?", key: "era03" },
  { label: "Live at PizzaExpress", key: "live" },
  { label: "Live at Soho House", key: "livesoho" },
  { label: "AFTERGLOW EP", key: "afterglowEP" },
  { label: "Wicked Game", key: "wickedgame" },
  { label: "Singles \u00b7 2024", key: "singles2024" },
  { label: "She Is Joya EP", key: "sheisJoya" },
  { label: "Early Singles", key: "early" },
];

const VISUALS = [
  { label: "what if it all works out? \u2014 ERA 03", bg: "linear-gradient(135deg,#1A0D04,#4A2510,#8B4520)", text: "WIIAW" },
  { label: "AFTERGLOW EP \u00b7 2025", bg: "linear-gradient(135deg,#1A0810,#4A2535,#C4728A)", text: "AFTERGLOW" },
  { label: "She Is Joya EP \u00b7 2023", bg: "linear-gradient(135deg,#0A100A,#1A2818,#4A6840)", text: "SHE IS JOYA" },
  { label: "Like Snow \u00b7 2024", bg: "linear-gradient(135deg,#0A1020,#1A2848,#6888C8)", text: "LIKE SNOW" },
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
    "\u6700\u8fd1\uff0c\u6211\u4e00\u76f4\u5728\u601d\u8003\uff0c\u6b4c\u66f2\u5c0d\u6211\u4f86\u8aaa\u610f\u5473\u8457\u4ec0\u9ebc\u3002",
    "\u6709\u6642\uff0c\u5b83\u5011\u50cf\u6642\u5149\u81a0\u56ca\uff0c\u628a\u6211\u5e36\u56de\u67d0\u500b\u7279\u5b9a\u7684\u5730\u65b9\u3001\u6c23\u5473\u3001\u77ac\u9593\u2014\u2014\u6bd4\u5982\u9031\u672b\u5750\u5728\u7236\u6bcd\u4e03\u4eba\u8eca\u7684\u5f8c\u5ea7\uff0cGene Kelly \u7684\u300aSingin' in the Rain\u300b\u3001Carole King\u3001Fool's Garden \u7684\u300aLemon Tree\u300b\uff0c\u5230 Bee Gees\uff0c\u5230 Beatles \u7684\u300aStrawberry Fields\u300b\uff0c\u559a\u8d77\u4e86\u90a3\u4e9b\u6211\u7576\u6642\u9084\u6c92\u6709\u8a5e\u5f59\u53bb\u5f62\u5bb9\u7684\u60c5\u611f\u3002\u70ba\u4ec0\u9ebc\u6709\u4e9b\u6b4c\u66f2\u6703\u7acb\u523b\u8b93\u6211\u7522\u751f\u4e00\u7a2e\u6e34\u671b\u7684\u9178\u6f80\uff0c\u800c\u9019\u7a2e\u611f\u89ba\uff0c\u5728\u6211\u5f8c\u4f86\u521d\u5617\u5fc3\u788e\u6642\uff0c\u7adf\u5982\u6b64\u719f\u6089\u3002",
    "\u6709\u6642\uff0c\u6b4c\u66f2\u662f\u6211\u7684\u9003\u96e2\u2014\u2014\u6216\u8005\u662f\u4e00\u7a2e\u65b9\u5f0f\uff0c\u8b93\u6211\u611f\u89ba\u6211\u6b63\u5728\u5982\u6b64\u89aa\u5bc6\u5730\u7d93\u6b77\u5225\u4eba\u7684\u6545\u4e8b\uff0c\u6700\u7d42\u6211\u5011\u7528\u540c\u6a23\u7684\u6587\u5b57\u548c\u8072\u97f3\u53bb\u8a6e\u91cb\u5b83\u3002\u540c\u6642\uff0c\u5b83\u4e5f\u662f\u63a2\u7d22\u3001\u5192\u96aa\u3001\u53cd\u53db\u7684\u5834\u6240\u3002\u65e2\u662f\u5c6c\u65bc\u6211\u81ea\u5df1\u7684\uff0c\u4e5f\u662f\u53ef\u4ee5\u8207\u6211\u611b\u7684\u4eba\u5206\u4eab\u7684\u2014\u2014\u4e00\u4eba\u4e00\u96bb\u8033\u6a5f\u3002",
    "\u6211\u4e0b\u4e00\u6279\u4f5c\u54c1\u5927\u591a\u662f\u5728\u6211\u7684\u5973\u5152\u51fa\u751f\u524d\u4e0d\u4e45\u5beb\u7684\u3002\u9019\u500b\u4e16\u754c\uff08\u8001\u5be6\u8aaa\uff0c\u73fe\u5728\u4ecd\u7136\u5982\u6b64\uff09\u771f\u7684\u5f88\u6c89\u91cd\uff0c\u6bcf\u5929\u90fd\u6709\u66f4\u591a\u55a7\u9032\u800c\u4ee4\u4eba\u6050\u61fc\u7684\u6d88\u606f\uff0c\u4e00\u5207\u4f3c\u4e4e\u90fd\u4e0d\u5728\u6211\u7684\u63a7\u5236\u4e4b\u4e2d\u3002",
    "\u5728\u5e7e\u4e4e\u9677\u5165\u764f\u7660\u7684\u908a\u7de3\uff0c\u6211\u518d\u6b21\u8f49\u5411\u6b4c\u66f2\u8207\u5275\u4f5c\uff0c\u53bb\u6d88\u5316\u9019\u4e9b\u9f90\u5927\u7684\u601d\u7dd2\uff0c\u4e26\u5f97\u51fa\u4e86\u4e00\u500b\u7d50\u8ad6\u2014\u2014\u81f3\u5c11\u76ee\u524d\u662f\u9019\u6a23\uff1a\u5982\u679c\u6211\u7121\u6cd5\u4fee\u5fa9\u5927\u7684\u4e8b\u60c5\uff0c\u6211\u80fd\u505a\u7684\uff0c\u5c31\u662f\u8f49\u5411\u773c\u524d\u90a3\u4e9b\u5c0f\u7684\u4e8b\u60c5\u3002\u5177\u9ad4\u4f86\u8aaa\uff0c\u662f\u8eab\u908a\u7684\u4eba\uff0c\u662f\u6d3b\u5728\u7576\u4e0b\uff0c\u662f\u770b\u8457\u6a39\u8449\u7531\u7da0\u8b8a\u9ec3\uff0c\u662f\u9078\u64c7\u6211\u771f\u6b63\u80fd\u63a7\u5236\u7684\u611b\u7684\u884c\u52d5\u2014\u2014\u6253\u96fb\u8a71\u7d66\u670b\u53cb\uff0c\u60f3\u5230\u4ed6\u5011\u6642\u50b3\u4e00\u689d\u8a0a\u606f\uff0c\u4e00\u4efd\u7528\u5fc3\u7684\u79ae\u7269\u2026\u2026\u9019\u4e9b\u807d\u8d77\u4f86\u7406\u6240\u7576\u7136\uff0c\u76f4\u5230\u5b83\u5011\u4e0d\u518d\u7406\u6240\u7576\u7136\u3002",
    "\u9078\u64c7\u4fdd\u6301\u5e0c\u671b\uff0c\u9078\u64c7\u53bb\u611b\uff0c\u5728\u4e00\u500b\u5a01\u8105\u8b93\u4eba\u9ebb\u6728\u3001\u8b93\u4eba\u95dc\u9589\u5fc3\u6254\u7684\u4e16\u754c\u88e1\uff0c\u611f\u89ba\u662f\u6211\u80fd\u505a\u7684\u6700\u597d\u7684\u53cd\u6297\u3002",
    "\u89c0\u770b\u73fe\u5834\u97f3\u6a02\u6642\uff0c\u9664\u4e86\u898b\u8b49\u85dd\u8853\u5bb6\u5728\u81ea\u5df1\u9818\u57df\u4e2d\u7684\u72c0\u614b\uff0c\u6211\u6700\u559c\u6b61\u7684\uff0c\u662f\u89c0\u5bdf\u53f0\u4e0b\u7684\u89c0\u773e\u2014\u2014\u5305\u62ec\u5728\u6211\u81ea\u5df1\u7684\u6f14\u51fa\u4e2d\u3002\u97f3\u6a02\u80fd\u5728\u4e00\u500b\u7a7a\u9593\u88e1\u505a\u5230\u7684\u4e8b\uff0c\u662f\u6211\u5728\u5176\u4ed6\u5730\u65b9\u5f88\u5c11\u898b\u5230\u7684\u3002",
    "\u964d\u751f\u4eba\u5f7c\u6b4c\u5531\uff0c\u66ab\u6642\u5b88\u8b77\u8457\u5c0d\u65b9\uff0c\u5fc3\u6254\u654e\u958b\uff0c\u4ea4\u63db\u4e00\u500b\u9023\u7d50\u7684\u77ac\u9593\u2014\u2014\u90a3\u4e9b\u5728\u8857\u4e0a\u53ef\u80fd\u56e0\u70ba\u5730\u9435\u88e1\u964d\u751f\u4eba\u9760\u5f97\u592a\u8fd1\u800c\u611f\u5230\u714c\u71e5\u7684\u4eba\uff0c\u6b64\u523b\u537b\u6beb\u4e0d\u4ecb\u610f\u80a9\u4e26\u80a9\u7ad9\u8457\uff0c\u56e0\u70ba\u4ed6\u5011\u88ab\u90a3\u500b\u77ac\u9593\u6240\u5275\u9020\u7684\u67d0\u7a2e\u7121\u5f62\u529b\u91cf\u9023\u7d50\u5728\u4e00\u8d77\u3002",
    "\u6211\u611f\u53d7\u904e\u90a3\u7a2e\u529b\u91cf\uff0c\u90a3\u5c31\u662f\u6211\u5728\u6bcf\u9996\u6b4c\u88e1\u4e0d\u65b7\u8ffd\u5bdb\u7684\u6771\u897f\u3002\u9019\u5c31\u662f\u5168\u90e8\u7684\u610f\u7fa9\u6240\u5728\u3002",
    "\u300aAfterglow\u300b\u662f\u4e00\u6b21\u5c0d\u6211\u5167\u5fc3\u4e16\u754c\u7684\u63a2\u7d22\u3002\u800c\u5373\u5c07\u5230\u4f86\u7684\u6b4c\u66f2\uff0c\u662f\u95dc\u65bc\u5982\u4f55\u5728\u6df7\u4e82\u7684\u4e2d\u9593\u5730\u5e36\u524d\u884c\u2014\u2014\u5728\u6211\u5011\u7684\u751f\u6d3b\u4e2d\uff0c\u4e5f\u5728\u6df7\u4e82\u7684\u5916\u90e8\u4e16\u754c\u4e2d\u3002",
    "— j",
  ],
};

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

function NowPlaying({ track, T, isPlaying }) {
  const [shared, setShared] = useState(false);
  async function doShare() {
    const url = "https://ipod.sheisjoya.com";
    const text = `listening to ${track?.label} by JOYA`;
    try {
      if (navigator.share) { await navigator.share({ title: "JOYA · listen", text, url }); }
      else { await navigator.clipboard.writeText(`${text} ${url}`); }
      setShared(true); setTimeout(() => setShared(false), 2000);
    } catch (e) {}
  }
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div style={{ padding: "5px 5px 3px" }}>
        <iframe
          src={`https://open.spotify.com/embed/track/${track.spotifyId}?utm_source=generator&theme=0`}
          width="100%" height="52" frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          style={{ borderRadius: 6, border: "none", display: "block" }}
        />
      </div>
      <div style={{ padding: "0 5px 4px", display: "flex", flexDirection: "column", gap: 3 }}>
        <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 7.5, color: "rgba(255,255,255,0.35)", textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{track.label}</div>
        <a href="https://play.sheisjoya.com/now" target="_blank" rel="noreferrer"
          style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "5px 8px", background: T.screenTint, borderRadius: 5 }}>
          <span style={{ fontSize: 9, color: "#fff", fontFamily: "'DM Mono',monospace", letterSpacing: "0.07em", fontWeight: 600 }}>+ follow joya everywhere</span>
        </a>
        <div style={{ display: "flex", gap: 3 }}>
          <a href={`https://open.spotify.com/track/${track.spotifyId}`} target="_blank" rel="noreferrer"
            style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "4px", background: "rgba(255,255,255,0.05)", borderRadius: 4 }}>
            <span style={{ fontSize: 7.5, color: "rgba(255,255,255,0.4)", fontFamily: "'DM Mono',monospace" }}>open in spotify ↗</span>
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

export default function JoyaIPod() {
  const [themeName, setThemeName] = useState("silver");
  const T = THEMES[themeName];
  const [era03Unlocked] = useState(false);

  const nav = useRef({ view: "main", history: [], idx: 0, visualIdx: 0, albumKey: null });
  const [, rerender] = useState(0);
  const tick = () => rerender(n => n + 1);

  const [track, setTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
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
      { label: "Visuals", to: "visuals" },
      { label: "Follow Joya", to: "follow" },
    ];
    if (view === "music") return MUSIC_MENU.map(m => ({ label: m.label, to: "album", albumKey: m.key }));
    if (view === "album") {
      const album = CATALOGUE[nav.current.albumKey];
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
      { label: "Follow on Apple Music", sub: "music.apple", url: "https://play.sheisjoya.com/now" },
      { label: "Follow on YouTube", sub: "youtube.com", url: "https://youtube.com/@sheisjoya" },
      { label: "Follow on Instagram", sub: "@sheisjoya", url: "https://instagram.com/sheisjoya" },
      { label: "All platforms", sub: "sheisjoya.com", url: "https://play.sheisjoya.com/now" },
    ];
    return [];
  }

  function screenTitle() {
    const { view, albumKey } = nav.current;
    if (view === "album" && albumKey) return (CATALOGUE[albumKey]?.label || "").toUpperCase().slice(0, 18);
    return { main: "JOYA", words: "FROM JOYA", music: "MUSIC", visuals: "VISUALS", follow: "FOLLOW JOYA", nowplaying: "NOW PLAYING" }[view] || "JOYA";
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
    if (v === "visuals") { nav.current.visualIdx = (nav.current.visualIdx + dir + VISUALS.length) % VISUALS.length; tick(); return; }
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
    if (item.url) { selectAudio(themeName); window.open(item.url, "_blank"); return; }
    if (item.track) {
      selectAudio(themeName);
      setTrack(item.trackData);
      setIsPlaying(true);
      pushView("nowplaying");
      return;
    }
    if (item.to === "album") { pushView("album", { albumKey: item.albumKey }); return; }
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
  }, [themeName, shuffled]);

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
    else if (angle >= 45 && angle <= 135) { clickAudio(themeName); setIsPlaying(p => !p); }
    else if (angle > 135 || angle < -135) scroll(-1);
    else scroll(1);
  }

  function onTS(e) { swipeRef.current = { startX: e.touches[0].clientX, startY: e.touches[0].clientY }; }
  function onTE(e) {
    const dx = e.changedTouches[0].clientX - swipeRef.current.startX;
    const dy = Math.abs(e.changedTouches[0].clientY - swipeRef.current.startY);
    if (dx > 50 && dy < 40) goBack();
  }

  const { view, idx, visualIdx } = nav.current;
  const currentMenu = getMenu(view);
  const words = WORDS[lang];

  return (
    <div style={{ background: "#D8D4CE", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, fontFamily: "'DM Sans',sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
      <style>{`
        @keyframes eq{from{height:2px}to{height:10px}}
        @keyframes pulse{0%,100%{opacity:0.35}50%{opacity:1}}
        .eqb{animation:eq .55s ease-in-out infinite alternate;animation-play-state:paused}
        .playing .eqb{animation-play-state:running}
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
              {view === "nowplaying" && track && <NowPlaying track={track} T={T} isPlaying={isPlaying} />}

              {view === "visuals" && (
                <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, padding: 6, position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", inset: 0, background: VISUALS[visualIdx].bg, opacity: 0.25 }} />
                  <div style={{ width: 80, height: 80, borderRadius: 4, background: VISUALS[visualIdx].bg, boxShadow: "0 3px 14px rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", flexShrink: 0 }}>
                    <div style={{ position: "absolute", inset: 0, backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.2'/%3E%3C/svg%3E")`, opacity: 0.7 }} />
                    <span style={{ fontFamily: "'Playfair Display',serif", fontSize: 10, fontWeight: 900, color: "rgba(255,255,255,0.8)", position: "relative", zIndex: 1, textAlign: "center", padding: 4 }}>{VISUALS[visualIdx].text}</span>
                  </div>
                  <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 8, fontStyle: "italic", color: "rgba(255,255,255,0.45)", textAlign: "center", lineHeight: 1.5, position: "relative" }}>{VISUALS[visualIdx].label}</div>
                  <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 7, color: "rgba(255,255,255,0.2)", letterSpacing: "0.1em", position: "relative" }}>{visualIdx + 1} of {VISUALS.length}</div>
                </div>
              )}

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
                    <a href="https://sheisjoya.substack.com" target="_blank" rel="noreferrer"
                      style={{ display: "flex", alignItems: "center", gap: 4, padding: "5px 6px", background: `${T.screenTint}15`, borderRadius: 4, marginTop: 4 }}>
                      <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 7, color: T.screenTint, letterSpacing: "0.05em" }}>read more on substack ↗</span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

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

      <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 20 }}>
        {Object.entries(THEMES).map(([key, theme]) => (
          <button key={key} onClick={() => setThemeName(key)}
            style={{ width: themeName === key ? 30 : 10, height: 10, borderRadius: 5, background: theme.dot, border: themeName === key ? "2px solid rgba(0,0,0,0.2)" : "2px solid transparent", cursor: "pointer", transition: "all 0.25s cubic-bezier(0.34,1.56,0.64,1)", outline: "none", padding: 0, boxShadow: themeName === key ? "2px 2px 5px rgba(0,0,0,0.15)" : "none" }}
            title={theme.name} />
        ))}
      </div>
      <div style={{ marginTop: 7, fontFamily: "'DM Mono',monospace", fontSize: 9, color: "rgba(0,0,0,0.25)", letterSpacing: "0.08em" }}>{THEMES[themeName].name.toLowerCase()}</div>
      <div style={{ marginTop: 10, fontFamily: "'DM Mono',monospace", fontSize: 8, color: "rgba(0,0,0,0.18)", letterSpacing: "0.04em", textAlign: "center", lineHeight: 1.6 }}>
        ↑↓ scroll · enter select · esc back<br />swipe ← back · hold center to shuffle
      </div>
    </div>
  );
}
