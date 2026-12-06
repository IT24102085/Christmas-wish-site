"use client";
import { useState } from "react";
import Snow from "./Snow";
import Santa from "./Santa";
import useMusic from "./useMusic";
import { RoseBouquet, ChocolateBox } from "./GiftArt";

export default function WishExperience({ id, toName, fromName, message }) {
  // stage: "closed" -> "card" -> "gift"
  const [stage, setStage] = useState("closed");
  const music = useMusic();

  const ping = (action) =>
    fetch(`/api/wishes/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action }),
    }).catch(() => {});

  const openCard = () => {
    music.start(); // button click ekak nisa browser eka audio allow karanawa
    setStage("card");
    ping("open");
  };

  const openGift = () => {
    setStage("gift");
    ping("gift");
  };

  return (
    <main className="stage">
      <Snow />

      {stage !== "closed" && (
        <button className="music-btn" onClick={music.toggle} aria-label="Toggle music">
          {music.playing ? "🔊" : "🔇"}
        </button>
      )}

      {stage === "closed" && (
        <section className="center fade-in">
          <div className="santa-wrap"><Santa /></div>
          <h1 className="title">Hey {toName}!</h1>
          <p className="sub">Somebody has a special Christmas surprise for you…</p>
          <p className="trees">🎄 ❄️ 🎄</p>
          <button className="btn pulse" onClick={openCard}>
            ✉️ Open
          </button>
        </section>
      )}

      {stage === "card" && (
        <section className="center fade-in">
          <article className="card">
            <div className="card-top">
              <span>🎅</span>
              <h2>Merry Christmas!</h2>
              <span>🎁</span>
            </div>
            <p className="card-to">Dear {toName},</p>
            <p className="card-msg">{message}</p>
            {fromName && <p className="card-from">With love,<br />{fromName} ❤️</p>}
          </article>
          <button className="btn gold" onClick={openGift}>
            🎁 Your Gift
          </button>
        </section>
      )}

      {stage === "gift" && (
        <section className="center fade-in">
          <h2 className="title small">A little something for you 💝</h2>
          <div className="gifts">
            <figure className="gift-item pop" style={{ animationDelay: "0.1s" }}>
              <RoseBouquet />
              <figcaption>A bouquet of roses</figcaption>
            </figure>
            <figure className="gift-item pop" style={{ animationDelay: "0.6s" }}>
              <ChocolateBox />
              <figcaption>A box of chocolates</figcaption>
            </figure>
          </div>
          <p className="sub">Merry Christmas & Happy New Year! 🎉</p>
          <button className="btn ghost" onClick={() => setStage("card")}>
            ← Back to card
          </button>
        </section>
      )}
    </main>
  );
}
