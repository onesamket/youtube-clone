import { Comment } from "@/types/comment";

// mock comments 
export const comments:Comment[] = [
    {
      id: "comment1",
      videoId: "video1",
      user: {
        id: "user1",
        name: "iamwillpursell",
        avatar: "https://i.pravatar.cc/40?u=iamwillpursell",
      },
      content: "I really love this traditional Ethiopian music. The rhythm and melody are so unique and captivating!",
      date: "2023-10-15T14:30:00.000Z",
      likes: 120,
      replies: [
        {
          id: "reply1",
          user: {
            id: "user2",
            name: "MusicLover42",
            avatar: "https://i.pravatar.cc/32?u=MusicLover42",
          },
          content: "Totally agree! The traditional instruments they use create such a distinctive sound.",
          date: "2023-10-15T16:45:00.000Z",
          likes: 15,
        },
        {
          id: "reply2",
          user: {
            id: "user3",
            name: "EthiopianCulture",
            avatar: "https://i.pravatar.cc/32?u=EthiopianCulture",
          },
          content:
            "If you like this, you should check out more songs from the Gojjam region. They have a very specific style!",
          date: "2023-10-16T09:20:00.000Z",
          likes: 8,
        },
      ],
    },
    {
      id: "comment2",
      videoId: "video1",
      user: {
        id: "user4",
        name: "HackSoft",
        avatar: "https://i.pravatar.cc/40?u=HackSoft",
      },
      content:
        "We are more than excited to discover Ethiopian music! This is my first time hearing Madingo Afework and I'm already a fan.",
      date: "2023-11-20T10:15:00.000Z",
      likes: 85,
      replies: [],
    },
    {
      id: "comment3",
      videoId: "video1",
      user: {
        id: "user5",
        name: "greed7513",
        avatar: "https://i.pravatar.cc/40?u=greed7513",
      },
      content:
        "Does anyone know what instruments they are playing? I'm particularly interested in that string instrument.",
      date: "2023-12-25T18:30:00.000Z",
      likes: 42,
      replies: [
        {
          id: "reply3",
          user: {
            id: "user6",
            name: "MusicExpert",
            avatar: "https://i.pravatar.cc/32?u=MusicExpert",
          },
          content: "That's a Masenqo, a single-stringed bowed lute that's commonly used in traditional Ethiopian music!",
          date: "2023-12-26T08:10:00.000Z",
          likes: 30,
        },
      ],
    },
    {
      id: "comment4",
      videoId: "video1",
      user: {
        id: "user7",
        name: "EthiopianDiaspora",
        avatar: "https://i.pravatar.cc/40?u=EthiopianDiaspora",
      },
      content:
        "This brings back so many memories of growing up in Ethiopia. Thank you for preserving our cultural heritage through music!",
      date: "2024-01-05T12:45:00.000Z",
      likes: 156,
      replies: [],
    },
    {
      id: "comment5",
      videoId: "video1",
      user: {
        id: "user8",
        name: "WorldMusicFan",
        avatar: "https://i.pravatar.cc/40?u=WorldMusicFan",
      },
      content:
        "I discovered Ethiopian music last year and I've been hooked ever since. The scales and rhythms are so different from Western music. Love it!",
      date: "2024-02-10T15:20:00.000Z",
      likes: 67,
      replies: [],
    },
  ]
  