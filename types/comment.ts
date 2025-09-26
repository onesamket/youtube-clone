export interface Comment{
        id: string;
        videoId: string;
        user: {
            id: string;
            name: string;
            avatar: string;
        };
        content: string;
        date: string;
        likes: number;
        replies: {
            id: string;
            user: {
                id: string;
                name: string;
                avatar: string;
            };
            content: string;
            date: string;
            likes: number;
        }[];
}