import { Suspense } from 'react';
import type { Metadata } from 'next';
import SubscriptionsGrid from '@/components/subscriptions/subscriptions-grid';
import SubscriptionsGridSkeleton from '@/components/skeletons/subscriptions-grid-skeleton';

export const metadata: Metadata = {
  title: 'YouTube Clone - Subscriptions',
  description: 'Your YouTube subscriptions',
};

export default function SubscriptionsPage() {
  return (
    <div className="container max-w-[1800px] py-4">
      <h1 className="text-2xl font-bold mb-6">Subscriptions</h1>
      <Suspense fallback={<SubscriptionsGridSkeleton />}>
        <SubscriptionsGrid />
      </Suspense>
    </div>
  );
}
