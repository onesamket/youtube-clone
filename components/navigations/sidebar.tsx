'use client';

import type React from 'react';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  PlaySquare,
  Clock,
  ThumbsUp,
  History,
  Flame,
  ShoppingBag,
  Music2,
  Film,
  Radio,
  Gamepad2,
  Newspaper,
  Trophy,
  Lightbulb,
  Shirt,
  Settings,
  Flag,
  HelpCircle,
  MessageSquare,
  ListVideo,
  Youtube,
  Repeat,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { getUserPlaylists } from '@/mocks';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useIsMobile } from '@/hooks/use-mobile';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const playlists = getUserPlaylists();

  // Check if the window width is below a certain threshold to collapse the sidebar
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1280) {
        setIsCollapsed(true);
      } else {
        setIsCollapsed(false);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close sidebar when clicking outside on mobile
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMobile &&
        isOpen &&
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMobile, isOpen, onClose]);

  // Close sidebar on mobile when clicking a link
  const handleLinkClick = () => {
    if (isMobile) {
      onClose();
    }
  };

  // If on mobile, render a drawer
  if (isMobile) {
    return (
      <div
        className={cn(
          'fixed inset-0 z-50 bg-background/80 backdrop-blur-sm transition-all duration-200',
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none',
        )}
      >
        <div
          ref={sidebarRef}
          className={cn(
            'fixed inset-y-0 left-0 z-50 w-64 bg-background border-r shadow-lg transition-transform duration-300 ease-in-out',
            isOpen ? 'translate-x-0' : '-translate-x-full',
          )}
        >
          <ScrollArea className="h-full py-2">
            <SidebarContent collapsed={false} onLinkClick={handleLinkClick} />
          </ScrollArea>
        </div>
      </div>
    );
  }

  // On desktop, render a sidebar
  return (
    <div
      ref={sidebarRef}
      className={cn(
        'fixed inset-y-0 left-0 z-30 bg-background border-r transition-all duration-300 ease-in-out pt-16',
        isCollapsed ? 'w-[72px]' : 'w-[240px]',
        !isOpen && '-translate-x-full',
      )}
    >
      <ScrollArea className="h-full py-2">
        <SidebarContent collapsed={isCollapsed} onLinkClick={handleLinkClick} />
      </ScrollArea>
    </div>
  );
}

interface SidebarContentProps {
  collapsed: boolean;
  onLinkClick: () => void;
}

