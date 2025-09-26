import { Video } from '@/types/video';
import { formatDistanceToNow } from "date-fns";
import { Link, ThumbsUp } from "lucide-react";
import Image from "next/image";
import { Button } from "../ui/button";
interface LikedVideosSectionProps {
    likedVideos: Video[]
}
export function LikedVideosSection({
    likedVideos
}: LikedVideosSectionProps) {
    return (
        <div>
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <ThumbsUp className="h-5 w-5" />
                    <h2 className="text-xl font-semibold">Liked videos</h2>
                </div>
                <Button variant="link" asChild>
                    <Link href="/liked-videos">See all</Link>
                </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {likedVideos
                    .slice(0, 4)
                    .reverse()
                    .map((video) => (
                        <div key={video.id} className="group">
                            <Link href={`/watch?v=${video.id}`} className="block">
                                <div className="aspect-video relative rounded-xl overflow-hidden">
                                    <Image
                                        src={video.thumbnailUrl || "/placeholder.svg?height=180&width=320"}
                                        alt={video.title}
                                        fill
                                        className="object-cover transition-transform group-hover:scale-105"
                                    />
                                    <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1 rounded">
                                        {video.duration}
                                    </div>
                                </div>
                            </Link>
                            <Link href={`/watch?v=${video.id}`} className="block">
                                <h3 className="font-medium mt-2 line-clamp-2">{video.title}</h3>
                            </Link>
                            <Link
                                href={`/channel/${video.channel.id}`}
                                className="text-sm text-muted-foreground hover:text-foreground"
                            >
                                {video.channel.name}
                            </Link>
                            <div className="flex text-xs text-muted-foreground">
                                <span>{video.views} views</span>
                                <span className="mx-1">•</span>
                                <span>
                                    {video.uploadDate
                                        ? formatDistanceToNow(new Date(video.uploadDate), { addSuffix: true })
                                        : "Unknown date"}
                                </span>
                            </div>
                        </div>
                    ))}
            </div>
        </div>
    )
}