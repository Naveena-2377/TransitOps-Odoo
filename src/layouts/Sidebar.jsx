import { NavLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { ROLES } from '../utils/constants';
import { 
  LayoutDashboard, 
  Truck, 
  Users, 
  Map, 
  Wrench, 
  Droplet, 
  FileText 
} from 'lucide-react';

const NAV_ITEMS = [
  { 
    label: 'Dashboard', 
    path: '/dashboard', 
    icon: LayoutDashboard,
    allowedRoles: [ROLES.FLEET_MANAGER, ROLES.DISPATCHER, ROLES.SAFETY_OFFICER, ROLES.FINANCIAL_ANALYST]
  },
  { 
    label: 'Vehicles', 
    path: '/vehicles', 
    icon: Truck,
    allowedRoles: [ROLES.FLEET_MANAGER, ROLES.DISPATCHER, ROLES.SAFETY_OFFICER] 
  },
  { 
    label: 'Drivers', 
    path: '/drivers', 
    icon: Users,
    allowedRoles: [ROLES.FLEET_MANAGER, ROLES.DISPATCHER, ROLES.SAFETY_OFFICER] 
  },
  { 
    label: 'Trips', 
    path: '/trips', 
    icon: Map,
    allowedRoles: [ROLES.FLEET_MANAGER, ROLES.DISPATCHER] 
  },
  { 
    label: 'Maintenance', 
    path: '/maintenance', 
    icon: Wrench,
    allowedRoles: [ROLES.FLEET_MANAGER, ROLES.SAFETY_OFFICER] 
  },
  { 
    label: 'Fuel & Expenses', 
    path: '/fuel-expenses', 
    icon: Droplet,
    allowedRoles: [ROLES.FLEET_MANAGER, ROLES.FINANCIAL_ANALYST] 
  },
  { 
    label: 'Reports', 
    path: '/reports', 
    icon: FileText,
    allowedRoles: [ROLES.FLEET_MANAGER, ROLES.SAFETY_OFFICER, ROLES.FINANCIAL_ANALYST] 
  },
];

export default function Sidebar() {
  const { role } = useAuth();

  const authorizedItems = NAV_ITEMS.filter(item => 
    !item.allowedRoles || item.allowedRoles.includes(role)
  );

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col hidden md:flex h-full shadow-sm">
      <div className="p-6 h-16 flex items-center gap-3 border-b border-gray-100">
        <div className="w-8 h-8 rounded bg-primary-brand flex items-center justify-center text-white">
          <Truck className="w-5 h-5" />
        </div>
        <span className="text-xl font-bold text-gray-900 tracking-tight">TransitOps</span>
      </div>
      
      <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
        {authorizedItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive 
                    ? 'bg-primary-50 text-primary-700' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <Icon className="w-5 h-5 opacity-80" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
