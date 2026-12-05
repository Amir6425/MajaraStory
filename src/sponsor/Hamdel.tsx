import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_NUM, FONT_TEXT } from "../fonts";

// Sponsor outro: HamdelGap anonymous-chat bot. 1080x1920, ~6.6 s. Cream→yellow theme, soft shapes,
// a phone in the middle: search "همدل گپ" → open the bot → tap Start.
export const HAMDEL_FRAMES = 200;

const PURPLE = "#8b3dff";
const PINK = "#ff5c8a";
const BLUE = "#3a86ff";
const ease = Easing.bezier(0.33, 0, 0.2, 1);
const lerp = (t: number, a: number, b: number, v0: number, v1: number) =>
  interpolate(t, [a, b], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });

const QUERY = "همدل گپ";

const Logo: React.FC<{ size: number; ring?: boolean }> = ({ size, ring }) => (
  <div style={{ width: size, height: size, borderRadius: "50%", overflow: "hidden", flexShrink: 0,
    boxShadow: ring ? `0 0 0 ${size * 0.04}px #fff, 0 ${size * 0.08}px ${size * 0.25}px rgba(139,61,255,0.35)` : "none" }}>
    <Img src={staticFile("sponsor/hamdel-logo.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.06)" }} />
  </div>
);

// soft floating shapes in the background
const Blobs: React.FC<{ t: number }> = ({ t }) => {
  const items = [
    { x: 120, y: 260, r: 170, c: "#ffe08a", s: 0.7 }, { x: 960, y: 420, r: 210, c: "#ffd1dc", s: 0.5 },
    { x: 80, y: 1300, r: 230, c: "#e9dcff", s: 0.6 }, { x: 1000, y: 1550, r: 190, c: "#ffe08a", s: 0.8 },
    { x: 540, y: 1880, r: 260, c: "#fff0c2", s: 0.4 }, { x: 900, y: 980, r: 120, c: "#ffd1dc", s: 0.9 },
  ];
  return (
    <>
      {items.map((b, i) => (
        <div key={i} style={{ position: "absolute", left: b.x - b.r + Math.sin(t * b.s + i) * 30, top: b.y - b.r + Math.cos(t * b.s * 0.8 + i) * 26,
          width: b.r * 2, height: b.r * 2, borderRadius: "46% 54% 58% 42% / 48% 42% 58% 52%", background: b.c, opacity: 0.75, filter: "blur(2px)",
          transform: `rotate(${t * 12 * b.s + i * 40}deg)` }} />
      ))}
      {/* little hearts and sparkles */}
      {[[200, 640, PINK], [880, 700, PURPLE], [150, 1700, PURPLE], [930, 1250, PINK], [520, 120, PINK]].map(([x, y, c], i) => (
        <div key={`h${i}`} style={{ position: "absolute", left: (x as number) + Math.sin(t * 1.3 + i) * 12, top: (y as number) - ((t * 40 + i * 30) % 60),
          fontSize: 44, color: c as string, opacity: 0.55, transform: `rotate(${Math.sin(t + i) * 15}deg)` }}>♥</div>
      ))}
    </>
  );
};

const SearchIcon: React.FC<{ c?: string }> = ({ c = "#8a94a6" }) => (
  <svg width={30} height={30} viewBox="0 0 24 24"><circle cx={10.5} cy={10.5} r={6.5} stroke={c} strokeWidth={2.4} fill="none" /><path d="M 15.5 15.5 L 21 21" stroke={c} strokeWidth={2.4} strokeLinecap="round" /></svg>
);

const ChatRow: React.FC<{ name: string; msg: string; color: string; letter: string }> = ({ name, msg, color, letter }) => (
  <div style={{ display: "flex", flexDirection: "row-reverse", alignItems: "center", gap: 18, padding: "18px 24px", borderBottom: "1px solid #eef0f4" }}>
    <div style={{ width: 76, height: 76, borderRadius: "50%", background: color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_NUM, fontSize: 34 }}>{letter}</div>
    <div style={{ flex: 1, direction: "rtl" }}>
      <div style={{ fontFamily: FONT_NUM, fontSize: 28, color: "#1d2433" }}>{name}</div>
      <div style={{ fontFamily: FONT_TEXT, fontSize: 24, color: "#8a94a6", marginTop: 4 }}>{msg}</div>
    </div>
  </div>
);

