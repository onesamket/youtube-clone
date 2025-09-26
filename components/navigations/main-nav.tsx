'use client';

import type React from 'react';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Search, X, Mic, ArrowLeft, Youtube, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getSearchSuggestions } from '@/mocks';
import { useIsMobile } from '@/hooks/use-mobile';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';

export function MainNav({ onMenuClick }: { onMenuClick: () => void }) {
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const [searchQuery, setSearchQuery] = useState('');
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  const isSearchPage = pathname === '/search';

  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      const results = getSearchSuggestions(searchQuery);
      setSuggestions(results);
    } else {
      setSuggestions([]);
    }
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target as Node) &&
        searchInputRef.current &&
        !searchInputRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
      setShowSuggestions(false);
      setShowMobileSearch(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setSearchQuery(suggestion);
    window.location.href = `/search?q=${encodeURIComponent(suggestion)}`;
    setShowSuggestions(false);
    setShowMobileSearch(false);
  };

  const toggleMobileSearch = () => {
    setShowMobileSearch(!showMobileSearch);
    if (!showMobileSearch) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background">
      <div className="flex h-16 items-center px-4">
        {isMobile && showMobileSearch ? (
          <div className="flex w-full items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMobileSearch}
              className="flex-shrink-0"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="sr-only">Back</span>
            </Button>
            <form onSubmit={handleSearchSubmit} className="flex-1 mx-auto relative">
              <div className="relative w-full">
                <input
                  ref={searchInputRef}
                  type="search"
                  placeholder="Search YouTube"
                  className="w-full h-10 px-4 rounded-full bg-secondary/50 border border-input focus:outline-none focus:ring-2 focus:ring-primary"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setShowSuggestions(true)}
                />
                {searchQuery && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-10 top-0 h-10 w-10"
                    onClick={() => setSearchQuery('')}
                  >
                    <X className="h-4 w-4" />
                    <span className="sr-only">Clear search</span>
                  </Button>
                )}
                <Button
                  type="submit"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0 h-10 w-10"
                >
                  <Search className="h-4 w-4" />
                  <span className="sr-only">Search</span>
                </Button>
              </div>
              {showSuggestions && suggestions.length > 0 && (
                <div
                  ref={suggestionsRef}
                  className="absolute top-full left-0 right-0 mt-1 bg-background border rounded-lg shadow-lg z-50"
                >
                  {suggestions.map((suggestion, index) => (
                    <div
                      key={index}
                      className="px-4 py-2 hover:bg-secondary cursor-pointer flex items-center"
                      onClick={() => handleSuggestionClick(suggestion)}
                    >
                      <Search className="h-4 w-4 mr-2 text-muted-foreground" />
                      {suggestion}
                    </div>
                  ))}
                </div>
              )}
            </form>
            <Button variant="ghost" size="icon" className="flex-shrink-0">
              <Mic className="h-5 w-5" />
              <span className="sr-only">Voice search</span>
            </Button>
          </div>
        ) : (
          <div className="flex w-full items-center gap-4">
            {/* Left Section */}
            <div className="flex items-center gap-2 md:gap-4">
              <Button variant="ghost" size="icon" onClick={onMenuClick} className="md:flex">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
              <Link href="/" className="flex items-center gap-2">
                <Youtube className="h-6 w-6 text-primary" />
                <span className="text-lg font-semibold">YouTube</span>
              </Link>
            </div>

            {/* Center Section (Search Bar) */}
            <div className="flex-1 flex justify-center">
              <form
                onSubmit={handleSearchSubmit}
                className="w-full max-w-lg relative flex items-center"
              >
                <input
                  ref={searchInputRef}
                  type="search"
                  placeholder="Search"
                  className="w-full h-10 px-4 rounded-l-full bg-secondary/50 border border-input focus:outline-none focus:ring-2 focus:ring-primary"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setShowSuggestions(true)}
                />
                <Button
                  type="submit"
                  variant="secondary"
                  className="h-10 px-4 rounded-l-none rounded-r-full"
                >
                  <Search className="h-4 w-4" />
                  <span className="sr-only">Search</span>
                </Button>
                {showSuggestions && suggestions.length > 0 && (
                  <div
                    ref={suggestionsRef}
                    className="absolute top-full left-0 right-0 mt-1 bg-background border rounded-lg shadow-lg z-50"
                  >
                    {suggestions.map((suggestion, index) => (
                      <div
                        key={index}
                        className="px-4 py-2 hover:bg-secondary cursor-pointer flex items-center"
                        onClick={() => handleSuggestionClick(suggestion)}
                      >
                        <Search className="h-4 w-4 mr-2 text-muted-foreground" />
                        {suggestion}
                      </div>
                    ))}
                  </div>
                )}
              </form>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-2">
              <UserNav />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Bell,
  Upload,
  User,
  Settings,
  HelpCircle,
  LogOut,
  Globe,
  Moon,
  DollarSign,
  Shield,
  Keyboard,
} from 'lucide-react';
import { ThemeToggle } from '@/components/themes/theme-toggle';

