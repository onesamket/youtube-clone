import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-background text-center">
      <h1 className="text-3xl font-bold">404 - Page Not Found</h1>
      <p className="text-muted-foreground mt-2">The page you are looking for does not exist.</p>
      <Button asChild className="mt-4">
        <Link href="/">Go to Home</Link>
      </Button>
    </div>
  );
}
