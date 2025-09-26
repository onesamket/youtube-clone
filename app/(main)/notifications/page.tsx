import { Suspense } from 'react';
import type { Metadata } from 'next';
import NotificationsList from '@/components/notifications/notifications-list';
import NotificationsListSkeleton from '@/components/skeletons/notifications-list-skeleton';

export const metadata: Metadata = {
  title: 'YouTube Clone - Notifications',
  description: 'Your YouTube notifications',
};

export default function NotificationsPage() {
  return (
    <div className="max-w-3xl mx-auto p-4 pt-6">
      <h1 className="text-2xl font-bold mb-6">Notifications</h1>

      <Suspense fallback={<NotificationsListSkeleton />}>
        <NotificationsList />
      </Suspense>
    </div>
  );
}
