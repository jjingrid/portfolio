export const PROJECTS = [
    {
        path: "/work/common-ground",
        title: "Common Ground",
        selected: true,
        description: "A full café brand identity, built in 7.5 hours. 1st place at DesignJam 2026.",
        tags: ["Branding", "Visual identity", "Web"],
    },
    {
        path: "/work/aftertaste",
        title: "Aftertaste",
        selected: true,
        description: "A taste of home, found through other people’s memories. A way back to the recipe, and to each other. 2nd place at Rekindle Designathon 2026.",
        tags: ["UI design", "UX research", "Brand identity"],
    },
    {
        path: "/work/booking-me",
        title: "Booking Me",
        selected: false,
        description: "A booking flow that starts with your free time. From interviews to a prototype tested over 8 rounds.",
        tags: ["UX research", "UX design", "Interviews", "Prototype"],
        comingSoon: true,
    },
] as const

export const PUBLISHED_PROJECTS = PROJECTS.filter((project) => !("comingSoon" in project))
