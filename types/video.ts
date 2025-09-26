export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  videoUrl: string;
  duration: string;
  views: string;

  likes: number;
  uploadDate: string;
  tags: string[];
  channel: {
    id: string;
    name: string;
    avatar: string;
    subscribers: string;
    handle: string;
  };
}
[];
