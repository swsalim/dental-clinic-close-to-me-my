import { redirect } from 'next/navigation';

import { createServerClient } from '@/lib/supabase';

import { CrispStatsIdentify } from '@/components/analytics/crispstats-identify';
import DashboardHeader from '@/components/dashboard/dashboard-header';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default async function DashboardLayout({ children }: DashboardLayoutProps) {
  const supabase = await createServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  return (
    <>
      <CrispStatsIdentify userId={user.id} />
      <DashboardHeader />
      <main className="flex-grow">{children}</main>
    </>
  );
}
