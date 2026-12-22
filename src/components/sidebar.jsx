import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { Button } from '../assets/ui/button';
import { userAuth } from '../context/AuthContext';

import {
  Home,
  BookOpen,
  Bookmark,
  Upload,
  User,
  Settings,
  LogOut,
  Library,
  ChevronLeft,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

import { toast } from 'sonner';
import WorkspaceBackdrop from './WorkspaceBackdrop';
import UploadStatusFloating from './UploadStatusFloating';

export function Sidebar({ children }) {

  const location = useLocation();
  const navigate = useNavigate();

  const { signOut } = userAuth();

  const [isCollapsed, setIsCollapsed] = useState(() => {
    return localStorage.getItem('smarex-sidebar-collapsed') === 'true';
  });
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(
      'smarex-sidebar-collapsed',
      String(isCollapsed)
    );
  }, [isCollapsed]);

  const handleLogout = async () => {

    const result = await signOut();

    if (result?.success) {
      toast.success('Logged out successfully');
      navigate('/signin');
    } else {
      toast.error(result?.error || 'Failed to log out');
    }
  };

  const navItems = [
    {
      path: '/dashboard',
      icon: Home,
      label: 'Dashboard'
    },
    {
      path: '/library',
      icon: Library,
      label: 'Download History'
    },
    {
      path: '/saved',
      icon: Bookmark,
      label: 'Saved'
    },
    {
      path: '/upload',
      icon: Upload,
      label: 'Upload'
    },
    {
      path: '/profile',
      icon: User,
      label: 'Profile'
    },
    {
      path: '/settings',
      icon: Settings,
      label: 'Settings'
    }
  ];

  const renderSidebarContent = (collapsed, onNavigate) => (
    <>
      {/* SMAReX Logo */}
      <div className="p-5 md:p-6 border-b border-border shrink-0 flex items-center justify-between">

        <Link
          to="/dashboard"
          onClick={onNavigate}
          className={`flex items-center ${collapsed
            ? 'justify-center w-full'
            : 'gap-2'
            }`}
        >

          <BookOpen className="w-8 h-8 text-primary flex-shrink-0" />

          {!collapsed && (
            <div>

              <h1 className="text-lg font-semibold">
                SMAReX
              </h1>

              <p className="text-xs text-muted-foreground whitespace-nowrap">
                IIUM Resource Exchange
              </p>

            </div>
          )}

        </Link>

        {onNavigate && (
          <button
            type="button"
            aria-label="Close navigation"
            onClick={onNavigate}
            className="md:hidden rounded-lg p-1.5 text-muted-foreground hover:bg-muted"
          >
            <X className="w-5 h-5" />
          </button>
        )}

      </div>


      {/* Navigation */}
      <nav className="flex-1 min-h-0 overflow-y-auto p-4 space-y-1">

        {navItems.map((item) => {

          const Icon = item.icon;

          const isActive =
            location.pathname === item.path;

          return (

            <Link
              key={item.path}
              to={item.path}
              onClick={onNavigate}
              className="block"
            >

              <Button
                type="button"
                variant={isActive ? 'secondary' : 'ghost'}
                className={`
                  w-full
                  ${collapsed
                    ? 'justify-center px-2'
                    : 'justify-start'
                  }
                  ${isActive
                    ? 'bg-secondary text-primary'
                    : ''
                  }
                `}
                title={
                  collapsed
                    ? item.label
                    : undefined
                }
              >

                <Icon
                  className={`
                    w-4 h-4
                    ${collapsed ? '' : 'mr-3'}
                  `}
                />

                {!collapsed && item.label}

              </Button>

            </Link>

          );
        })}

      </nav>


      {/* Logout */}
      <div className="mt-auto shrink-0 p-4 border-t border-border">

        <Button
          type="button"
          variant="ghost"
          className={`
            w-full
            ${collapsed
              ? 'justify-center px-2'
              : 'justify-start'
            }
            text-destructive
            hover:text-destructive
          `}
          onClick={() => {
            onNavigate?.();
            handleLogout();
          }}
          title={
            collapsed
              ? 'Logout'
              : undefined
          }
        >

          <LogOut
            className={`
              w-4 h-4
              ${collapsed ? '' : 'mr-3'}
            `}
          />

          {!collapsed && 'Logout'}

        </Button>

      </div>
    </>
  );

  return (
    <div className="min-h-screen flex flex-col md:flex-row">

      {/* Mobile Header */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-white/95 px-4 backdrop-blur-md md:hidden">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Open navigation"
            onClick={() => setMobileOpen(true)}
            className="grid h-9 w-9 place-items-center rounded-lg border border-border text-foreground hover:bg-muted"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link to="/dashboard" className="flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-primary" />
            <span className="text-base font-semibold">SMAReX</span>
          </Link>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <>
          <button
            type="button"
            aria-label="Close navigation overlay"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[2px] md:hidden"
          />

          <aside className="fixed inset-y-0 left-0 z-50 flex w-72 max-w-[82vw] flex-col border-r border-border bg-white shadow-2xl md:hidden">
            {renderSidebarContent(false, () => setMobileOpen(false))}
          </aside>
        </>
      )}

      {/* Desktop Sidebar */}
      <aside
        className={`
    hidden md:flex
    ${isCollapsed ? 'w-20' : 'w-64'}
    border-r border-border
    bg-white/95
    backdrop-blur-sm
    flex-col
    transition-all duration-300
    sticky top-0
    h-screen
    self-start
    z-30
    flex-shrink-0
  `}
      >

        {/* Collapse button */}
        <button
          type="button"
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="
            absolute
            -right-3
            top-6
            z-10
            w-6
            h-6
            rounded-full
            bg-primary
            text-primary-foreground
            shadow-md
            hover:shadow-lg
            transition-shadow
            flex
            items-center
            justify-center
          "
        >
          {isCollapsed ? (
            <ChevronRight className="w-3 h-3" />
          ) : (
            <ChevronLeft className="w-3 h-3" />
          )}
        </button>

        {renderSidebarContent(isCollapsed)}

      </aside>


      {/* Page content */}
      <main className="relative flex-1 min-w-0 isolate app-workspace-bg">
        <WorkspaceBackdrop />

        <div className="max-w-7xl mx-auto px-4 py-5 sm:px-6 sm:py-6 md:p-8">

          {children}

        </div>

      </main>

      <UploadStatusFloating />

    </div>
  );
}