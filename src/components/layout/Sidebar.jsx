import React from 'react';

/**
 * Dashboard sidebar — visible at md breakpoint and above
 * Placeholder — full implementation in Task 8
 */
function Sidebar({ links = [] }) {
  return (
    <aside className="hidden md:flex md:flex-col w-64 bg-white border-r border-gray-200 min-h-screen">
      <nav className="flex-1 px-4 py-6 space-y-1">
        {links.map((link) => (
          <a
            key={link.path}
            href={link.path}
            className="flex items-center px-3 py-2 text-sm font-medium rounded-md text-gray-700 hover:bg-gray-100"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
