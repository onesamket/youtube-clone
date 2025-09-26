import { videos } from "./videos";

// mock playlists 
export const playlists = [
    {
      id: "playlist1",
      name: "Ethiopian Music Favorites",
      description: "My favorite Ethiopian music videos",
      isPublic: true,
      createdAt: new Date("2023-10-15"),
      updatedAt: new Date("2024-04-20"),
      videos: [
        videos.find((v) => v.id === "video1"),
        videos.find((v) => v.id === "video2"),
        videos.find((v) => v.id === "video6"),
      ].filter(Boolean),
    },
    {
      id: "playlist2",
      name: "Programming Tutorials",
      description: "Helpful programming tutorials and guides",
      isPublic: false,
      createdAt: new Date("2023-12-01"),
      updatedAt: new Date("2024-03-15"),
      videos: [
        videos.find((v) => v.id === "video10"),
        videos.find((v) => v.id === "video11"),
        videos.find((v) => v.id === "video12"),
      ].filter(Boolean),
    },
    {
      id: "playlist3",
      name: "Watch Later",
      description: "",
      isPublic: false,
      createdAt: new Date("2024-01-10"),
      updatedAt: new Date("2024-04-25"),
      videos: [videos.find((v) => v.id === "video3"), videos.find((v) => v.id === "video8")].filter(Boolean),
    },
  ]
  