import { useAuth } from '@/hooks/useAuth';
import FarmerDashboard from '@/components/dashboards/FarmerDashboard';
import ConsumerDashboard from '@/components/dashboards/ConsumerDashboard';
import WholesaleDashboard from '@/components/dashboards/WholesaleDashboard';
import { Navigate } from 'react-router-dom';

const Dashboard = () => {
  const { user, userProfile, loading } = useAuth();
  
  // Show loading while auth is being determined
  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }
  
  // Redirect to auth if not logged in
  if (!user) {
    return <Navigate to="/auth" replace />;
  }
  
  // Check URL parameter first, then user profile
  const params = new URLSearchParams(window.location.search);
  const urlType = params.get('type');
  const userType = urlType || userProfile?.user_type || 'farmer';

  switch (userType) {
    case 'consumer':
      return <ConsumerDashboard />;
    case 'wholesale':
      return <WholesaleDashboard />;
    case 'farmer':
    default:
      return <FarmerDashboard />;
  }
};

export default Dashboard;