export interface ContentEntry {
  name: string
  lastEdit: string
  slug: string
}

export interface ArtEntry {
  name: string
  slug: string
  date: string
  brief: string
  driveFileId: string
}

export interface ProjectEntry {
  name: string
  slug: string
  date: string
  startDate?: string
  brief: string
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

export const artManifest: ArtEntry[] = [
  {
    name: 'Robot Hand Model',
    slug: 'robot-hand',
    date: '2023-06-01',
    brief: '3D model of a robot hand.',
    driveFileId: '1Tb_Jn4uc9QyaQKv9g_lZIVVirtG0K2h6',
  },
  {
    name: 'Rifle Model',
    slug: 'rifle-model',
    date: '2022-04-01',
    brief: 'Made for a game.',
    driveFileId: '1a8-Fg7DerDRBjVZwDT7XmeywcJFwLBjK',
  },
]

export const projectsManifest: ProjectEntry[] = [
  {
    name: 'PersonalSite',
    slug: 'personal-site',
    date: '2026-04-09',
    category: 'library',
    brief: 'This portfolio site — Vue 3, TypeScript, Vite',
    repoUrl: 'https://github.com/olivia-stewart-git/PersonalSite',
    link: '/writing',
  },
  {
    name: 'Group Allocator',
    slug: 'group-allocator',
    date: '2025-03-01',
    category: 'library',
    brief: 'Uni group project — Vue + ASP.NET student allocation tool',
    repoUrl: 'https://github.com/OliverW10/group-allocator',
  },
  {
    name: "Pascal's Requiem",
    slug: 'pascals-requiem',
    date: '2025-07-11',
    startDate: '2025-04-11',
    category: 'game',
    brief: '2.5D narrative RPG — lead developer at Playmakers',
    link: 'https://store.steampowered.com/app/3224780/Pascals_Requiem',
    imageUrl:
      'https://cdn.akamai.steamstatic.com/steam/apps/3224780/header.jpg',
  },
  {
    name: 'Armless Samurai',
    slug: 'armless-samurai',
    date: '2024-05-25',
    startDate: '2023-05-25',
    category: 'game',
    brief: 'First-person parkour action game — lead programmer at Playmakers',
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
    repoUrl: 'https://github.com/olivia-stewart-git/UVRCore',
  },
  {
    name: 'UPlugins - UCommand',
    slug: 'uplugins-ucommand',
    date: '2024-11-26',
    startDate: '2024-10-26',
    category: 'library',
    brief: 'Command line input plugin for Unity with expression parsing',
    repoUrl:
      'https://github.com/olivia-stewart-git/UPlugins/tree/master/Assets/UCommand',
  },
  {
    name: 'Code Together',
    slug: 'code-together',
    date: '2024-04-01',
    category: 'library',
    brief: 'Realtime multiplayer leetcode-like game — Blazor',
    repoUrl: 'https://github.com/olivia-stewart-git/CodeTogether',
  },
  {
    name: 'Re-Cycle',
    slug: 'recycle',
    date: '2024-04-11',
    category: 'game',
    brief: 'Ubisoft game jam entry — solo dev, placed 7th / 100',
    link: 'https://arkleanim.itch.io/recycle',
  },
  {
    name: 'Asteroid Mayhem',
    slug: 'asteroid-mayhem',
    date: '2023-06-27',
    category: 'game',
    brief: 'Multiplayer co-op spaceship piloting — Dolby game jam',
    link: 'https://arkleanim.itch.io/asteroid-mayhem',
  },
  {
    name: 'Control Crisis',
    slug: 'control-crisis',
    date: '2022-06-19',
    category: 'game',
    brief: 'First-person roguelike shooter with custom viewmodel animations',
    link: 'https://arkleanim.itch.io/control-crisis',
  },
  {
    name: 'Untitled Survival Game',
    slug: 'untitled-survival-game',
    date: '2022-03-12',
    startDate: '2021-03-12',
    category: 'game',
    brief: 'Multiplayer survival game — networking & custom 3D models',
    repoUrl:
      'https://github.com/olivia-stewart-git/Unity-mutiplayer-survival-game',
    videoUrl: 'https://www.youtube.com/watch?v=5Lfa-z9xHy0',
  },
]
