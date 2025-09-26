import { Link } from "./links";

export  interface User{
    id: string;
    name: string;
    handle: string;
    email: string
    links:Link
    avatar: string;
    bannerUrl: string;
    joinDate: string;
    subscribers: string;
    location: string;
    description: string;
  
}
