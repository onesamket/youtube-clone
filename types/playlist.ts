import { Video } from "./video";

export interface Playlist{
    id: string;
    name: string;
    description: string;
    isPublic: boolean;
    createdAt: Date;
    updatedAt: Date;
    videos:Video[]
}