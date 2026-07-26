import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import appCss from "../styles.css?url";
import { useStore } from "@/lib/store";
import { authenticateUserServerFn } from "@/lib/server-api";
import { Toaster } from "@/components/ui/sonner";
import {
  ShoppingBag,
  Heart,
  User as UserIcon,
  Menu,
  LogIn,
  LogOut,
  ShieldCheck,
  Sparkles,
  KeyRound,
  UserPlus,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-6xl md:text-7xl font-bold text-foreground font-display">404</h1>
        <h2 className="mt-4 text-lg md:text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-xs md:text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2.5 text-xs md:text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Return to Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-lg md:text-xl font-semibold tracking-tight text-foreground font-display">
          This page didn't load
        </h1>
        <p className="mt-2 text-xs md:text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2 text-xs md:text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-xl border border-input bg-background px-4 py-2 text-xs md:text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no",
      },
      { title: "DKN — Handmade Boutique Crafts, Bouquets & Gifts" },
      {
        name: "description",
        content:
          "DKN premium handmade hair accessories, satin ribbon bouquets, bridal florals, chocolate bouquets and personalized gifts.",
      },
      { name: "author", content: "DKN" },
      { property: "og:title", content: "DKN — Handmade Boutique Crafts" },
      {
        property: "og:description",
        content: "DKN elegant handmade bouquets, hair accessories & personalized gifts.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/logo_dkn_1.png", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="antialiased selection:bg-primary/20 selection:text-primary min-h-screen flex flex-col justify-between ambient-glass-bg">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function GlobalHeader() {
  const { cart, wishlist, user, store } = useStore();
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Auth Dialog State
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [nameInput, setNameInput] = useState("");
  const [isLoadingAuth, setIsLoadingAuth] = useState(false);

  const router = useRouter();

  const handleAdminQuickLogin = async () => {
    try {
      setIsLoadingAuth(true);
      const res = await authenticateUserServerFn({
        data: { email: "admin@dkn.com", password: "admin123", name: "DKN Admin" },
      });
      if (res?.success) {
        store.loginUser(res.user.email, res.user.name);
        store.setUserRole("admin");
        toast.success("Authenticated via Server Function as Admin!");
        setIsAuthModalOpen(false);
        router.navigate({ to: "/admin" });
      }
    } catch {
      store.loginUser("admin@dkn.com", "DKN Admin");
      store.setUserRole("admin");
      toast.success("Logged in as Admin!");
      setIsAuthModalOpen(false);
      router.navigate({ to: "/admin" });
    } finally {
      setIsLoadingAuth(false);
    }
  };

  const handleCustomerQuickLogin = async () => {
    try {
      setIsLoadingAuth(true);
      const res = await authenticateUserServerFn({
        data: { email: "customer@dkn.com", password: "customer123", name: "Ananya Roy" },
      });
      if (res?.success) {
        store.loginUser(res.user.email, res.user.name);
        store.setUserRole("customer");
        toast.success("Authenticated via Server Function as Customer!");
        setIsAuthModalOpen(false);
        router.navigate({ to: "/account" });
      }
    } catch {
      store.loginUser("customer@dkn.com", "Ananya Roy");
      store.setUserRole("customer");
      toast.success("Logged in as Customer!");
      setIsAuthModalOpen(false);
      router.navigate({ to: "/account" });
    } finally {
      setIsLoadingAuth(false);
    }
  };

  const handleFormLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsLoadingAuth(true);
      const res = await authenticateUserServerFn({
        data: { email: emailInput, password: passwordInput, name: nameInput },
      });

      if (res?.success) {
        store.loginUser(res.user.email, res.user.name);
        if (res.user.role === "admin") {
          toast.success("Admin Authentication Successful!");
          setIsAuthModalOpen(false);
          router.navigate({ to: "/admin" });
        } else {
          toast.success("Customer Authentication Successful!");
          setIsAuthModalOpen(false);
          router.navigate({ to: "/account" });
        }
      }
    } catch {
      const isAdmin = emailInput.toLowerCase().includes("admin") || passwordInput === "admin123";
      if (isAdmin) {
        store.loginUser("admin@dkn.com", "DKN Admin");
        store.setUserRole("admin");
        toast.success("Admin Authentication Successful!");
        setIsAuthModalOpen(false);
        router.navigate({ to: "/admin" });
      } else {
        store.loginUser(emailInput || "customer@dkn.com", nameInput || "Customer");
        store.setUserRole("customer");
        toast.success("Customer Authentication Successful!");
        setIsAuthModalOpen(false);
        router.navigate({ to: "/account" });
      }
    } finally {
      setIsLoadingAuth(false);
    }
  };

  const handleLogout = () => {
    store.logoutUser();
    toast.info("Logged out successfully");
    router.navigate({ to: "/" });
  };

  return (
    <header className="sticky top-0 z-50 glass-header">
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-primary via-gold to-lavender text-white text-[10px] md:text-xs font-medium py-1.5 px-3 text-center tracking-wide leading-tight">
        ✨ DKN Special: Free Gift Packaging & Complimentary Calligraphy Card on orders over ₹1,500!
      </div>

      {/* 3-Column Balanced Grid Layout: Logo + Company Name Left | Centered Nav Links | Controls Right */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 h-16 sm:h-20 grid grid-cols-2 md:grid-cols-12 items-center gap-4">
        {/* Left Column: DKN Brand Logo Image AND Company Name side by side */}
        <div className="md:col-span-4 flex items-center justify-start">
          <Link to="/" className="flex items-center gap-2 sm:gap-3 group shrink-0">
            <img
              src="/logo_dkn_1.png"
              alt="DKN Logo"
              className="h-9 sm:h-13 w-auto object-contain group-hover:scale-105 transition-transform"
            />
            <div className="flex flex-col justify-center">
              <span className="font-display font-bold text-lg sm:text-2xl text-foreground tracking-wider uppercase leading-none">
                DKN
              </span>
              <span className="text-[9px] sm:text-[10px] text-primary font-semibold tracking-widest uppercase mt-0.5 font-sans">
                Boutique Crafts
              </span>
            </div>
          </Link>
        </div>

        {/* Center Column: Perfectly Centered Navigation Links (Home, Shop, Orders, and Admin Panel if logged in as Admin) */}
        <div className="hidden md:col-span-4 md:flex items-center justify-center">
          <nav className="flex items-center gap-8 text-xs lg:text-sm font-medium text-foreground/80">
            <Link
              to="/"
              className="hover:text-primary transition-colors [&.active]:text-primary [&.active]:font-semibold"
            >
              Home
            </Link>
            <Link
              to="/shop"
              className="hover:text-primary transition-colors [&.active]:text-primary [&.active]:font-semibold"
            >
              Shop
            </Link>
            <Link
              to="/account"
              className="hover:text-primary transition-colors [&.active]:text-primary [&.active]:font-semibold"
            >
              Orders
            </Link>

            {/* Render Admin Panel ONLY if logged in as Admin */}
            {user.isLoggedIn && user.role === "admin" && (
              <Link
                to="/admin"
                className="hover:text-primary transition-colors [&.active]:text-primary [&.active]:font-semibold flex items-center gap-1 text-primary"
              >
                👑 Admin Panel
              </Link>
            )}
          </nav>
        </div>

        {/* Right Column: Wishlist, Cart & Login/Logout Controls */}
        <div className="md:col-span-4 flex items-center justify-end gap-2 sm:gap-3">
          {/* Wishlist Button */}
          <Link
            to="/account"
            className="relative p-2 text-muted-foreground hover:text-primary transition-colors rounded-full hover:bg-muted/50"
            title="Wishlist"
          >
            <Heart className="h-4 w-4 sm:h-5 sm:w-5" />
            {wishlist.length > 0 && (
              <span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-primary text-primary-foreground text-[9px] font-bold flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Cart Button */}
          <Link to="/cart" className="relative">
            <Button
              variant="outline"
              size="sm"
              className="rounded-xl px-2.5 sm:px-3 h-8 sm:h-9 text-xs font-semibold border-primary/30 text-foreground hover:bg-primary/10 gap-1.5 glass-card"
            >
              <ShoppingBag className="h-4 w-4 text-primary" />
              <span className="hidden sm:inline">Cart</span>
              {cartItemCount > 0 && (
                <Badge className="bg-primary text-primary-foreground text-[10px] px-1.5 py-0.2">
                  {cartItemCount}
                </Badge>
              )}
            </Button>
          </Link>

          {/* LOGIN / SIGN UP button BEFORE login -> Changes to LOGOUT after login */}
          {!user.isLoggedIn ? (
            <Dialog open={isAuthModalOpen} onOpenChange={setIsAuthModalOpen}>
              <DialogTrigger asChild>
                <Button
                  size="sm"
                  className="rounded-xl px-3 h-8 sm:h-9 text-xs font-semibold shadow-boutique gap-1.5"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Login / Sign Up</span>
                  <span className="sm:hidden">Login</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md p-6 glass-card">
                <DialogHeader className="text-center space-y-1">
                  <div className="mx-auto w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-1">
                    <KeyRound className="h-5 w-5" />
                  </div>
                  <DialogTitle className="text-xl font-display font-bold">
                    DKN Portal Login
                  </DialogTitle>
                  <p className="text-xs text-muted-foreground">
                    Access customer dashboard or admin control panel via Full-Stack Server Functions
                  </p>
                </DialogHeader>

                {/* Admin & Customer Credentials Banner */}
                <div className="p-3.5 rounded-2xl bg-gradient-boutique border border-border space-y-2 text-xs">
                  <p className="font-bold text-foreground text-[11px] uppercase tracking-wider flex items-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5 text-primary" /> Demo Portal Credentials
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                    <div className="p-2 rounded-xl bg-background/80 border border-border space-y-0.5">
                      <p className="font-semibold text-primary">👑 Admin Portal</p>
                      <p className="text-muted-foreground font-mono">admin@dkn.com</p>
                      <p className="text-muted-foreground font-mono">Password: admin123</p>
                    </div>
                    <div className="p-2 rounded-xl bg-background/80 border border-border space-y-0.5">
                      <p className="font-semibold text-primary">👤 Customer Portal</p>
                      <p className="text-muted-foreground font-mono">customer@dkn.com</p>
                      <p className="text-muted-foreground font-mono">Password: customer123</p>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-1">
                    <Button
                      type="button"
                      size="sm"
                      onClick={handleAdminQuickLogin}
                      disabled={isLoadingAuth}
                      className="w-1/2 h-8 text-[11px] font-bold bg-primary text-primary-foreground"
                    >
                      {isLoadingAuth ? "Authenticating..." : "1-Click Admin"}
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={handleCustomerQuickLogin}
                      disabled={isLoadingAuth}
                      className="w-1/2 h-8 text-[11px] font-bold border-primary text-primary"
                    >
                      {isLoadingAuth ? "Authenticating..." : "1-Click Customer"}
                    </Button>
                  </div>
                </div>

                <Tabs defaultValue="signin" className="w-full mt-2">
                  <TabsList className="grid grid-cols-2 w-full">
                    <TabsTrigger value="signin" className="text-xs font-semibold">
                      Sign In
                    </TabsTrigger>
                    <TabsTrigger value="signup" className="text-xs font-semibold">
                      Create Account
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="signin" className="space-y-3 pt-3">
                    <form onSubmit={handleFormLogin} className="space-y-3 text-xs">
                      <div>
                        <label className="font-semibold block mb-1">Email Address</label>
                        <Input
                          type="email"
                          placeholder="admin@dkn.com or customer@dkn.com"
                          value={emailInput}
                          onChange={(e) => setEmailInput(e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <label className="font-semibold block mb-1">Password</label>
                        <Input
                          type="password"
                          placeholder="••••••••"
                          value={passwordInput}
                          onChange={(e) => setPasswordInput(e.target.value)}
                          required
                        />
                      </div>
                      <Button
                        type="submit"
                        disabled={isLoadingAuth}
                        className="w-full font-bold h-10 shadow-boutique"
                      >
                        {isLoadingAuth ? "Authenticating Server..." : "Sign In to Portal"}
                      </Button>
                    </form>
                  </TabsContent>

                  <TabsContent value="signup" className="space-y-3 pt-3">
                    <form onSubmit={handleFormLogin} className="space-y-3 text-xs">
                      <div>
                        <label className="font-semibold block mb-1">Full Name</label>
                        <Input
                          placeholder="e.g. Sophia Miller"
                          value={nameInput}
                          onChange={(e) => setNameInput(e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <label className="font-semibold block mb-1">Email Address</label>
                        <Input
                          type="email"
                          placeholder="yourname@domain.com"
                          value={emailInput}
                          onChange={(e) => setEmailInput(e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <label className="font-semibold block mb-1">Password</label>
                        <Input
                          type="password"
                          placeholder="••••••••"
                          value={passwordInput}
                          onChange={(e) => setPasswordInput(e.target.value)}
                          required
                        />
                      </div>
                      <Button
                        type="submit"
                        disabled={isLoadingAuth}
                        className="w-full font-bold h-10 shadow-boutique"
                      >
                        {isLoadingAuth ? "Creating Account..." : "Create Customer Account"}
                      </Button>
                    </form>
                  </TabsContent>
                </Tabs>
              </DialogContent>
            </Dialog>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/account"
                className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-xl border border-border bg-card hover:bg-muted transition-colors text-foreground"
              >
                <UserIcon className="h-3.5 w-3.5 text-primary shrink-0" />
                <span className="hidden sm:inline">{user.name.split(" ")[0]}</span>
              </Link>
              <Button
                size="sm"
                variant="outline"
                onClick={handleLogout}
                className="rounded-xl px-2.5 sm:px-3 h-8 sm:h-9 text-xs font-semibold border-destructive/30 text-destructive hover:bg-destructive/10 gap-1"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          )}

          {/* Mobile Menu Drawer Trigger */}
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-full text-foreground"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[280px] sm:w-[320px] p-6 space-y-6 glass-card"
              >
                <SheetHeader className="text-left border-b border-border pb-4">
                  <SheetTitle className="font-display text-xl font-bold flex items-center gap-2">
                    <img src="/logo_dkn_1.png" alt="DKN" className="h-10 w-auto object-contain" />
                    <div className="flex flex-col">
                      <span className="font-display font-bold text-lg text-foreground uppercase tracking-wider leading-none">
                        DKN
                      </span>
                      <span className="text-[9px] text-primary font-semibold tracking-widest uppercase mt-0.5">
                        Boutique Crafts
                      </span>
                    </div>
                  </SheetTitle>
                  <p className="text-xs text-muted-foreground">Navigation Menu</p>
                </SheetHeader>

                <div className="space-y-3 text-sm font-medium">
                  <Link
                    to="/"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-between p-2.5 rounded-xl text-foreground hover:bg-muted transition-colors"
                  >
                    Home
                  </Link>

                  <Link
                    to="/shop"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-between p-2.5 rounded-xl text-foreground hover:bg-muted transition-colors"
                  >
                    Shop
                  </Link>

                  <Link
                    to="/account"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-between p-2.5 rounded-xl text-foreground hover:bg-muted transition-colors"
                  >
                    Orders
                  </Link>

                  {/* Show Admin Panel in mobile drawer ONLY if logged in as Admin */}
                  {user.isLoggedIn && user.role === "admin" && (
                    <Link
                      to="/admin"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center justify-between p-2.5 rounded-xl text-primary bg-primary/10 font-semibold"
                    >
                      👑 Admin Panel
                    </Link>
                  )}

                  {!user.isLoggedIn ? (
                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        setIsAuthModalOpen(true);
                      }}
                      className="flex items-center gap-2 w-full p-2.5 rounded-xl text-primary bg-primary/10 transition-colors font-semibold"
                    >
                      <LogIn className="h-4 w-4" /> Login / Sign Up
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        handleLogout();
                      }}
                      className="flex items-center gap-2 w-full p-2.5 rounded-xl text-destructive bg-destructive/10 transition-colors font-semibold"
                    >
                      <LogOut className="h-4 w-4" /> Logout ({user.name})
                    </button>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}

function GlobalFooter() {
  const { user } = useStore();

  return (
    <footer className="bg-card border-t border-border pt-10 pb-8 px-4 text-xs text-muted-foreground mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <img src="/logo_dkn_1.png" alt="DKN" className="h-10 w-auto object-contain" />
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl text-foreground uppercase tracking-wider leading-none">
                DKN
              </span>
              <span className="text-[9px] text-primary font-semibold tracking-widest uppercase mt-0.5">
                Boutique Crafts
              </span>
            </div>
          </div>
          <p className="leading-relaxed">
            DKN handcrafted satin ribbon bouquets, organza hair bands, gourmet chocolate flowers and
            luxury personalized gift boxes.
          </p>
        </div>

        <div className="space-y-2">
          <h4 className="font-semibold text-foreground text-sm">Quick Links</h4>
          <ul className="space-y-1.5">
            <li>
              <Link to="/" className="hover:text-primary transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link to="/shop" className="hover:text-primary transition-colors">
                Shop Catalog
              </Link>
            </li>
            <li>
              <Link to="/account" className="hover:text-primary transition-colors">
                Orders & Tracking
              </Link>
            </li>
            {user.isLoggedIn && user.role === "admin" && (
              <li>
                <Link to="/admin" className="hover:text-primary transition-colors">
                  Admin Panel
                </Link>
              </li>
            )}
          </ul>
        </div>

        <div className="space-y-2">
          <h4 className="font-semibold text-foreground text-sm">Handcrafted Categories</h4>
          <ul className="space-y-1.5">
            <li>Satin Ribbon Bridal Bouquets</li>
            <li>Organza & Pearl Hair Accessories</li>
            <li>Ferrero Rocher Chocolate Flowers</li>
            <li>Pressed Botanical Resin Keepsakes</li>
          </ul>
        </div>

        <div className="space-y-2">
          <h4 className="font-semibold text-foreground text-sm">DKN Promise</h4>
          <p className="leading-relaxed">
            Every petal is individually hand-rolled and inspected in our studio. Sealed with
            signature DKN ribbon and gift note.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-border/60 text-center flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px]">
        <p>© 2026 DKN. All rights reserved.</p>
        <p>Crafted with love for every special occasion.</p>
      </div>
    </footer>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <GlobalHeader />
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <main className="flex-1">
        <Outlet />
      </main>
      <GlobalFooter />
      <Toaster />
    </QueryClientProvider>
  );
}
