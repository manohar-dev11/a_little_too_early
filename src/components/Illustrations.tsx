import type { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement>;

export function CatDelivery(props: Props) {
  return (
    <svg viewBox="0 0 320 280" role="img" aria-label="A little cat bringing a pink letter" {...props}>
      <ellipse cx="166" cy="247" rx="96" ry="13" fill="#eadbd5" opacity=".7" />
      <path d="M92 186c-17-5-27-23-18-39 6-10 18-14 28-8" fill="none" stroke="#8a6964" strokeWidth="9" strokeLinecap="round" />
      <ellipse cx="157" cy="183" rx="69" ry="59" fill="#fffdfb" stroke="#98766f" strokeWidth="4" />
      <path d="m105 143-4-48 38 26m42 0 38-27-4 49" fill="#fffdfb" stroke="#98766f" strokeWidth="4" strokeLinejoin="round" />
      <path d="m110 129-2-22 20 15m74 0 20-16-2 23" fill="#edc1c6" />
      <circle cx="138" cy="171" r="4" fill="#513f3b" /><circle cx="181" cy="171" r="4" fill="#513f3b" />
      <path d="M153 181q6 6 12 0m-6 0v5m0 0q-8 9-15 1m15-1q8 9 15 1" fill="none" stroke="#9e716f" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="124" cy="183" r="7" fill="#efb6bc" opacity=".7" /><circle cx="196" cy="183" r="7" fill="#efb6bc" opacity=".7" />
      <path d="M118 223q38 15 78 0" fill="#f3dfe0" stroke="#98766f" strokeWidth="3" />
      <rect x="193" y="146" width="72" height="58" rx="5" fill="#edb8c2" stroke="#a97880" strokeWidth="3" transform="rotate(8 193 146)" />
      <path d="m201 153 29 24 31-16" fill="none" stroke="#fff7f3" strokeWidth="3" />
      <path d="M233 128c-6-10 9-18 15-7 7-11 21-1 14 9l-15 15z" fill="#dd8e9d" />
      <path d="M72 106l4 10 11 2-9 6-1 11-7-8-10 3 5-10-6-8 11 2zM268 81l3 7 8 2-7 4-1 8-5-6-8 2 4-7-4-6 8 1z" fill="#e5b970" />
      <path d="M82 220q8 3 15-1m122 12q9-4 16 1" stroke="#98766f" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function BunnyCalendar(props: Props) {
  return (
    <svg viewBox="0 0 320 300" role="img" aria-label="A puzzled bunny checking a calendar" {...props}>
      <ellipse cx="159" cy="267" rx="98" ry="12" fill="#eadbd5" />
      <path d="M112 125c-14-51-11-97 5-99 18-2 25 43 23 84m26 13c4-56 22-97 39-89 16 8-1 56-23 95" fill="#fffdfb" stroke="#94726e" strokeWidth="4" />
      <path d="M118 92q-4-45 0-51 9 10 10 50m53 7q13-43 21-47 4 17-11 53" fill="#efc4c7" />
      <ellipse cx="157" cy="184" rx="65" ry="72" fill="#fffdfb" stroke="#94726e" strokeWidth="4" />
      <circle cx="136" cy="175" r="4" fill="#4a3c39" /><circle cx="178" cy="175" r="4" fill="#4a3c39" />
      <path d="m151 186 7 5 7-5-7-5z" fill="#d78c9a" /><path d="M158 191q-8 10-16 2m16-2q8 10 16 2" fill="none" stroke="#94726e" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M128 209q30 8 60 0" stroke="#ecc2c7" strokeWidth="4" strokeLinecap="round" />
      <rect x="194" y="145" width="79" height="86" rx="6" fill="#fff9ee" stroke="#aa8a72" strokeWidth="3" transform="rotate(7 194 145)" />
      <path d="m204 163 66 8m-63 9 49 6m-50 9 52 6" stroke="#dfc9b9" strokeWidth="2" />
      <path d="M229 180v30m-15-15h30" stroke="#d88f9d" strokeWidth="3" />
      <path d="M118 238q39 17 79 0" fill="#f3dfe0" stroke="#94726e" strokeWidth="3" />
      <path d="M78 120q12-16 22 0m145-32 3-9 9 3-3 9z" fill="#e7bd72" />
    </svg>
  );
}

export function GiftBox(props: Props) {
  return (
    <svg viewBox="0 0 320 280" role="img" aria-label="A blush pink gift wrapped with a bow" {...props}>
      <ellipse cx="161" cy="247" rx="91" ry="13" fill="#eadbd5" />
      <g className="gift-body">
        <path d="M91 141h139v100H91z" fill="#edb9c3" stroke="#a9767e" strokeWidth="4" />
        <path d="M146 141h30v100h-30z" fill="#f8e4d6" />
      </g>
      <g className="gift-lid">
        <path d="M81 119h160v31H81z" fill="#f4cbd0" stroke="#a9767e" strokeWidth="4" />
        <path d="M146 119h30v31h-30z" fill="#fff0df" />
      </g>
      <g className="gift-bow">
        <path d="M160 118c-46-5-47-43-22-44 17-1 22 18 22 44zm2 0c45-5 46-43 22-44-17-1-22 18-22 44z" fill="#d995a2" stroke="#a9767e" strokeWidth="3" />
        <circle cx="161" cy="119" r="9" fill="#c47d89" />
      </g>
      <path d="m105 169 10 8-7 10 11 7m86-26-10 8 7 10-11 7" fill="none" stroke="#fff2ed" strokeWidth="3" strokeLinecap="round" />
      <path d="M72 88l4 9 10 2-8 5-1 10-7-8-9 2 4-9-5-8 10 2zm184 32 3 7 8 2-7 4-1 8-5-6-7 2 4-7-4-6 7 1z" fill="#e3b764" />
    </svg>
  );
}

export function Cake({ candlesLit, ...props }: Props & { candlesLit: boolean }) {
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label="A strawberry birthday cake with candles" {...props}>
      <ellipse cx="180" cy="268" rx="122" ry="14" fill="#eadbd5" />
      <ellipse cx="180" cy="251" rx="116" ry="21" fill="#f2d7d2" stroke="#9d7773" strokeWidth="3" />
      <path d="M91 179q0-24 22-24h134q22 0 22 24v68H91z" fill="#fff4e9" stroke="#9d7773" strokeWidth="4" />
      <path d="M91 189q18-17 36 0t36 0 36 0 36 0 36 0v27q-18 17-36 0t-36 0-36 0-36 0-36 0z" fill="#e9aeb6" />
      <path d="M121 155v-50m39 50v-62m40 62v-52m39 52v-62" stroke="#b48b6a" strokeWidth="5" strokeLinecap="round" />
      {candlesLit && <path d="M121 98q-12-17 0-29 12 12 0 29m39-17q-12-17 0-29 12 12 0 29m40 7q-12-17 0-29 12 12 0 29m39-17q-12-17 0-29 12 12 0 29" fill="#eeb760" />}
      <path d="M143 228q13 18 26 0m23 0q13 18 26 0" fill="none" stroke="#dca0a8" strokeWidth="4" strokeLinecap="round" />
      <path d="M180 144c-10-12 8-20 14-8 7-11 20-2 13 9l-13 13z" fill="#d98591" />
      <circle cx="81" cy="127" r="4" fill="#e3b764" /><path d="M279 111q12-8 20 1-9 9-20-1z" fill="#a9bda8" />
    </svg>
  );
}

export function PartyBunny(props: Props) {
  return (
    <svg viewBox="0 0 180 200" role="img" aria-label="A bunny celebrating in a little party hat" {...props}>
      <ellipse cx="92" cy="183" rx="56" ry="8" fill="#eadbd5" opacity=".8" />
      <path d="M66 74c-9-33-8-62 4-64 14-2 19 29 18 59m16 6c3-35 14-62 27-57 12 5 0 37-15 63" fill="#fffdfb" stroke="#94726e" strokeWidth="3.5" />
      <path d="m71 40-1-18q8 6 10 18m35 19q9-22 16-26 2 11-7 29" fill="#efc1c6" />
      <ellipse cx="93" cy="115" rx="49" ry="54" fill="#fffdfb" stroke="#94726e" strokeWidth="3.5" />
      <circle cx="77" cy="111" r="3.5" fill="#4a3c39" /><circle cx="109" cy="111" r="3.5" fill="#4a3c39" />
      <path d="m87 121 6 4 6-4-6-4z" fill="#d78c9a" />
      <path d="M93 125q-7 9-14 2m14-2q7 9 14 2" fill="none" stroke="#94726e" strokeWidth="2" strokeLinecap="round" />
      <circle cx="66" cy="124" r="6" fill="#efb6bc" opacity=".72" /><circle cx="120" cy="124" r="6" fill="#efb6bc" opacity=".72" />
      <path d="M54 76 77 19l42 48q-32-14-65 9z" fill="#e9aeb9" stroke="#a97880" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="82" cy="30" r="6" fill="#f3d293" /><path d="m111 57 9 2-4 9" fill="none" stroke="#fff4e8" strokeWidth="3" strokeLinecap="round" />
      <path d="M57 155q-17-1-15-16m96 12q14-5 10-18" fill="none" stroke="#94726e" strokeWidth="5" strokeLinecap="round" />
      <path d="M69 163q23 10 48-1" fill="#f1d8d5" stroke="#94726e" strokeWidth="2.5" />
      <path d="m28 73 4 9 10 1-8 6 2 10-8-6-9 5 3-9-7-7 10 1zm117 18 3 6 7 1-6 4 1 7-6-4-6 4 2-7-6-4 7-1z" fill="#e4ba70" />
      <path d="m35 128 3 6 7 1-6 4 1 7-6-4-6 4 2-7-6-4 7-1z" fill="#adc0aa" />
    </svg>
  );
}

export function SleepingCat(props: Props) {
  return (
    <svg viewBox="0 0 320 220" role="img" aria-label="A sleepy cat curled up beneath the moon" {...props}>
      <path d="M66 158c-4-32 15-66 59-73 38-6 81 13 88 47 7 31-20 62-69 65-42 2-72-13-78-39z" fill="#fffdfb" stroke="#94726e" strokeWidth="4" />
      <path d="m108 91-4-38 34 22m39 0 32-27-1 42" fill="#fffdfb" stroke="#94726e" strokeWidth="4" strokeLinejoin="round" />
      <path d="m111 76-1-13 16 11m53 2 14-12 1 17" fill="#edc1c6" />
      <path d="M125 131q8 8 16 0m28 0q8 8 16 0m-30 15q8 7 16 0" fill="none" stroke="#8b6a65" strokeWidth="3" strokeLinecap="round" />
      <path d="M88 166q-28 17-30-8-2-14 13-16" fill="none" stroke="#94726e" strokeWidth="8" strokeLinecap="round" />
      <path d="M239 54c-10-20-4-41 13-52-30 1-51 28-45 55 6 30 39 45 64 28-16-2-26-13-32-31z" fill="#f0d39b" />
      <path d="m264 118 3 7 8 2-7 4-1 8-5-6-8 2 4-7-4-6 8 1zm-36-54 2 5 6 1-5 3-1 6-4-4-5 1 2-5-3-4 5 1z" fill="#f3e4bc" />
    </svg>
  );
}

export function Flowers(props: Props) {
  return (
    <svg viewBox="0 0 160 160" aria-hidden="true" {...props}>
      <path d="M80 80q-16 33-4 67m4-26q-27-14-36 2m37-15q21-24 39-14" fill="none" stroke="#91a88f" strokeWidth="4" strokeLinecap="round" />
      <path d="M54 49c-12-19 10-29 21-14 4-20 29-17 29 3 20-8 31 16 12 26 10 19-11 31-26 16-14 17-37 3-28-14-19 0-25-24-8-31z" fill="#edbdc7" stroke="#b87d89" strokeWidth="2" />
      <circle cx="81" cy="61" r="10" fill="#f3d293" />
      <path d="M116 101c-8-13 7-20 14-10 3-13 19-11 18 2 13-5 20 10 8 17 7 13-7 20-17 10-9 11-24 2-18-10-13 0-17-16-5-21z" fill="#f0d6aa" stroke="#c49b67" strokeWidth="2" />
      <circle cx="134" cy="109" r="7" fill="#fff5df" />
    </svg>
  );
}
