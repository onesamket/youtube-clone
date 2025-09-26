import { Suspense } from 'react';
import type { Metadata } from 'next';
import CreateShortForm from '@/components/short/create-short-form';
import CreateShortFormSkeleton from '@/components/skeletons/create-short-form-skeleton';

export const metadata: Metadata = {
  title: 'YouTube Clone - Create Short',
  description: 'Create a new short video on YouTube clone',
};

export default function CreateShortPage() {
  return (
    <div className="container max-w-[800px] py-6">
      <h1 className="text-2xl font-bold mb-6">Create a Short</h1>
      <Suspense fallback={<CreateShortFormSkeleton />}>
        <CreateShortForm />
      </Suspense>
    </div>
  );
}
