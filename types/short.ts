export interface Short{
        id: string;
        title: string;
        videoUrl: string;
        views: string;
        likes: number;
        uploadDate: string;
        channel: {
            id: string;
            name: string;
            avatar: string;
            subscribers: string;
            handle: string;
        };
}