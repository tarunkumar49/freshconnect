import { Button } from '@/components/ui/button';
import { Sprout, LogOut } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const { userProfile, user, signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
  };



  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <Sprout className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold">FreshConnect</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm font-medium">
              {userProfile?.full_name || user?.email?.split('@')[0] || 'John Farmer'}
            </div>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;