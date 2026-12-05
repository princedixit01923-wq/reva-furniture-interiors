import Link from 'next/link';
import { RevaLogo } from '@/components/brand/RevaLogo';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] bg-[#FAF8F5] flex items-center justify-center p-6 text-center">
      <div className="max-w-md space-y-6">
        <RevaLogo variant="full" theme="emerald-on-light" />
        <h1 className="text-4xl font-serif text-[#2E6F5E] font-bold">
          404 — Page Not Found
        </h1>
        <p className="text-sm text-gray-600">
          The interior space or catalogue entry you are looking for has moved or does not exist.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#2E6F5E] text-[#E9D49B] px-6 py-3 rounded-lg text-xs font-semibold uppercase tracking-widest hover:bg-[#235749] transition-all shadow"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
