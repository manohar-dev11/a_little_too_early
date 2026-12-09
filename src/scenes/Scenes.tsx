import { useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowLeft, ArrowRight, Check, Heart, LockKeyhole, Sparkles, X } from "lucide-react";
import { birthday } from "../config/birthday";
import { useBirthdayCountdown } from "../hooks/useBirthdayCountdown";
import { BunnyCalendar, Cake, CatDelivery, Flowers, GiftBox, PartyBunny, SleepingCat } from "../components/Illustrations";
import { SceneFrame } from "../components/SceneFrame";

type Advance = () => void;
const personalLetter = birthday.personalLetter
  .split("{{name}}").join(birthday.name)
  .split("{{nickname}}").join(birthday.nickname)
  .split("{{sender}}").join(birthday.sender);
const float = (reduced: boolean, delay = 0) => reduced
  ? {}
  : { y: [0, -9, 0], rotate: [0, 2, 0], transition: { duration: 4, repeat: Infinity, ease: "easeInOut" as const, delay } };

export function DeliveryScene({ onContinue }: { onContinue: Advance }) {
  const [opening, setOpening] = useState(false);
  const reduced = useReducedMotion();
  const open = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(onContinue, reduced ? 0 : 680);
  };
  return (
    <SceneFrame className="delivery-scene">
      <div className="scene-kicker"><span className="tiny-heart">♡</span> just for you <span className="tiny-heart">♡</span></div>
      <motion.div className={`delivery-art ${opening ? "is-opening" : ""}`} animate={float(Boolean(reduced))}>
        <CatDelivery className="hero-illustration" />
        <motion.span className="orbit-heart heart-one" animate={reduced ? {} : { y: [0, -12, 0], rotate: [0, 12, 0] }} transition={{ duration: 3, repeat: Infinity }}>♡</motion.span>
        <motion.span className="orbit-heart heart-two" animate={reduced ? {} : { y: [0, 9, 0], rotate: [0, -10, 0] }} transition={{ duration: 3.8, repeat: Infinity }}>♡</motion.span>
        <span className="postmark">SPECIAL<br />DELIVERY</span>
      </motion.div>
      <p className="eyebrow">A tiny note, carried with care</p>
      <h1 className="scene-title">Psst... {birthday.nickname}</h1>
      <p className="scene-copy">{birthday.sceneText.delivery ?? "A little someone has something very important to tell you..."}</p>
      <button className="button button-primary" onClick={open} disabled={opening}>
        {opening ? "Unfolding your surprise…" : "Open your surprise ♡"}
        <ArrowRight size={17} aria-hidden="true" />
      </button>
    </SceneFrame>
  );
}

export function EarlyScene({ onContinue }: { onContinue: Advance }) {
  const reduced = useReducedMotion();
  const lines = birthday.sceneText.earlyLines ?? [
    "Wait a minute...",
    "Is it your birthday today?",
    "Oops! Not yet.",
    "But who made the rule that I have to wait to celebrate you?",
  ];
  return (
    <SceneFrame className="early-scene">
      <div className="art-stage bunny-stage">
        <motion.div animate={float(Boolean(reduced), 0.4)}><BunnyCalendar className="hero-illustration bunny-illustration" /></motion.div>
        <span className="thought-cloud">hmm?</span>
        <span className="calendar-sticker">♡<br /><small>your day</small></span>
      </div>
      <p className="eyebrow">A very important investigation</p>
      <h2 className="scene-title">{birthday.sceneText.earlyTitle ?? "Oops! I'm early"}</h2>
      <div className="revealed-lines">
        {lines.map((line, index) => (
          <motion.p key={index} initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduced ? 0 : 0.25 + index * 0.42, duration: 0.55 }}>
            {line}
          </motion.p>
        ))}
      </div>
      <button className="button button-primary" onClick={onContinue}>Continue <Heart size={16} aria-hidden="true" /></button>
    </SceneFrame>
  );
}

