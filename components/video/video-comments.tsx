'use client';

import { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { ThumbsUp, ThumbsDown, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { getCommentsByVideoId } from '@/mocks';
import { Comment } from '@/types/comment';

export default function VideoComments({ videoId }: { videoId: string }) {
  const [commentText, setCommentText] = useState('');
  const [isCommentFocused, setIsCommentFocused] = useState(false);
  const comments = getCommentsByVideoId(videoId);

  const handleCommentSubmit = () => {
    console.log('Submitting comment:', commentText);
    setCommentText('');
    setIsCommentFocused(false);
  };

  return (
    <div className="mt-6">
      <h2 className="text-lg font-semibold mb-4">{comments.length} Comments</h2>

      <div className="flex gap-3 mb-6">
        <Avatar>
          <AvatarImage src={`https://i.pravatar.cc/40?u=${Math.random()}`} alt="Your avatar" />
          <AvatarFallback>Y</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <Textarea
            placeholder="Add a comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            onFocus={() => setIsCommentFocused(true)}
            className="resize-none min-h-[40px]"
          />
          {isCommentFocused && (
            <div className="flex justify-end gap-2 mt-2">
              <Button variant="ghost" onClick={() => setIsCommentFocused(false)}>
                Cancel
              </Button>
              <Button disabled={!commentText.trim()} onClick={handleCommentSubmit}>
                Comment
              </Button>
            </div>
          )}
        </div>
      </div>

      <div className="space-y-4">
        {comments.map((comment) => (
          <div key={comment.id} className="flex gap-3">
            <Avatar>
              <AvatarImage
                src={comment.user.avatar || '/placeholder.svg'}
                alt={comment.user.name}
              />
              <AvatarFallback>{comment.user.name[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-medium">{comment.user.name}</span>
                <span className="text-xs text-muted-foreground">
                  {formatDistanceToNow(new Date(comment.date), { addSuffix: true })}
                </span>
              </div>
              <p className="mt-1">{comment.content}</p>
              <div className="flex items-center gap-2 mt-1">
                <Button variant="ghost" size="sm" className="h-8 px-2">
                  <ThumbsUp className="h-4 w-4 mr-1" />
                  {comment.likes}
                </Button>
                <Button variant="ghost" size="sm" className="h-8 px-2">
                  <ThumbsDown className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="h-8 px-2">
                  Reply
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-8 px-2">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start">
                    <DropdownMenuItem>Report</DropdownMenuItem>
                    <DropdownMenuItem>Block user</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {comment.replies && comment.replies.length > 0 && (
                <div className="mt-2 space-y-3">
                  {comment.replies.map((reply) => (
                    <div key={reply.id} className="flex gap-3">
                      <Avatar>
                        <AvatarImage
                          src={reply.user.avatar || '/placeholder.svg'}
                          alt={reply.user.name}
                        />
                        <AvatarFallback>{reply.user.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{reply.user.name}</span>
                          <span className="text-xs text-muted-foreground">
                            {formatDistanceToNow(new Date(reply.date), { addSuffix: true })}
                          </span>
                        </div>
                        <p className="mt-1">{reply.content}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Button variant="ghost" size="sm" className="h-8 px-2">
                            <ThumbsUp className="h-4 w-4 mr-1" />
                            {reply.likes}
                          </Button>
                          <Button variant="ghost" size="sm" className="h-8 px-2">
                            <ThumbsDown className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="h-8 px-2">
                            Reply
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
