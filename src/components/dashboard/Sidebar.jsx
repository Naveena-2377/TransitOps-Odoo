import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Vehicles', path: '/vehicles' },
  { label: 'Drivers', path: '/drivers' },
  { label: 'Trips', path: '/trips' },
  { label: 'Maintenance', path: '/maintenance' },
  { label: 'Fuel & Expenses', path: '/fuel-expenses' },
  { label: 'Reports', path: '/reports' },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-blue-900 text-white flex flex-col">
      <div className="p-6 text-xl font-bold border-b border-blue-800">TransitOps</div>
      <nav className="flex-1 p-4 space-y-1">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `block px-4 py-2 rounded-lg text-sm font-medium ${
                isActive ? 'bg-blue-700' : 'hover:bg-blue-800'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
