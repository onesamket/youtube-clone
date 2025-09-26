import { Suspense } from 'react';
import type { Metadata } from 'next';
import ProfileHeader from '@/components/profile/profile-header';
import ProfileContent from '@/components/profile/profile-content';
import ProfileHeaderSkeleton from '@/components/skeletons/profile-header-skeleton';
import ProfileContentSkeleton from '@/components/skeletons/profile-content-skeleton';

export const metadata: Metadata = {
  title: 'YouTube Clone - Your Channel',
  description: 'Your YouTube channel profile',
};

export default function ProfilePage() {
  return (
    <div className="max-w-[1800px] mx-auto">
      <Suspense fallback={<ProfileHeaderSkeleton />}>
        <ProfileHeader />
      </Suspense>

      <div className="p-4">
        <Suspense fallback={<ProfileContentSkeleton />}>
          <ProfileContent />
        </Suspense>
      </div>
    </div>
  );
}
