import { Suspense } from 'react';
import type { Metadata } from 'next';
import ChannelHeader from '@/components/channel/channel-header';
import ChannelContent from '@/components/channel/channel-content';
import ChannelHeaderSkeleton from '@/components/skeletons/channel-header-skeleton';
import ChannelContentSkeleton from '@/components/skeletons/channel-content-skeleton';
import { getChannelById } from '@/mocks';

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const channel = getChannelById(params.id);

  if (!channel) {
    return {
      title: 'Channel not found - YouTube Clone',
      description: 'The requested channel could not be found.',
    };
  }

  return {
    title: `${channel.name} - YouTube Clone`,
    description: channel.description,
  };
}

export default function ChannelPage({ params }: { params: { id: string } }) {
  return (
    <div className="max-w-[1800px] mx-auto">
      <Suspense fallback={<ChannelHeaderSkeleton />}>
        <ChannelHeader channelId={params.id} />
      </Suspense>

      <div className="p-4">
        <Suspense fallback={<ChannelContentSkeleton />}>
          <ChannelContent channelId={params.id} />
        </Suspense>
      </div>
    </div>
  );
}
