import { Suspense } from 'react';
import type { Metadata } from 'next';
import UploadForm from '@/components/upload/upload-form';
import UploadSkeleton from '@/components/skeletons/upload-skeleton';

export const metadata: Metadata = {
  title: 'YouTube Clone - Upload Video',
  description: 'Upload a new video to YouTube clone',
};

export default function UploadPage() {
  return (
    <div className="max-w-5xl mx-auto p-4 pt-6">
      <h1 className="text-2xl font-bold mb-6">Upload video</h1>

      <Suspense fallback={<UploadSkeleton />}>
        <UploadForm />
      </Suspense>
    </div>
  );
}
