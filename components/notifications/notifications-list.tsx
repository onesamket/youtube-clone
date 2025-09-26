'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import { MoreVertical, Bell, BellOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

// Mock notifications data
const notifications = [
  {
    id: 'notif1',
    type: 'upload',
    channel: {
      id: 'channel1',
      name: '4• Fa',
      avatar: '/placeholder.svg?height=40&width=40',
    },
    video: {
      id: 'video1',
      title: 'Madingo Afework, Belay Zeleqe Gojjam new music',
      thumbnailUrl: 'https://i.ytimg.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
    },
    date: '2024-05-01T10:30:00.000Z',
    isRead: false,
  },
  {
    id: 'notif2',
    type: 'comment',
    channel: {
      id: 'channel2',
      name: 'Hope Music Ethiopia',
      avatar: '/placeholder.svg?height=40&width=40',
    },
    video: {
      id: 'video2',
      title: 'Aschalew Fetene - Belay Zeleke | በላይ ዘለቀ - New Ethiopian Music',
      thumbnailUrl: 'https://i.ytimg.com/vi/jNQXAC9IVRw/maxresdefault.jpg',
    },
    comment: 'Great video! I really enjoyed the traditional instruments used in this performance.',
    date: '2024-05-02T15:45:00.000Z',
    isRead: true,
  },
  {
    id: 'notif3',
    type: 'subscription',
    channel: {
      id: 'channel3',
      name: 'Minew Shewa Tube',
      avatar: '/placeholder.svg?height=40&width=40',
    },
    date: '2024-05-03T09:20:00.000Z',
    isRead: false,
  },
  {
    id: 'notif4',
    type: 'mention',
    channel: {
      id: 'channel4',
      name: 'Habesha Social',
      avatar: '/placeholder.svg?height=40&width=40',
    },
    video: {
      id: 'video4',
      title: 'Welelawa Mesfin Bekele Official Video',
      thumbnailUrl: 'https://i.ytimg.com/vi/kJQP7kiw5Fk/maxresdefault.jpg',
    },
    comment: '@johndoe What do you think about this song?',
    date: '2024-05-04T12:15:00.000Z',
    isRead: true,
  },
  {
    id: 'notif5',
    type: 'upload',
    channel: {
      id: 'channel9',
      name: 'Tech Channel',
      avatar: '/placeholder.svg?height=40&width=40',
    },
    video: {
      id: 'video10',
      title: 'Next.js 14 Tutorial - Build a Modern Web Application',
      thumbnailUrl: 'https://i.ytimg.com/vi/w7ejDZ8SWv8/maxresdefault.jpg',
    },
    date: '2024-05-05T08:30:00.000Z',
    isRead: false,
  },
];

export default function NotificationsList() {
  const [activeTab, setActiveTab] = useState('all');
  const [notificationsList, setNotificationsList] = useState(notifications);

  const markAllAsRead = () => {
    setNotificationsList(notificationsList.map((notif) => ({ ...notif, isRead: true })));
  };

  const markAsRead = (id: string) => {
    setNotificationsList(
      notificationsList.map((notif) => (notif.id === id ? { ...notif, isRead: true } : notif)),
    );
  };

  const filteredNotifications =
    activeTab === 'all' ? notificationsList : notificationsList.filter((notif) => !notif.isRead);

  const unreadCount = notificationsList.filter((notif) => !notif.isRead).length;

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <div>
          <Tabs defaultValue="all" onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="unread">
                Unread
                {unreadCount > 0 && (
                  <span className="ml-2 bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded-full">
                    {unreadCount}
                  </span>
                )}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-4">
              {renderNotificationsList(filteredNotifications, markAsRead)}
            </TabsContent>

            <TabsContent value="unread" className="mt-4">
              {renderNotificationsList(filteredNotifications, markAsRead)}
            </TabsContent>
          </Tabs>
        </div>

        <Button variant="outline" size="sm" onClick={markAllAsRead}>
          Mark all as read
        </Button>
      </div>
    </div>
  );
}

function renderNotificationsList(notifications: any[], markAsRead: (id: string) => void) {
  if (notifications.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-muted-foreground">No notifications to display</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`flex gap-4 p-3 rounded-lg ${notification.isRead ? 'bg-transparent' : 'bg-secondary/30'}`}
        >
          <Link href={`/channel/${notification.channel.id}`} className="flex-shrink-0">
            <Image
              src={notification.channel.avatar || '/placeholder.svg'}
              alt={notification.channel.name}
              width={48}
              height={48}
              className="rounded-full"
            />
          </Link>

          <div className="flex-1 min-w-0">
            {notification.type === 'upload' && (
              <Link href={`/watch?v=${notification.video.id}`} className="group">
                <div className="flex gap-3">
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-medium">{notification.channel.name}</span> uploaded:{' '}
                      <span className="group-hover:text-blue-500">{notification.video.title}</span>
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(notification.date), { addSuffix: true })}
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <Image
                      src={notification.video.thumbnailUrl || '/placeholder.svg'}
                      alt={notification.video.title}
                      width={80}
                      height={45}
                      className="rounded-lg object-cover"
                    />
                  </div>
                </div>
              </Link>
            )}

            {notification.type === 'comment' && (
              <Link href={`/watch?v=${notification.video.id}`} className="group">
                <p className="text-sm">
                  <span className="font-medium">{notification.channel.name}</span> commented on your
                  video:{' '}
                  <span className="group-hover:text-blue-500">{notification.video.title}</span>
                </p>
                <p className="text-sm mt-1 line-clamp-1">{notification.comment}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {formatDistanceToNow(new Date(notification.date), { addSuffix: true })}
                </p>
              </Link>
            )}

            {notification.type === 'subscription' && (
              <Link href={`/channel/${notification.channel.id}`} className="group">
                <p className="text-sm">
                  <span className="font-medium">{notification.channel.name}</span> subscribed to
                  your channel
                </p>
                <p className="text-xs text-muted-foreground">
                  {formatDistanceToNow(new Date(notification.date), { addSuffix: true })}
                </p>
              </Link>
            )}

            {notification.type === 'mention' && (
              <Link href={`/watch?v=${notification.video.id}`} className="group">
                <p className="text-sm">
                  <span className="font-medium">{notification.channel.name}</span> mentioned you in
                  a comment on:{' '}
                  <span className="group-hover:text-blue-500">{notification.video.title}</span>
                </p>
                <p className="text-sm mt-1 line-clamp-1">{notification.comment}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {formatDistanceToNow(new Date(notification.date), { addSuffix: true })}
                </p>
              </Link>
            )}
          </div>

          <div className="flex items-start">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-4 w-4" />
                  <span className="sr-only">More options</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {!notification.isRead && (
                  <DropdownMenuItem onClick={() => markAsRead(notification.id)}>
                    Mark as read
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem>
                  <Bell className="h-4 w-4 mr-2" /> Turn on notifications for{' '}
                  {notification.channel.name}
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <BellOff className="h-4 w-4 mr-2" /> Turn off notifications for{' '}
                  {notification.channel.name}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      ))}
    </div>
  );
}