// the phone screen, driven by time t (seconds)
const Screen: React.FC<{ t: number }> = ({ t }) => {
  const typed = Math.floor(lerp(t, 1.35, 2.55, 0, QUERY.length + 0.99));
  const searching = t > 1.15;
  const showResult = t > 2.6;
  const resultIn = lerp(t, 2.6, 2.95, 0, 1);
  const open = lerp(t, 3.45, 3.85, 0, 1); // slide the bot chat in
  const pressed = t > 5.05 && t < 5.3;
  const sent = lerp(t, 5.3, 5.6, 0, 1);
  const tapRow = t > 3.2 && t < 3.55;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", overflow: "hidden" }}>
      {/* chat list + search */}
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${-open * 30}%)` }}>
        <div style={{ height: 70 }} />
        <div style={{ padding: "6px 22px 14px", direction: "rtl" }}>
          <div style={{ fontFamily: FONT_NUM, fontSize: 40, color: "#1d2433", marginBottom: 14, opacity: searching ? 0 : 1, height: searching ? 0 : 52, transition: "none" }}>چت‌ها</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, background: "#f1f3f7", borderRadius: 22, padding: "16px 20px",
            boxShadow: searching ? `0 0 0 3px ${BLUE}55` : "none" }}>
            <SearchIcon c={searching ? BLUE : "#8a94a6"} />
            <div style={{ fontFamily: FONT_TEXT, fontSize: 30, color: typed ? "#1d2433" : "#a3abba" }}>
              {typed ? QUERY.slice(0, typed) : "جست‌وجو"}
              {searching && !showResult && <span style={{ color: BLUE, opacity: Math.floor(t * 4) % 2 ? 1 : 0 }}>|</span>}
            </div>
          </div>
        </div>
        {!showResult ? (
          <div style={{ opacity: searching ? 0.25 : 1 }}>
            <ChatRow name="خانواده" msg="شام چی داریم؟" color="#ffb703" letter="خ" />
            <ChatRow name="دوستان دانشگاه" msg="فردا ساعت ۱۰" color="#06d6a0" letter="د" />
            <ChatRow name="سارا" msg="عکسا رو فرستادم" color="#ef476f" letter="س" />
            <ChatRow name="کانال کتاب" msg="معرفی کتاب هفته" color="#118ab2" letter="ک" />
            <ChatRow name="محمد" msg="باشه، می‌بینمت" color="#8338ec" letter="م" />
          </div>
        ) : (
          <div style={{ padding: "8px 0", opacity: resultIn, transform: `translateY(${(1 - resultIn) * 30}px)` }}>
            <div style={{ fontFamily: FONT_TEXT, fontSize: 22, color: "#8a94a6", padding: "8px 26px", direction: "rtl" }}>نتایج جست‌وجو</div>
            <div style={{ display: "flex", flexDirection: "row-reverse", alignItems: "center", gap: 18, padding: "18px 24px", background: tapRow ? "#e8f0ff" : "transparent" }}>
              <Logo size={86} />
              <div style={{ flex: 1, direction: "rtl" }}>
                <div style={{ fontFamily: FONT_NUM, fontSize: 28, color: "#1d2433" }}>همدل‌گپ | چت ناشناس</div>
                <div style={{ fontFamily: FONT_TEXT, fontSize: 24, color: BLUE, marginTop: 4, direction: "ltr", textAlign: "right" }}>@HamdelGapBot · ربات</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* bot chat */}
      {open > 0 && (
        <div style={{ position: "absolute", inset: 0, transform: `translateX(${(1 - open) * 100}%)`, background: "linear-gradient(180deg,#f3ecff,#fff3d6)", boxShadow: "-20px 0 40px rgba(0,0,0,0.08)" }}>
          <div style={{ height: 70, background: "#fff" }} />
          <div style={{ display: "flex", flexDirection: "row-reverse", alignItems: "center", gap: 16, padding: "10px 22px 18px", background: "#fff", borderBottom: "1px solid #eef0f4" }}>
            <Logo size={74} />
            <div style={{ flex: 1, direction: "rtl" }}>
              <div style={{ fontFamily: FONT_NUM, fontSize: 28, color: "#1d2433" }}>همدل‌گپ | چت ناشناس</div>
              <div style={{ fontFamily: FONT_TEXT, fontSize: 22, color: "#8a94a6" }}>ربات</div>
            </div>
          </div>
          {/* bot intro card */}
          <div style={{ margin: "60px 40px 0", background: "#fff", borderRadius: 30, padding: "30px 30px 34px", textAlign: "center", boxShadow: "0 10px 30px rgba(139,61,255,0.12)",
            opacity: lerp(t, 3.8, 4.1, 0, 1), transform: `scale(${lerp(t, 3.8, 4.1, 0.92, 1)})` }}>
            <div style={{ display: "flex", justifyContent: "center" }}><Logo size={170} ring /></div>
            <div style={{ fontFamily: FONT_NUM, fontSize: 34, color: "#1d2433", marginTop: 22, direction: "rtl" }}>همدل‌گپ</div>
            <div style={{ fontFamily: FONT_TEXT, fontSize: 25, color: "#5b6476", marginTop: 12, lineHeight: 1.6, direction: "rtl" }}>
              جایی برای آشنایی و گپ ناشناس، پیدا کردن هم‌صحبت و دریافت پیام‌های ناشناس.
            </div>
          </div>
          {/* sent /start bubble */}
          {sent > 0 && (
            <div style={{ position: "absolute", right: 28, bottom: 190, background: `linear-gradient(135deg, ${PURPLE}, ${PINK})`, color: "#fff", borderRadius: "28px 28px 8px 28px",
              padding: "14px 28px", fontFamily: FONT_TEXT, fontSize: 30, opacity: sent, transform: `translateY(${(1 - sent) * 30}px) scale(${0.9 + sent * 0.1})` }}>/start</div>
          )}
          {/* Start button */}
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "22px 26px 44px", background: "#fff", borderTop: "1px solid #eef0f4" }}>
            <div style={{ background: sent > 0.5 ? "#c9b6ff" : `linear-gradient(90deg, ${PURPLE}, ${PINK})`, borderRadius: 22, padding: "22px 0", textAlign: "center",
              fontFamily: FONT_NUM, fontSize: 34, color: "#fff", transform: `scale(${pressed ? 0.95 : 1})`,
              boxShadow: pressed ? "none" : "0 10px 24px rgba(139,61,255,0.35)" }}>شروع</div>
          </div>
        </div>
      )}

      {/* touch indicator */}
      {[[3.2, 3.55, 300, 380], [5.0, 5.35, 280, 1030]].map(([a, b, x, y], i) => {
        const p = lerp(t, a, b, 0, 1);
        return p > 0 && p < 1 ? (
          <div key={i} style={{ position: "absolute", left: x - 45, top: y - 45, width: 90, height: 90, borderRadius: "50%", background: "rgba(139,61,255,0.25)",
            border: "4px solid rgba(139,61,255,0.6)", transform: `scale(${0.6 + p * 0.8})`, opacity: 1 - p * 0.7 }} />
        ) : null;
      })}

      {/* status bar */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 60, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 40px",
        fontFamily: FONT_NUM, fontSize: 24, color: "#1d2433" }}>
        <span>۹:۴۱</span><span style={{ letterSpacing: 4 }}>▮▮▮</span>
      </div>
    </div>
  );
};

export const HamdelSponsor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const head = spring({ frame, fps, config: { damping: 14 } });
  const head2 = spring({ frame: frame - 6, fps, config: { damping: 14 } });
  const phone = spring({ frame: frame - 8, fps, config: { damping: 15, mass: 0.9 } });
  const wink = 1 + Math.sin(Math.max(0, t - 0.5) * 6) * 0.08 * (t < 1.6 ? 1 : 0);
  const outro = lerp(t, 6.25, 6.6, 1, 0);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(170deg, #fff8e6 0%, #ffefc2 45%, #ffd96b 100%)", overflow: "hidden" }}>
      <Blobs t={t} />
      <AbsoluteFill style={{ opacity: outro }}>
        {/* heading */}
        <div style={{ position: "absolute", top: 130, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center",
          transform: `translateY(${(1 - head) * -60}px)`, opacity: head }}>
          <div style={{ display: "flex", flexDirection: "row-reverse", alignItems: "center", gap: 26 }}>
            <Logo size={150} ring />
            <div style={{ direction: "rtl" }}>
              <div style={{ fontFamily: FONT_NUM, fontSize: 76, color: "#2a1b4d", lineHeight: 1.15 }}>
                ناشناس چت کن <span style={{ display: "inline-block", transform: `scale(${wink})` }}>😉</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 6, opacity: head2, transform: `translateX(${(1 - head2) * 40}px)` }}>
                <span style={{ fontFamily: FONT_NUM, fontSize: 52, background: `linear-gradient(90deg, ${PURPLE}, ${PINK})`, WebkitBackgroundClip: "text", color: "transparent" }}>همدل گپ</span>
                <span style={{ fontFamily: FONT_TEXT, fontSize: 32, color: "#fff", background: PURPLE, borderRadius: 40, padding: "6px 22px", direction: "ltr" }}>@HamdelGapBot</span>
              </div>
            </div>
          </div>
        </div>

        {/* phone */}
        <div style={{ position: "absolute", left: 540 - 300, top: 560, width: 600, height: 1220, transform: `translateY(${(1 - phone) * 900}px) rotate(${(1 - phone) * 8}deg)` }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: 86, background: "#1b1530", boxShadow: "0 40px 80px rgba(80,40,10,0.28), inset 0 0 0 4px #3a3157" }} />
          <div style={{ position: "absolute", inset: 18, borderRadius: 70, overflow: "hidden" }}>
            <Screen t={t} />
          </div>
          <div style={{ position: "absolute", top: 34, left: 300 - 70, width: 140, height: 36, borderRadius: 20, background: "#1b1530" }} />
        </div>
      </AbsoluteFill>
      <Audio src={staticFile("sponsor/vo-fast.mp3")} />
    </AbsoluteFill>
  );
};
