// app/solutions/layout.tsx
import { ReactNode } from 'react';
import { SolutionContextLinks } from '@/components/solutions/SolutionContextLinks';

export default function SolutionsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      {children}
      {/* Client component: pass no props, or they are serialized into every /solutions page. */}
      <SolutionContextLinks />
    </div>
  );
}