import React from 'react';
import { Users, Building2, Calendar, TrendingUp } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { getRoleLabel } from '@/data/dummyData';

export const DashboardHome: React.FC = () => {
  const { user } = useAuth();

  const stats = [
    { icon: Users, label: 'Total Users', value: '1,234', change: '+12%', color: 'text-primary' },
    { icon: Building2, label: 'Properties', value: '87', change: '+5%', color: 'text-success' },
    { icon: Calendar, label: 'Reservations', value: '456', change: '+8%', color: 'text-warning' },
    { icon: TrendingUp, label: 'Revenue', value: '$89,432', change: '+18%', color: 'text-danger' },
  ];

  return (
    <div className="p-4 lg:p-6 animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
          Welcome back, {user?.fullName}!
        </h1>
        <p className="text-muted-foreground mt-1">
          You're logged in as <span className="font-medium">{user && getRoleLabel(user.role)}</span>
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-card rounded-lg border border-border p-6 hover:shadow-md transition-all hover-lift"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-lg bg-muted ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className="text-success text-sm font-medium">{stat.change}</span>
            </div>
            <p className="text-muted-foreground text-sm mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
        <p className="text-muted-foreground">
          This is a demo dashboard. Navigate using the sidebar to explore different modules.
        </p>
      </div>
    </div>
  );
};
