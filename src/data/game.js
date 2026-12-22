import Basketball from "../components/description/Basketball";
import FireworkDescription from "../components/description/FireworkDescription";
import KnifeGame from "../components/description/KnifeGame";

const games = [
  {
    name: "Kill 1 Million Mosquitoes",
    shortDescription: "Wipe out a million-strong mosquito swarm.",
    bio: "Pick up flame guns and other weapons, upgrade them in the workshop, and burn through endless swarms of mosquitoes and new insects.",
    thumb: "kill-mosquito-icon.png",
    image: "kill-mosquito-icon.png",
    images: [],
    videos: [],
    comingSoon: true,
    platform: {
      steam: {
        link: "https://store.steampowered.com/app/5594260/Kill_1_Million_Mosquitoes",
        rating: "",
      },
    },
    path: "Kill_1_Million_Mosquitoes",
    showcase: {
      hero: "kill-mosquito/hero.webp",
      logo: "kill-mosquito/logo.webp",
      trailer: "XkvaiH8nS2E",
      features: [
        {
          title: "A million targets",
          video: "kill-mosquito/million-targets.mp4",
        },
        {
          title: "Different types of weapons",
          video: "kill-mosquito/weapons.mp4",
        },
        {
          title: "Upgrade in the workshop",
          video: "kill-mosquito/workshop.mp4",
        },
        {
          title: "Many missions & insect types",
          video: "kill-mosquito/new-insects.mp4",
        },
      ],
      screenshots: [
        "kill-mosquito/shot-1.webp",
        "kill-mosquito/shot-4.webp",
        "kill-mosquito/shot-6.webp",
        "kill-mosquito/shot-2.webp",
        "kill-mosquito/shot-5.webp",
        "kill-mosquito/shot-3.webp",
        "kill-mosquito/shot-7.webp",
        "kill-mosquito/shot-8.webp",
        "kill-mosquito/shot-9.webp",
        "kill-mosquito/shot-10.webp",
      ],
    },
  },
  {
    name: "Daisy Duck",
    shortDescription: "A cozy desktop companion game: a duck farm that lives on your desktop.",
    bio: "Ducks wander over your windows, crowd round their seed buckets like blooming daisies and lay eggs. Collect them, hatch rare gold and rainbow ducklings, and chase the night fox away while you work.",
    thumb: "daisy-duck-icon.png",
    image: "daisy-duck-icon.png",
    images: [],
    videos: [],
    comingSoon: true,
    platform: {
      steam: {
        link: "https://store.steampowered.com/app/5827440",
        rating: "",
      },
    },
    path: "Daisy_Duck",
    showcase: {
      hero: "daisy-duck/hero.webp",
      heroHasLogo: true,
      logo: "daisy-duck/logo.webp",
      tagline:
        "A cozy desktop companion game: a little duck farm that lives on your desktop while you work. Feed them. Watch them bloom.",
      clip: "daisy-duck/desktop.mp4",
      clipAspect: "2 / 1",
      features: [
        {
          title: "Spell it in daisies",
          video: "daisy-duck/spell.mp4",
          aspect: "16 / 9",
          text: "Drop seed buckets anywhere and the hungry ducks rush in, turning each bucket into a daisy. Line them up and they spell a word, right on your desktop: the window is see-through and clicks pass straight to your apps. Close the game and the farm keeps going for up to 12 hours.",
        },
        {
          title: "Feed them, watch them bloom",
          video: "daisy-duck/bloom.mp4",
          text: "Morning and evening the ducks gather round the seed buckets, turning every bucket into a big daisy. A fed duck lays an egg.",
        },
        {
          title: "Collect, hatch & sell",
          video: "daisy-duck/sell.mp4",
          aspect: "16 / 9",
          text: "Pull in eggs and ducks with the magnet tools, hatch eggs in the nest, sell at the shop and grow the flock.",
        },
        {
          title: "Rare colours",
          video: "daisy-duck/rare.mp4",
          aspect: "16 / 9",
          text: "Seven colours, black ducks, rainbow ducks from beak to tail, and the gold duck: about one egg in two thousand.",
        },
        {
          title: "Watch out for the fox",
          video: "daisy-duck/fox.mp4",
          aspect: "16 / 9",
          text: "Some nights a fox sneaks in to steal eggs and grab ducks. Click it to chase it away and dig its buried eggs back up.",
        },
        {
          title: "Wind gusts",
          video: "daisy-duck/wind.mp4",
          aspect: "16 / 9",
          text: "Now and then a gust sweeps across the farm, sending ducks tumbling and feathers flying.",
        },
      ],
      screenshots: [
        "daisy-duck/shot-chrome-1.webp",
        "daisy-duck/shot-ui-full.webp",
        "daisy-duck/shot-pond.webp",
        "daisy-duck/shot-meadow.webp",
        "daisy-duck/shot-gust.webp",
        "daisy-duck/shot-blue.webp",
        "daisy-duck/shot-hungry.webp",
        "daisy-duck/shot-garden.webp",
        "daisy-duck/shot-gold.webp",
        "daisy-duck/shot-heart.webp",
        "daisy-duck/shot-rare.webp",
        "daisy-duck/shot-wind.webp",
        "daisy-duck/shot-fox.webp",
        "daisy-duck/shot-ui-graphics.webp",
        "daisy-duck/shot-ui-farms.webp",
        "daisy-duck/shot-ui-howto.webp",
      ],
    },
  },
  {
    name: "Fireworks Play",
    shortDescription: "A Realistic 3D Fireworks Game!",
    bio: "Want to walk around the town, fire it up, and share the excitement with friends? Want to set up your own firework show collaboratively? Everything you need about fireworks is in this Fireworks Play game, now with multiplayer functionality!",
    description: <FireworkDescription />,
    image: "/fireworks512.jpg",
    video: "/FWplay.MP4",
    thumb: "fwplay.jpg",
    images: [
      "/fwplay/v1.PNG",
      "/fwplay/v1-1.PNG",
      "/fwplay/v1-2.PNG",
      "/fwplay/v1-3.PNG",
      "/fwplay/v1-4.PNG",
      "/fwplay/v1-5.PNG",
      "/fwplay/v1-6.PNG",
    ],
    videos: ["/FWplay.MP4"],
    platform: {
      ios: {
        link: "itms-apps://itunes.apple.com/app/id1582752606",
        rating: "",
      },
      android: {
        link: "https://play.google.com/store/apps/details?id=com.bluedot.fireworks",
        rating: "",
      },
    },
    path: "Fireworks_Play",
    website: "https://fireworksplay.com",
  },
  {
    name: "Fireworks Show Simulator",
    shortDescription: "Design and run professional fireworks displays.",
    bio: "Place racks, load shells, connect fuses, and watch your show from any viewpoint.",
    thumb: "fireworks-show-simulator.png",
    image: "fireworks-show-simulator.png",
    images: [],
    videos: [],
    platform: {
      steam: {
        link: "https://store.steampowered.com/app/4668450/Fireworks_Show_Simulator",
        rating: "",
      },
    },
    website: "https://fireworksshowsimulator.com/",
  },
  {
    name: "Knife Game",
    shortDescription: "Stab between the fingers game",
    bio: "Be careful! Do NOT try in real life.",
    description: <KnifeGame />,
    thumb: "knifegame.jpg",
    image: "knifegame.png",
    images: [],
    videos: ["/knifegame1.mp4", "/knifegame2.mp4", "/knifegame3.mp4"],
    platform: {
      ios: {
        link: "itms-apps://itunes.apple.com/app/id1508878493",
        rating: "",
      },
      android: {
        link: "https://play.google.com/store/apps/details?id=com.bluedot.knifegame",
        rating: "",
      },
    },
    path: "Knife_Game",
  },
  {
    name: "Basketball",
    shortDescription:
      "A Real Basketball Arcade Machine!! Physic, Graphic and Sound are so real, so addictive.",
    bio: "This game will make you feel like your are in the real game center but it won’t cost your pocket because this game is completely FREE.",
    description: <Basketball />,
    thumb: "basketball.jpg",
    image: "basketball.png",
    images: ["/basketball/basketball.jpg"],
    videos: ["/basketball1.mp4", "/basketball2.mp4", "/basketball3.mp4"],
    platform: {
      ios: {
        link: "itms-apps://itunes.apple.com/app/id1473843389",
        rating: "",
      },
      android: {
        link: "https://play.google.com/store/apps/details?id=com.bluedot.basketball.mini",
        rating: "",
      },
    },
    path: "Basketball",
  },
];

export default games;
