export interface BirthdayPhoto {
  src: string;
  caption: string;
  alt: string;
}

export interface SceneTextOverrides {
  delivery?: string;
  earlyTitle?: string;
  earlyLines?: readonly [string, string, string, string];
  memoriesTitle?: string;
  memoriesIntro?: string;
  memoriesEmphasis?: string;
  giftWish?: string;
  birthdayIntro?: string;
  letterTitle?: string;
  letterIntro?: string;
  nightWaiting?: string;
  nightTrailer?: string;
  nightSeeYou?: string;
}

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

const sceneText: SceneTextOverrides = {
  delivery: "A little someone has something very important to tell you...",
  earlyTitle: "Oops! I'm early",
  earlyLines: [
    "Wait a minute...",
    "Is it your birthday today?",
    "Oops! Not yet.",
    "But who made the rule that I have to wait to celebrate you?",
  ],
  memoriesTitle: "Featuring you",
  memoriesIntro: "Some people deserve more than just one day of celebration.",
  memoriesEmphasis: "And you're definitely one of them.",
  giftWish: "You make ordinary days feel like something worth remembering.",
  birthdayIntro: "I know it's a little early, but some people are worth celebrating before their special day even begins.",
  letterTitle: "A little letter",
  letterIntro: "There's something I wanted to say properly.",
  nightWaiting: "The real celebration is still waiting for you.",
  nightTrailer: "This was just a little trailer.",
  nightSeeYou: "See you on your birthday. ♡",
};

export const birthday = {
  name: "Rani",
  nickname: "sunshine",
  sender: "Your favourite human",
  birthday: "2027-01-01",
  timezone: "Asia/Kolkata",
  wish: "I hope your upcoming year is filled with beautiful memories, endless laughter, peaceful nights and everything your heart wishes for.",
  personalLetter: `I know your birthday isn't quite here yet, but I couldn't wait to remind you how much joy you bring into the lives around you. Thank you for being wonderfully, unmistakably you.\n\nMay the year ahead be gentle with your heart and generous with little reasons to smile. I'll be cheering you on today, on your birthday, and on all the ordinary days in between.\n\nWith all my love,\n{{sender}}`,
  photos: [
    {
      src: publicAsset("images/memories/image1.jpeg"),
      caption: "A day worth keeping",
      alt: "Outdoor portrait in sunglasses and a burgundy top",
    },
    {
      src: publicAsset("images/memories/image2.jpg"),
      caption: "You, being you",
      alt: "Smiling selfie in a pink embroidered outfit",
    },
    {
      src: publicAsset("images/memories/image3.jpg"),
      caption: "One of my favourites",
      alt: "Smiling portrait in a purple outfit with silver trim and hoop earrings",
    },
  ] satisfies BirthdayPhoto[],
  musicPath: publicAsset("audio/your-song.mp3"),
  unlockMessage: "It's your day at last! I hope the real celebration is even sweeter than this little preview.",
  sceneText,
} as const;
