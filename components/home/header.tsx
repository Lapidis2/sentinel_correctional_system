"use client"

import Link from "next/link"
import { Shield, Menu, X, LogIn } from "lucide-react"
import { useState } from "react"
import { Button } from "../ui/button"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <Shield className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-foreground">Sentinel One</span>
            <span className="ml-2 rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
              Correctional
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          <a href="#problem" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            Problem
          </a>
          <a href="#solution" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            Solution
          </a>
          <a href="#how-it-works" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            How It Works
          </a>
          <a href="#security" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            Security
          </a>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link href="/pre-register">
            <Button variant="outline" className="border-border text-foreground hover:bg-secondary">
              Pre-Register Visit
            </Button>
          </Link>
          <Link href="/login">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              <LogIn className="mr-2 h-4 w-4" />
              Admin Login
            </Button>
          </Link>
        </div>

        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-border bg-background px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
            <a href="#problem" className="text-sm font-medium text-muted-foreground" onClick={() => setMobileMenuOpen(false)}>
              Problem
            </a>
            <a href="#solution" className="text-sm font-medium text-muted-foreground" onClick={() => setMobileMenuOpen(false)}>
              Solution
            </a>
            <a href="#how-it-works" className="text-sm font-medium text-muted-foreground" onClick={() => setMobileMenuOpen(false)}>
              How It Works
            </a>
            <div className="flex flex-col gap-2 pt-2">
              <Link href="/pre-register" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="outline" className="w-full border-border text-foreground hover:bg-secondary">
                  Pre-Register Visit
                </Button>
              </Link>
              <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  <LogIn className="mr-2 h-4 w-4" />
                  Admin Login
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
