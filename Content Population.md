# Content Population

## Links

Linkedin: https://www.linkedin.com/in/olivia-stewart-763090267/
Itch.IO:  arkleanim.itch.io

## About

My name is Olivia Stewart. I am a software engineer in Australia currently working for Canva.
I am passionate about all sorts of creative things, primarily game dev. This site is a place for me to put things I've worked on or talk about things I am passionate about!

## Projects

### Games

#### Armless Samurai

Link: store.steampowered.com/app/2800020/Armless_Samurai
Time: 25 may 2024

Armless Samurai is a game development project made in 2024 over the course of a year for Playmakers develpment at UTS. I worked as lead programmer on the project. It served as the firt steam release for PDT, and so was a huge learning experience for everyone involved. The game is a first person platformer / action game centred around getting the best possible score on levels.

#### Pascals Requiem

Link: store.steampowered.com/app/3224780/Pascals_Requiem
Time: 11 Jul 2025

Pascals Requiem is another game I worked on for Playmakers Development team, however I was only on the project for a couple months as lead developer. It is an ambitious 2.5D narrative rpg. Although I wasn't on the game for a long time I am proud of the work I did and super proud of everyone for getting this one across the line!

#### Re-Cycle

Link: arkleanim.itch.io/recycle
Time: Arpl 11 2024

I made this game over the course of a week as part of a game jam hosted by Ubisoft Australia. The project was made entirely by myself, sounds, art all of it! The premise centers around using various machines to recycle various pieces of trash in a dystopic factory. From memory, I came 7 / 100 in the Jam, which I think is pretty cool considering I was by myself.

#### Asteroid Mayhem

Link: arkleanim.itch.io/asteroid-mayhem
Time: 27 Jun 2023

Asteroid Mayhem was created as a game for a small game jam at UTS hosted by Dolby. The requirement was to be a multiplayer game utilizing their technology for VOIP, an ambitious requirement for a 2 day game jam.

The game is centered around playing with your friends to pilot a space ship through an asteroid field, where you have to communicate with each other to survive.

#### UVR Core

Link: https://github.com/olivia-stewart-git/UVRCore
Time: Sep 30 2024

UVR Core is an unfinished framework I made for realistic physics based interactions in virtual reality. I was aiming to create a foundation to quickly build games off of. Due to time constraints I abandoned the project in a limited but working state. I am quite proud of many of the complicated physics and interaction logic.

#### Control Crisis

Link: arkleanim.itch.io/control-crisis
Time Jun 19 2022

Control Crisis is a pretty strange first person shooter I made for a rougelike. To be honest I am not really sure what I was going for, but I put a lot of effort into the viewmodel animations and I still really like them. I slight expanded on the project after initial release but abandoned it. A lot of the movement code become the basis for movement in armless samurai (backlink).

#### Untitled Survival Game

Link https://github.com/olivia-stewart-git/Unity-mutiplayer-survival-game
Time: March 12 2022

For a period of time I worked on making this multiplayer game, inspired by other games such as rust and unturned. Doing the project taught me a lot about networking and building large games. All the models and animations were also done by me, which I am proud of. Ultimately the scope of the project proved to much and I was unable to finish the project, however I was in a playable form.

Video Link: https://www.youtube.com/watch?v=5Lfa-z9xHy0

#### UPlugins - UCommand

Link: https://github.com/olivia-stewart-git/UPlugins/tree/master/Assets/UCommand
Time: 26th November 2026

UCommand is a plugin I was working on for creating command line input for unity games, similar to minecraft. I works via bindings to unit functions that are used in an expression language that is interpreted. 

For example a binding:

``` cs
[CommandNavigation("math")]
public class MathCommands
{
    public MathCommands()
    {
    }

    [GameCommand("add", "Adds two integers and returns the result.")]
    public static int Add(
        int a,
        int b)
    {
        return a + b;
    }
}
```

could be used like:
`math.add (math.add 50 50) 250`
which would output
`350`

