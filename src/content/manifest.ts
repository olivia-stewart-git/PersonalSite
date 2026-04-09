export interface ContentEntry {
  name: string
  lastEdit: string
  slug: string
}

export interface ProjectEntry {
  name: string
  slug: string
  date: string
  brief: string
  description: string
  category: 'game' | 'library'
  link?: string
  repoUrl?: string
  videoUrl?: string
  imageUrl?: string
}

export const writingManifest: ContentEntry[] = [
  {
    name: 'Arkle.me',
    lastEdit: '2026-04-09',
    slug: 'readme',
  },
]

export const projectsManifest: ProjectEntry[] = [
  {
    name: "Pascal's Requiem",
    slug: 'pascals-requiem',
    date: '2025-07-11',
    category: 'game',
    brief: '2.5D narrative RPG — lead developer at Playmakers',
    description:
      "Another game I worked on for Playmakers Development Team, however I was only on the project for a couple months as lead developer. It is an ambitious 2.5D narrative RPG. Although I wasn't on the game for a long time I am proud of the work I did and super proud of everyone for getting this one across the line!",
    link: 'https://store.steampowered.com/app/3224780/Pascals_Requiem',
    imageUrl:
      'https://cdn.akamai.steamstatic.com/steam/apps/3224780/header.jpg',
  },
  {
    name: 'Armless Samurai',
    slug: 'armless-samurai',
    date: '2024-05-25',
    category: 'game',
    brief: 'First-person parkour action game — lead programmer at Playmakers',
    description:
      'A game development project made over the course of a year for Playmakers Development at UTS. I worked as lead programmer on the project. It served as the first Steam release for PDT, and was a huge learning experience for everyone involved. The game is a first person platformer / action game centred around getting the best possible score on levels.',
    link: 'https://store.steampowered.com/app/2800020/Armless_Samurai',
    imageUrl:
      'https://cdn.akamai.steamstatic.com/steam/apps/2800020/header.jpg',
  },
  {
    name: 'UVR Core',
    slug: 'uvr-core',
    date: '2024-09-30',
    category: 'library',
    brief: 'Physics-based VR interaction framework for Unity',
    description:
      'An unfinished framework for realistic physics-based interactions in virtual reality. I was aiming to create a foundation to quickly build VR games off of. Due to time constraints I abandoned the project in a limited but working state. I am quite proud of many of the complicated physics and interaction logic.',
    repoUrl: 'https://github.com/olivia-stewart-git/UVRCore',
  },
  {
    name: 'UPlugins - UCommand',
    slug: 'uplugins-ucommand',
    date: '2024-11-26',
    category: 'library',
    brief: 'Command line input plugin for Unity with expression parsing',
    description:
      'A plugin for creating command line input for Unity games, similar to Minecraft. It works via bindings to unit functions that are used in an expression language that is interpreted.',
    repoUrl:
      'https://github.com/olivia-stewart-git/UPlugins/tree/master/Assets/UCommand',
  },
  {
    name: 'Re-Cycle',
    slug: 'recycle',
    date: '2024-04-11',
    category: 'game',
    brief: 'Ubisoft game jam entry — solo dev, placed 7th / 100',
    description:
      'I made this game over the course of a week as part of a game jam hosted by Ubisoft Australia. The project was made entirely by myself — sounds, art, all of it! The premise centers around using various machines to recycle various pieces of trash in a dystopic factory. I came 7th / 100 in the jam, which I think is pretty cool considering I was by myself.',
    link: 'https://arkleanim.itch.io/recycle',
  },
  {
    name: 'Asteroid Mayhem',
    slug: 'asteroid-mayhem',
    date: '2023-06-27',
    category: 'game',
    brief: 'Multiplayer co-op spaceship piloting — Dolby game jam',
    description:
      'Created for a small game jam at UTS hosted by Dolby. The requirement was to be a multiplayer game utilizing their technology for VOIP — an ambitious requirement for a 2-day game jam. The game is centered around playing with your friends to pilot a spaceship through an asteroid field, where you have to communicate with each other to survive.',
    link: 'https://arkleanim.itch.io/asteroid-mayhem',
  },
  {
    name: 'Control Crisis',
    slug: 'control-crisis',
    date: '2022-06-19',
    category: 'game',
    brief: 'First-person roguelike shooter with custom viewmodel animations',
    description:
      'A pretty strange first person shooter made for a roguelike jam. I put a lot of effort into the viewmodel animations and I still really like them. A lot of the movement code became the basis for movement in Armless Samurai.',
    link: 'https://arkleanim.itch.io/control-crisis',
  },
  {
    name: 'Untitled Survival Game',
    slug: 'untitled-survival-game',
    date: '2022-03-12',
    category: 'game',
    brief: 'Multiplayer survival game — networking & custom 3D models',
    description:
      'A multiplayer survival game inspired by Rust and Unturned. Doing the project taught me a lot about networking and building large games. All the models and animations were also done by me. Ultimately the scope proved too much, but it reached a playable form.',
    repoUrl:
      'https://github.com/olivia-stewart-git/Unity-mutiplayer-survival-game',
    videoUrl: 'https://www.youtube.com/watch?v=5Lfa-z9xHy0',
  },
]
