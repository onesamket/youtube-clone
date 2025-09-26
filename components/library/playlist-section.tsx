import { Link, ListVideo } from "lucide-react";
import { Button } from "../ui/button";
import { Playlist } from "@/types/playlist";
import Image from "next/image";
import { formatDistanceToNow } from "date-fns";
interface PlayListSectionProps {
    playlists?: Playlist[]
}
export function PlayListSection({ playlists }: PlayListSectionProps) {
    return (
        <div>
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <ListVideo className="h-5 w-5" />
                    <h2 className="text-xl font-semibold">Playlists</h2>
                </div >
                <Button variant="link" asChild>
                    <Link href="/playlists">See all</Link>
                </Button>
            </div>

            {playlists?.length === 0 ? (
                <div className="text-center py-6 bg-secondary/20 rounded-lg">
                    <p className="text-muted-foreground">You haven't created any playlists yet.</p>
                    <Button className="mt-4" asChild>
                        <Link href="/playlists/new">Create a playlist</Link>
                    </Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {playlists?.map((playlist) => (
                        <Link key={playlist.id} href={`/playlists/${playlist.id}`} className="group">
                            <div className="relative aspect-video rounded-lg overflow-hidden bg-secondary/30">
                                {playlist.videos.length > 0 ? (
                                    <Image
                                        src={playlist.videos[0].thumbnailUrl || "/placeholder.svg?height=180&width=320"}
                                        alt={playlist.name}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                ) : (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <p className="text-muted-foreground">No videos</p>
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <p className="text-white font-medium">{playlist.videos.length} videos</p>
                                </div>
                            </div>
                            <h3 className="font-medium mt-2 line-clamp-1">{playlist.name}</h3>
                            <p className="text-sm text-muted-foreground">
                                Updated {formatDistanceToNow(playlist.updatedAt, { addSuffix: true })}
                            </p>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    )
}