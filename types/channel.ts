import { Link } from "./links";

export interface Channel{
    id: string;
    name: string;
    handle: string;
    avatar: string;
    bannerUrl: string;
    subscribers: string;
    videoCount: number;
    description: string;
    joinDate: string;
    location: string;
    totalViews: string;
    links:Link
}