function SidebarContent({ collapsed, onLinkClick }: SidebarContentProps) {
  const pathname = usePathname();
  const playlists = getUserPlaylists();

  return (
    <div className="space-y-2 px-2">
      <div className="space-y-1">
        <SidebarItem
          href="/"
          icon={Home}
          label="Home"
          isActive={pathname === '/'}
          collapsed={collapsed}
          onClick={onLinkClick}
        />
        <SidebarItem
          href="/shorts"
          icon={Sparkles}
          label="Shorts"
          isActive={pathname === '/shorts'}
          collapsed={collapsed}
          onClick={onLinkClick}
        />
        <SidebarItem
          href="/subscriptions"
          icon={Youtube}
          label="Subscriptions"
          isActive={pathname === '/subscriptions'}
          collapsed={collapsed}
          onClick={onLinkClick}
        />
      </div>

      {!collapsed && <div className="h-px bg-border my-2" />}

      <div className="space-y-1">
        <SidebarItem
          href="/library"
          icon={ListVideo}
          label="Library"
          isActive={pathname === '/library'}
          collapsed={collapsed}
          onClick={onLinkClick}
        />
        <SidebarItem
          href="/history"
          icon={History}
          label="History"
          isActive={pathname === '/history'}
          collapsed={collapsed}
          onClick={onLinkClick}
        />
        <SidebarItem
          href="/your-videos"
          icon={PlaySquare}
          label="Your videos"
          isActive={pathname === '/your-videos'}
          collapsed={collapsed}
          onClick={onLinkClick}
        />
        <SidebarItem
          href="/watch-later"
          icon={Clock}
          label="Watch later"
          isActive={pathname === '/watch-later'}
          collapsed={collapsed}
          onClick={onLinkClick}
        />
        <SidebarItem
          href="/liked-videos"
          icon={ThumbsUp}
          label="Liked videos"
          isActive={pathname === '/liked-videos'}
          collapsed={collapsed}
          onClick={onLinkClick}
        />
        {!collapsed && (
          <SidebarItem
            href="/playlist-videos"
            icon={Repeat}
            label="Watch again"
            isActive={pathname === '/playlist-videos'}
            collapsed={collapsed}
            onClick={onLinkClick}
          />
        )}
      </div>

      {!collapsed && (
        <>
          <div className="h-px bg-border my-2" />

          <div className="space-y-1">
            <h3 className="px-4 text-xs font-semibold text-muted-foreground mb-1">PLAYLISTS</h3>
            {playlists.map((playlist) => (
              <SidebarItem
                key={playlist.id}
                href={`/playlists/${playlist.id}`}
                icon={ListVideo}
                label={playlist.name}
                isActive={pathname === `/playlists/${playlist.id}`}
                collapsed={collapsed}
                onClick={onLinkClick}
              />
            ))}
            <SidebarItem
              href="/playlists"
              icon={ListVideo}
              label="See all playlists"
              isActive={pathname === '/playlists'}
              collapsed={collapsed}
              onClick={onLinkClick}
            />
          </div>

          <div className="h-px bg-border my-2" />

          <div className="space-y-1">
            <h3 className="px-4 text-xs font-semibold text-muted-foreground mb-1">EXPLORE</h3>
            <SidebarItem
              href="/trending"
              icon={Flame}
              label="Trending"
              isActive={pathname === '/trending'}
              collapsed={collapsed}
              onClick={onLinkClick}
            />
            <SidebarItem
              href="/shopping"
              icon={ShoppingBag}
              label="Shopping"
              isActive={pathname === '/shopping'}
              collapsed={collapsed}
              onClick={onLinkClick}
            />
            <SidebarItem
              href="/music"
              icon={Music2}
              label="Music"
              isActive={pathname === '/music'}
              collapsed={collapsed}
              onClick={onLinkClick}
            />
            <SidebarItem
              href="/movies"
              icon={Film}
              label="Movies & TV"
              isActive={pathname === '/movies'}
              collapsed={collapsed}
              onClick={onLinkClick}
            />
            <SidebarItem
              href="/live"
              icon={Radio}
              label="Live"
              isActive={pathname === '/live'}
              collapsed={collapsed}
              onClick={onLinkClick}
            />
            <SidebarItem
              href="/gaming"
              icon={Gamepad2}
              label="Gaming"
              isActive={pathname === '/gaming'}
              collapsed={collapsed}
              onClick={onLinkClick}
            />
            <SidebarItem
              href="/news"
              icon={Newspaper}
              label="News"
              isActive={pathname === '/news'}
              collapsed={collapsed}
              onClick={onLinkClick}
            />
            <SidebarItem
              href="/sports"
              icon={Trophy}
              label="Sports"
              isActive={pathname === '/sports'}
              collapsed={collapsed}
              onClick={onLinkClick}
            />
            <SidebarItem
              href="/learning"
              icon={Lightbulb}
              label="Learning"
              isActive={pathname === '/learning'}
              collapsed={collapsed}
              onClick={onLinkClick}
            />
            <SidebarItem
              href="/fashion"
              icon={Shirt}
              label="Fashion & Beauty"
              isActive={pathname === '/fashion'}
              collapsed={collapsed}
              onClick={onLinkClick}
            />
          </div>

          <div className="h-px bg-border my-2" />

          <div className="space-y-1">
            <SidebarItem
              href="/settings"
              icon={Settings}
              label="Settings"
              isActive={pathname === '/settings'}
              collapsed={collapsed}
              onClick={onLinkClick}
            />
            <SidebarItem
              href="/report"
              icon={Flag}
              label="Report history"
              isActive={pathname === '/report'}
              collapsed={collapsed}
              onClick={onLinkClick}
            />
            <SidebarItem
              href="/help"
              icon={HelpCircle}
              label="Help"
              isActive={pathname === '/help'}
              collapsed={collapsed}
              onClick={onLinkClick}
            />
            <SidebarItem
              href="/feedback"
              icon={MessageSquare}
              label="Send feedback"
              isActive={pathname === '/feedback'}
              collapsed={collapsed}
              onClick={onLinkClick}
            />
          </div>

          <div className="h-px bg-border my-2" />

          <div className="px-4 py-2 text-xs text-muted-foreground">
            <div className="space-x-2">
              <Link href="#" className="hover:underline">
                About
              </Link>
              <Link href="#" className="hover:underline">
                Press
              </Link>
              <Link href="#" className="hover:underline">
                Copyright
              </Link>
            </div>
            <div className="space-x-2 mt-2">
              <Link href="#" className="hover:underline">
                Contact
              </Link>
              <Link href="#" className="hover:underline">
                Creators
              </Link>
              <Link href="#" className="hover:underline">
                Advertise
              </Link>
            </div>
            <div className="space-x-2 mt-2">
              <Link href="#" className="hover:underline">
                Terms
              </Link>
              <Link href="#" className="hover:underline">
                Privacy
              </Link>
              <Link href="#" className="hover:underline">
                Policy & Safety
              </Link>
            </div>
            <p className="mt-4">© 2024 YouTube Clone</p>
          </div>
        </>
      )}
    </div>
  );
}

interface SidebarItemProps {
  href: string;
  icon: React.ElementType;
  label: string;
  isActive: boolean;
  collapsed: boolean;
  onClick: () => void;
}

function SidebarItem({ href, icon: Icon, label, isActive, collapsed, onClick }: SidebarItemProps) {
  return (
    <Link
      href={href}
      className={cn(
        'flex items-center py-2 px-3 rounded-lg text-sm transition-colors',
        isActive ? 'bg-secondary font-medium' : 'hover:bg-secondary/50',
        collapsed && 'justify-center px-2',
      )}
      onClick={onClick}
    >
      <Icon className={cn('h-5 w-5', isActive ? 'text-foreground' : 'text-muted-foreground')} />
      {!collapsed && <span className="ml-3 truncate">{label}</span>}
    </Link>
  );
}
