import React from "react";
import Link from "next/link";
import { cookies } from "next/headers";
import { Compass, User, LogOut } from "lucide-react";
import { verifyToken } from "@/lib/jwt";

export default async function Navbar() {
  const cookieStore = await cookies();
  const token = cookieStore.get("authToken")?.value;
  let user = null;

  if (token) {
    user = verifyToken(token);
  }

  return (
    <nav className="sticky top-0 z-50 w-full glass bg-white/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="p-2 bg-blue-600 rounded-lg text-white">
              <Compass className="w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900">
              CollegeCompass
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link href="/colleges" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
              Explore Colleges
            </Link>
            <Link href="/compare" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
              Compare
            </Link>
          </div>

          {/* User Auth Section */}
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <Link href="/saved" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors hidden md:block">
                  Saved
                </Link>
                <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center">
                      <User className="w-4 h-4" />
                    </div>
                    <span className="hidden sm:inline-block">{user.name.split(" ")[0]}</span>
                  </div>
                  {/* Logout will need a Client Component handler, for now we link to an API or use a form */}
                  <form action="/api/auth/logout" method="POST">
                    <button type="submit" className="text-slate-400 hover:text-red-500 transition-colors" title="Logout">
                      <LogOut className="w-5 h-5" />
                    </button>
                  </form>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-3">
                <Link href="/login" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors hidden sm:block">
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className="text-sm font-medium bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
