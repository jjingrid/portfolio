export const PROJECTS = [
    {
        path: "/work/onebook",
        title: "OneBook",
        selected: true,
        inProgress: true,
        description: "Every appointment in one app, booked around your free time. From interviews to a prototype tested over 8 rounds.",
        tags: ["UX research", "UX design", "Interviews", "Prototype"],
    },
    {
        path: "/work/aftertaste",
        title: "Aftertaste",
        selected: true,
        description: "A taste of home, found through other people’s memories. A way back to the recipe, and to each other. 2nd place at Rekindle Designathon 2026.",
        tags: ["UI design", "UX research", "Brand identity"],
    },
    {
        path: "/work/common-ground",
        title: "Common Ground",
        selected: false,
        description: "A café brand identity and website, built by a team of three in 7.5 hours. 1st place at DesignJam 2026.",
        tags: ["Branding", "Visual identity", "Web"],
    },
    {
        path: "/sock-goblin",
        title: "Sock Goblin",
        selected: false,
        description: "Help Piggy match five pairs of holiday socks before the alarm rings.",
        tags: ["Vibe coding mini-game"],
        playable: true,
    },
    {
        path: "/work/twin-paths-of-fate",
        title: "Twin Paths of Fate",
        selected: false,
        description: "A strategy board game inspired by the Shan Hai Jing, refined over six playtests.",
        tags: ["Board game design", "Visual design", "Playtesting"],
        comingSoon: true,
    },
] as const

export const PUBLISHED_PROJECTS = PROJECTS.filter((project) => !("comingSoon" in project) && !("playable" in project))