export function MemoriesScene() {
  const [selected, setSelected] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const rotations = [-7, 4, -2];
  return (
    <SceneFrame className="memories-scene">
      <p className="eyebrow">A page from our little scrapbook</p>
      <h2 className="scene-title">{birthday.sceneText.memoriesTitle ?? "Featuring you"}</h2>
      <div className="photo-stack">
        {birthday.photos.map((photo, index) => (
          <motion.button
            type="button"
            className={`polaroid polaroid-${index + 1}`}
            key={`${photo.src}-${index}`}
            initial={reduced ? false : { opacity: 0, y: 35, rotate: rotations[index % rotations.length] + 8 }}
            animate={{ opacity: 1, y: 0, rotate: rotations[index % rotations.length] }}
            transition={{ delay: reduced ? 0 : 0.22 * index, type: "spring", stiffness: 140, damping: 17 }}
            whileHover={reduced ? {} : { y: -12, rotate: 0, scale: 1.06, zIndex: 5 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setSelected(index)}
            aria-label={`Enlarge photo: ${photo.caption}`}
          >
            <img src={photo.src} alt={photo.alt} />
            <span className="photo-caption">{photo.caption}</span>
            <span className="photo-tape" />
          </motion.button>
        ))}
        <span className="scrapbook-flower"><Flowers /></span>
        <span className="scrapbook-note">the best<br />kind of day</span>
        <span className="sparkle-sticker">✳</span>
      </div>
      <p className="scene-copy scrapbook-copy">{birthday.sceneText.memoriesIntro ?? "Some people deserve more than just one day of celebration."}<br /><em>{birthday.sceneText.memoriesEmphasis ?? "And you're definitely one of them."}</em></p>
      <p className="tap-hint"><Sparkles size={14} /> Tap a little memory to take a closer look</p>
      {createPortal(
        <AnimatePresence>
          {selected !== null && (
            <motion.div className="photo-lightbox" role="dialog" aria-modal="true" aria-label="Photo memory" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}>
              <button type="button" className="icon-button lightbox-close" aria-label="Close photo" onClick={() => setSelected(null)}><X size={20} /></button>
              <motion.figure className="polaroid enlarged-polaroid" initial={{ scale: 0.8, rotate: -5 }} animate={{ scale: 1, rotate: 0 }} onClick={(event) => event.stopPropagation()}>
                <img src={birthday.photos[selected].src} alt={birthday.photos[selected].alt} />
                <figcaption className="photo-caption">{birthday.photos[selected].caption}</figcaption>
              </motion.figure>
              <button type="button" className="lightbox-nav lightbox-prev" aria-label="Previous photo" onClick={(event) => { event.stopPropagation(); setSelected((selected + birthday.photos.length - 1) % birthday.photos.length); }}><ArrowLeft /></button>
              <button type="button" className="lightbox-nav lightbox-next" aria-label="Next photo" onClick={(event) => { event.stopPropagation(); setSelected((selected + 1) % birthday.photos.length); }}><ArrowRight /></button>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </SceneFrame>
  );
}

export function GiftScene({ onContinue }: { onContinue: Advance }) {
  const [opened, setOpened] = useState(false);
  const reduced = useReducedMotion();
  return (
    <SceneFrame className="gift-scene">
      <p className="eyebrow">A little something, just because</p>
      <h2 className="scene-title">A little gift</h2>
      <button type="button" className={`gift-button ${opened ? "gift-open" : ""}`} onClick={() => setOpened(true)} aria-label={opened ? "Gift opened" : "Tap to open your gift"}>
        <motion.div animate={opened || reduced ? {} : float(false)}><GiftBox className="hero-illustration gift-illustration" /></motion.div>
        {!opened && <span className="gift-tap-hint"><span className="tap-ripple" /> tap to open</span>}
        <AnimatePresence>
          {opened && (
            <>
              <motion.span className="gift-pop-flower gift-pop-left" aria-hidden="true" initial={{ opacity: 0, scale: 0.3, y: 25, rotate: -35 }} animate={{ opacity: 1, scale: 1, y: -8, rotate: -15 }}><Flowers /></motion.span>
              <motion.span className="gift-pop-flower gift-pop-right" aria-hidden="true" initial={{ opacity: 0, scale: 0.3, y: 25, rotate: 35 }} animate={{ opacity: 1, scale: 1, y: -14, rotate: 18 }}><Flowers /></motion.span>
            </>
          )}
        </AnimatePresence>
      </button>
      <div className="gift-reveal" aria-live="polite">
        <AnimatePresence>
          {opened && (
            <motion.div className="gift-letter" initial={{ opacity: 0, y: 22, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: reduced ? 0 : 0.6 }}>
              <span className="gift-confetti">✦　♡　✿</span>
              <span className="eyebrow">a wish from me to you</span>
              <div className="gift-wish-row">
                <PartyBunny className="gift-character" aria-label="A bunny bringing your birthday note" />
                <div>
                  <p>For my {birthday.nickname}, a little reminder: {birthday.sceneText.giftWish ?? "you make ordinary days feel like something worth remembering."}</p>
                  <span className="gift-sender">with love, {birthday.sender}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {opened && <button className="button button-primary" onClick={onContinue}>There's more <ArrowRight size={17} /></button>}
    </SceneFrame>
  );
}

export function BirthdayScene({ onContinue }: { onContinue: Advance }) {
  const [candlesLit, setCandlesLit] = useState(true);
  const [celebrate, setCelebrate] = useState(false);
  const reduced = useReducedMotion();
  return (
    <SceneFrame className={`birthday-scene ${celebrate ? "is-celebrating" : ""}`}>
      <div className="confetti-field" aria-hidden="true">
        {Array.from({ length: 22 }, (_, index) => <i key={index} style={{ "--i": index } as React.CSSProperties} />)}
      </div>
      <p className="eyebrow">A little early, a whole lot of love</p>
      <h2 className="birthday-heading">Advance Happy<br /><em>Birthday, {birthday.name}!</em></h2>
      <motion.div className="cake-stage" animate={float(Boolean(reduced), 0.2)}>
        <Cake className="cake-illustration" candlesLit={candlesLit} />
        <PartyBunny className="celebrating-character party-left" aria-label="A bunny cheering for your birthday" />
        <PartyBunny className="celebrating-character party-right" aria-label="A bunny celebrating with a party hat" />
        {candlesLit && <button className="candle-hotspot" aria-label="Blow out the candles" onClick={() => { setCandlesLit(false); setCelebrate(true); }} />}
        {!candlesLit && <span className="wish-made"><Check size={14} /> wish made</span>}
        <span className="flower-orbit flower-orbit-left"><Flowers /></span>
        <span className="flower-orbit flower-orbit-right"><Flowers /></span>
      </motion.div>
      <p className="birthday-copy">{birthday.sceneText.birthdayIntro ?? "I know it's a little early, but some people are worth celebrating before their special day even begins."}</p>
      <p className="birthday-copy">{birthday.wish}</p>
      <p className="signature-line">Stay happy. Stay silly. Stay you.</p>
      <button className="button button-secondary" onClick={onContinue}>A little letter <ArrowRight size={17} /></button>
      {candlesLit && <p className="tap-hint candle-hint"><Sparkles size={14} /> Tap the candles and make a wish</p>}
    </SceneFrame>
  );
}

export function LetterScene() {
  const [opened, setOpened] = useState(false);
  const reduced = useReducedMotion();
  return (
    <SceneFrame className="letter-scene">
      <p className="eyebrow">A note, in my own words</p>
      <h2 className="scene-title">{birthday.sceneText.letterTitle ?? "A little letter"}</h2>
      <button type="button" className={`envelope-button ${opened ? "envelope-open" : ""}`} onClick={() => setOpened(true)} aria-label={opened ? "Letter opened" : "Open your letter"}>
        <span className="envelope-paper"><span>For {birthday.name}, with love</span></span>
        <span className="envelope-body" />
        <span className="envelope-flap" />
        {!opened && <span className="wax-seal">♡</span>}
        {!opened && <span className="letter-tap">open me</span>}
      </button>
      <AnimatePresence>
        {opened && (
          <motion.article className="handwritten-letter" initial={{ opacity: 0, y: 34, rotate: 1 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: reduced ? 0 : 0.65 }}>
            <span className="letter-corner flower-corner"><Flowers /></span>
            <p className="letter-greeting">My dearest {birthday.nickname},</p>
            <p className="letter-message">{personalLetter}</p>
            <span className="letter-corner letter-heart">♡</span>
          </motion.article>
        )}
      </AnimatePresence>
      {!opened && <p className="scene-copy">{birthday.sceneText.letterIntro ?? "There's something I wanted to say properly."}</p>}
    </SceneFrame>
  );
}

export function NightScene({ onReplay }: { onReplay: () => void }) {
  const countdown = useBirthdayCountdown(birthday.birthday, birthday.timezone);
  const [unlocked, setUnlocked] = useState(false);
  return (
    <SceneFrame className={`night-scene ${countdown.complete ? "birthday-arrived" : ""}`}>
      <div className="night-sky" aria-hidden="true">
        {Array.from({ length: 24 }, (_, index) => (
          <i
            key={index}
            className={`night-star night-star-${index % 5}`}
            style={{ "--star": index, "--twinkle-step": index % 4 } as React.CSSProperties}
          />
        ))}
        <span className="shooting-star" />
        <span className="night-moon" />
        <span className="cloud cloud-one" /><span className="cloud cloud-two" />
      </div>
      <div className="night-content">
        <p className="eyebrow">until the real day arrives</p>
        <h2 className="scene-title night-title">{countdown.complete ? `Happy Birthday, ${birthday.name}!` : "The real surprise awaits"}</h2>
        {!countdown.complete ? (
          <>
            <div className="countdown" aria-label={`${countdown.days} days, ${countdown.hours} hours, ${countdown.minutes} minutes and ${countdown.seconds} seconds until the birthday`}>
              {([["days", countdown.days], ["hours", countdown.hours], ["minutes", countdown.minutes], ["seconds", countdown.seconds]] as const).map(([label, value]) => (
                <div className="countdown-unit" key={label}><strong>{String(value).padStart(2, "0")}</strong><span>{label}</span></div>
              ))}
            </div>
            <p className="night-copy">{birthday.sceneText.nightTrailer ?? "This was just a little trailer."}<br />{birthday.sceneText.nightWaiting ?? "The real celebration is still waiting for you."}<br /><em>{birthday.sceneText.nightSeeYou ?? "See you on your birthday. ♡"}</em></p>
            <button type="button" className={`locked-envelope ${unlocked ? "locked-open" : ""}`} onClick={() => setUnlocked(true)} aria-label={unlocked ? "Birthday surprise unlocked" : "A little surprise, locked until your birthday"} disabled={!countdown.complete}>
              <span className="lock-symbol"><LockKeyhole size={21} /></span><span className="locked-label">{unlocked ? "A little surprise" : "For your birthday"}</span>
            </button>
            {unlocked && <motion.p className="unlock-message" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{birthday.unlockMessage}</motion.p>}
          </>
        ) : (
          <>
            <p className="birthday-unlock">{birthday.unlockMessage}</p>
            <button type="button" className="locked-envelope locked-open" onClick={() => setUnlocked(!unlocked)} aria-label={unlocked ? "Close birthday message" : "Open birthday message"}>
              <span className="lock-symbol"><Heart size={21} /></span><span className="locked-label">{unlocked ? "A big birthday hug" : "Open your birthday note"}</span>
            </button>
            {unlocked && <motion.p className="unlock-message" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{personalLetter}</motion.p>}
          </>
        )}
        <div className="sleepy-cat"><SleepingCat /></div>
        <button type="button" className="button button-night" onClick={onReplay}><ArrowDown size={16} className="replay-icon" /> Read it all again</button>
      </div>
    </SceneFrame>
  );
}
