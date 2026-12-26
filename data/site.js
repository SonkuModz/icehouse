// SITE SETTINGS. Change the text between the quotes, save, and refresh the page.
window.SITE = {
  links: {
    discord: "https://discord.gg/CjRw5SpDd2",
    github: "https://github.com/SonkuModz"
  },

  // The post shown in the big band on the home page.
  feature: "recomp",

  // The "What do you want to do?" list on the home page.
  // "project" is the id of a project in data/projects.js.
  start: [
    { goal: "Play NHL 24 on a PC", project: "nhl24-launcher" },
    { goal: "Mod NHL 27 or NHL 24", project: "supertool" },
    { goal: "Mod NHL 19", project: "blueline-studio" },
    { goal: "Edit rosters in older games", project: "modding-studio" }
  ],

  // Team members. Leave role as "" until you know it: "Role needed" then shows
  // on your own PC only, never on the public site.
  team: [
    { name: "SonkuModz", role: "Hockey Modding Suite, Super Tool and Blueline Studio", link: "https://github.com/SonkuModz" },
    { name: "puckhead73", role: "NHL Modding Studio", link: "https://github.com/puckhead73" },
    { name: "b5nny", role: "", link: "https://github.com/b5nny" },
    { name: "shutoutmexican30", role: "Center Ice conversion suite and Super Tool", link: "https://github.com/shutoutmexican30" }
  ],

  // People and projects outside the team whose work these projects use.
  thanks: [
    { name: "Puck Peak", what: "the NHL 24 PC launcher, made together with Ice House", link: "https://github.com/MatusRiedl/nhl24-pc-icehouse" },
    { name: "HajDEO", what: "nhl24pc, which runs NHL 24 on a PC", link: "https://github.com/HajDEO/nhl24pc" },
    { name: "shadPS4", what: "the PS4 emulator nhl24pc is built on", link: "https://github.com/shadps4-emu/shadPS4" },
    { name: "Iksperial", what: "Faceoff, a PC build for NHL 27", link: "https://github.com/MatusRiedl/nhl27-pc-faceoff" },
    { name: "duy64 and pengui07", what: "their KytyPS5 builds for NHL 27", link: "https://github.com/duy64/KytyPS5-nhl" },
    { name: "TheFaceoff.net", what: "centre-ice graphics, for personal use", link: "https://thefaceoff.net" }
  ]
};