function UserNav() {
  return (
    <div className="flex items-center gap-2">
      <ThemeToggle />

      <Button variant="ghost" size="icon" asChild>
        <Link href="/upload">
          <Plus className="h-5 w-5" />
          <span className="sr-only">Upload</span>
        </Link>
      </Button>

      <Button variant="ghost" size="icon" asChild>
        <Link href="/notifications">
          <Bell className="h-5 w-5" />
          <span className="sr-only">Notifications</span>
        </Link>
      </Button>

      {/* User Avatar with Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="p-0">
            <Avatar className="h-8 w-8">
              <AvatarImage src={'https://github.com/onesamket.png'} alt="User" />
              <AvatarFallback>
                <User className="h-4 w-4" />
              </AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-64">
          {/* User Info Section */}
          <div className="px-4 py-2 flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={'https://github.com/onesamket.png'} alt="User" />
              <AvatarFallback>
                <User className="h-4 w-4" />
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="">Tewodros Birhanu</p>
              <Link href="/channel" className="text-sm text-primary hover:underline">
                onesamket
              </Link>
            </div>
          </div>
          <DropdownMenuItem>
            <Link href="/account" className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              <span>Google Account</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Link href="/switch-account" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>Switch account</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Link href="/logout" className="flex items-center gap-2">
              <LogOut className="h-4 w-4" />
              <span>Sign out</span>
            </Link>
          </DropdownMenuItem>
          <div className="border-t my-2"></div>

          {/* Additional Options */}
          <DropdownMenuItem>
            <Link href="/studio" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              <span>YouTube Studio</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Link href="/purchases" className="flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              <span>Purchases and memberships</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Link href="/data" className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              <span>Your data in YouTube</span>
            </Link>
          </DropdownMenuItem>
          <div className="border-t my-2"></div>

          {/* Appearance and Settings */}
          <DropdownMenuItem>
            <Link href="/appearance" className="flex items-center gap-2">
              <Moon className="h-4 w-4" />
              <span>Appearance: Device theme</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Link href="/language" className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              <span>Language: English</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Link href="/restricted-mode" className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              <span>Restricted Mode: Off</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Link href="/location" className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              <span>Location: United States</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Link href="/keyboard-shortcuts" className="flex items-center gap-2">
              <Keyboard className="h-4 w-4" />
              <span>Keyboard shortcuts</span>
            </Link>
          </DropdownMenuItem>
          <div className="border-t my-2"></div>

          {/* Help and Feedback */}
          <DropdownMenuItem>
            <Link href="/settings" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Link href="/help" className="flex items-center gap-2">
              <HelpCircle className="h-4 w-4" />
              <span>Help</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Link href="/feedback" className="flex items-center gap-2">
              <HelpCircle className="h-4 w-4" />
              <span>Send feedback</span>
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
