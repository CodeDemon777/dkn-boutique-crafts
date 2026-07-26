import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useStore, Address, Order, CustomOrder } from "@/lib/store";
import {
  User as UserIcon,
  ShoppingBag,
  Heart,
  MapPin,
  Clock,
  Sparkles,
  Truck,
  CheckCircle2,
  Package,
  Plus,
  Trash2,
  Printer,
  ChevronRight,
  ShieldCheck,
  Ribbon,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "Customer Portal & Orders — DKN" },
      {
        name: "description",
        content:
          "Manage your DKN order history, track deliveries, save addresses, view wishlist, and track custom quotes.",
      },
    ],
  }),
  component: CustomerAccountPage,
});

function CustomerAccountPage() {
  const navigate = useNavigate();
  const { user, orders, wishlist, addresses, customOrders, products, store } = useStore();

  // Address Modal State
  const [isAddrModalOpen, setIsAddrModalOpen] = useState(false);
  const [newAddrName, setNewAddrName] = useState("");
  const [newAddrStreet, setNewAddrStreet] = useState("");
  const [newAddrCity, setNewAddrCity] = useState("Bengaluru");
  const [newAddrState, setNewAddrState] = useState("Karnataka");
  const [newAddrPincode, setNewAddrPincode] = useState("560001");
  const [newAddrPhone, setNewAddrPhone] = useState("+91 98765 43210");

  // Track Order Selected ID
  const [selectedTrackOrderId, setSelectedTrackOrderId] = useState<string>(orders[0]?.id || "");

  const handleLogout = () => {
    store.logoutUser();
    toast.info("Logged out successfully");
    navigate({ to: "/" });
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    store.addAddress({
      name: newAddrName,
      street: newAddrStreet,
      city: newAddrCity,
      state: newAddrState,
      pincode: newAddrPincode,
      phone: newAddrPhone,
      isDefault: addresses.length === 0,
    });
    toast.success("New address saved!");
    setIsAddrModalOpen(false);
    setNewAddrName("");
    setNewAddrStreet("");
  };

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));
  const activeTrackingOrder = orders.find((o) => o.id === selectedTrackOrderId) || orders[0];

  return (
    <div className="min-h-screen bg-background">
      {/* Header Banner */}
      <div className="bg-gradient-boutique border-b border-border py-6 md:py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="outline" className="text-xs border-primary/40 text-primary">
                DKN Customer Portal
              </Badge>
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-foreground">
              Hello, {user.isLoggedIn ? user.name : "Guest Customer"}
            </h1>
            <p className="text-xs text-muted-foreground">
              {user.isLoggedIn ? user.email : "Sign in to view personalized orders & addresses"}
            </p>
          </div>

          {user.isLoggedIn && (
            <Button
              size="sm"
              variant="outline"
              onClick={handleLogout}
              className="gap-1.5 text-xs font-semibold border-destructive/40 text-destructive hover:bg-destructive/10"
            >
              <LogOut className="h-3.5 w-3.5" /> Logout
            </Button>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
        <Tabs defaultValue="orders" className="space-y-6">
          {/* Scrollable Tab Bar for all screens */}
          <div className="overflow-x-auto pb-1 scrollbar-none">
            <TabsList className="flex w-max min-w-full bg-muted/50 p-1 rounded-2xl h-auto gap-1">
              <TabsTrigger
                value="orders"
                className="gap-2 text-xs font-semibold py-2.5 px-3 shrink-0"
              >
                <ShoppingBag className="h-3.5 w-3.5" /> Order History ({orders.length})
              </TabsTrigger>
              <TabsTrigger
                value="tracking"
                className="gap-2 text-xs font-semibold py-2.5 px-3 shrink-0"
              >
                <Truck className="h-3.5 w-3.5" /> Live Tracking
              </TabsTrigger>
              <TabsTrigger
                value="wishlist"
                className="gap-2 text-xs font-semibold py-2.5 px-3 shrink-0"
              >
                <Heart className="h-3.5 w-3.5" /> Saved Wishlist ({wishlistedProducts.length})
              </TabsTrigger>
              <TabsTrigger
                value="addresses"
                className="gap-2 text-xs font-semibold py-2.5 px-3 shrink-0"
              >
                <MapPin className="h-3.5 w-3.5" /> Saved Addresses ({addresses.length})
              </TabsTrigger>
              <TabsTrigger
                value="custom"
                className="gap-2 text-xs font-semibold py-2.5 px-3 shrink-0"
              >
                <Ribbon className="h-3.5 w-3.5" /> Custom Orders ({customOrders.length})
              </TabsTrigger>
            </TabsList>
          </div>

          {/* TAB 1: Order History */}
          <TabsContent value="orders" className="space-y-4">
            <h2 className="text-lg sm:text-xl font-display font-bold text-foreground">
              Your DKN Orders
            </h2>
            {orders.length === 0 ? (
              <div className="text-center py-12 glass-card rounded-2xl p-8 border border-border">
                <ShoppingBag className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-sm text-muted-foreground">You haven't placed any orders yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="p-4 sm:p-5 rounded-2xl bg-card border border-border space-y-4 shadow-xs"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/60 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-foreground text-sm">{ord.id}</span>
                          <StatusBadge status={ord.status} />
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          Placed on {ord.date} • ETA: {ord.deliveryDate || "Standard"}
                        </p>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0">
                        <span className="font-bold text-primary text-base">₹{ord.total}</span>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setSelectedTrackOrderId(ord.id);
                            const trackTab = document.querySelector(
                              '[data-value="tracking"]',
                            ) as HTMLElement;
                            trackTab?.click();
                          }}
                          className="text-xs h-8 px-3"
                        >
                          Track Status
                        </Button>
                      </div>
                    </div>

                    {/* Items preview list */}
                    <div className="space-y-2">
                      {ord.items.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between text-xs gap-2">
                          <div className="flex items-center gap-3">
                            <img
                              src={item.image}
                              alt=""
                              className="w-10 h-10 rounded-lg object-cover bg-muted shrink-0"
                            />
                            <div>
                              <p className="font-semibold text-foreground line-clamp-1">
                                {item.name}
                              </p>
                              <p className="text-muted-foreground">
                                Qty: {item.quantity} • {item.selectedColor || "Standard"}
                              </p>
                            </div>
                          </div>
                          <span className="font-semibold text-foreground shrink-0">
                            ₹{item.price * item.quantity}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          {/* TAB 2: Order Tracking Timeline */}
          <TabsContent value="tracking" className="space-y-6">
            {activeTrackingOrder ? (
              <div className="glass-card p-4 sm:p-6 md:p-8 rounded-3xl border border-border space-y-6">
                <div className="flex flex-col sm:flex-row justify-between gap-3 border-b border-border pb-4">
                  <div>
                    <Badge variant="outline" className="text-xs mb-1">
                      Tracking ID: {activeTrackingOrder.trackingNumber}
                    </Badge>
                    <h2 className="text-xl sm:text-2xl font-display font-bold text-foreground">
                      Order {activeTrackingOrder.id}
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      Recipient: {activeTrackingOrder.shippingAddress.name} (
                      {activeTrackingOrder.shippingAddress.city})
                    </p>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className="text-xs text-muted-foreground block">Estimated Delivery</span>
                    <strong className="text-base sm:text-lg text-primary">
                      {activeTrackingOrder.deliveryDate || "July 28, 2026"}
                    </strong>
                  </div>
                </div>

                {/* Visual 5-Stage Step Progress Bar */}
                <div className="py-2 overflow-x-auto">
                  <TrackingStepTimeline currentStatus={activeTrackingOrder.status} />
                </div>

                <div className="p-4 rounded-2xl bg-muted/40 text-xs space-y-2 border border-border">
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-1 font-semibold">
                    <span>Carrier / Courier Partner:</span>
                    <span className="text-foreground">DKN Express Courier</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-1">
                    <span>Shipping Address:</span>
                    <span className="text-muted-foreground">
                      {activeTrackingOrder.shippingAddress.street},{" "}
                      {activeTrackingOrder.shippingAddress.city}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No active orders to track.</p>
            )}
          </TabsContent>

          {/* TAB 3: Saved Wishlist */}
          <TabsContent value="wishlist" className="space-y-4">
            <h2 className="text-lg sm:text-xl font-display font-bold text-foreground">
              Your Saved Favorites
            </h2>
            {wishlistedProducts.length === 0 ? (
              <div className="text-center py-12 glass-card rounded-2xl p-8 border border-border">
                <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-sm text-muted-foreground">Your wishlist is currently empty.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {wishlistedProducts.map((prod) => (
                  <div
                    key={prod.id}
                    className="p-4 rounded-2xl bg-card border border-border flex gap-3 items-center justify-between"
                  >
                    <img
                      src={prod.images[0]}
                      alt=""
                      className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl object-cover bg-muted shrink-0"
                    />
                    <div className="flex-1 space-y-1">
                      <h4 className="font-semibold text-foreground text-xs line-clamp-1">
                        {prod.name}
                      </h4>
                      <p className="font-bold text-primary text-xs">₹{prod.price}</p>
                      <Button
                        size="sm"
                        onClick={() => {
                          store.addToCart({ product: prod, quantity: 1 });
                          toast.success(`Moved ${prod.name} to cart!`);
                        }}
                        className="h-7 text-[11px] px-2.5"
                      >
                        Move to Cart
                      </Button>
                    </div>
                    <button
                      onClick={() => store.toggleWishlist(prod.id)}
                      className="text-muted-foreground hover:text-destructive p-1"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          {/* TAB 4: Saved Addresses */}
          <TabsContent value="addresses" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg sm:text-xl font-display font-bold text-foreground">
                Address Book
              </h2>
              <Dialog open={isAddrModalOpen} onOpenChange={setIsAddrModalOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" className="gap-1.5 text-xs">
                    <Plus className="h-4 w-4" /> Add Address
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Add Delivery Address</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleAddAddress} className="space-y-3 mt-2 text-xs">
                    <div>
                      <label className="font-medium text-foreground block mb-1">Full Name</label>
                      <Input
                        value={newAddrName}
                        onChange={(e) => setNewAddrName(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label className="font-medium text-foreground block mb-1">
                        Street / House No.
                      </label>
                      <Input
                        value={newAddrStreet}
                        onChange={(e) => setNewAddrStreet(e.target.value)}
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="font-medium text-foreground block mb-1">City</label>
                        <Input
                          value={newAddrCity}
                          onChange={(e) => setNewAddrCity(e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <label className="font-medium text-foreground block mb-1">Pincode</label>
                        <Input
                          value={newAddrPincode}
                          onChange={(e) => setNewAddrPincode(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="font-medium text-foreground block mb-1">Phone Number</label>
                      <Input
                        value={newAddrPhone}
                        onChange={(e) => setNewAddrPhone(e.target.value)}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full">
                      Save Address
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {addresses.map((addr) => (
                <div
                  key={addr.id}
                  className="p-4 rounded-2xl bg-card border border-border space-y-2 text-xs"
                >
                  <div className="flex justify-between items-center">
                    <strong className="text-foreground text-sm">{addr.name}</strong>
                    {addr.isDefault && (
                      <Badge variant="secondary" className="text-[10px]">
                        Default
                      </Badge>
                    )}
                  </div>
                  <p className="text-muted-foreground">{addr.street}</p>
                  <p className="text-muted-foreground">
                    {addr.city}, {addr.state} - {addr.pincode}
                  </p>
                  <p className="text-muted-foreground font-mono">{addr.phone}</p>
                  <div className="flex gap-2 pt-2 border-t border-border/50">
                    {!addr.isDefault && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => store.setDefaultAddress(addr.id)}
                        className="h-7 text-[11px] px-2"
                      >
                        Set as Default
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => store.deleteAddress(addr.id)}
                      className="h-7 text-[11px] px-2 text-destructive"
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* TAB 5: Customized Orders */}
          <TabsContent value="custom" className="space-y-4">
            <h2 className="text-lg sm:text-xl font-display font-bold text-foreground">
              Custom Order Requests
            </h2>
            <div className="space-y-4">
              {customOrders.map((co) => (
                <div
                  key={co.id}
                  className="p-4 sm:p-5 rounded-2xl glass-card border border-border space-y-3"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <Badge variant="outline" className="text-xs mb-1">
                        {co.id}
                      </Badge>
                      <h3 className="font-bold text-foreground text-sm">{co.title}</h3>
                      <p className="text-xs text-muted-foreground">Requested on {co.date}</p>
                    </div>
                    <Badge className="bg-primary text-primary-foreground text-xs">
                      {co.status}
                    </Badge>
                  </div>

                  <p className="text-xs text-muted-foreground bg-muted/40 p-3 rounded-xl">
                    "{co.notes}"
                  </p>

                  <div className="flex flex-col sm:flex-row justify-between sm:items-center text-xs gap-1 pt-1">
                    <span className="text-muted-foreground">
                      Ribbon Shade: <strong className="text-foreground">{co.ribbonColor}</strong>
                    </span>
                    <span className="font-bold text-foreground">
                      Estimated Quote:{" "}
                      <span className="text-primary text-sm">₹{co.estimatedPrice}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: Order["status"] }) {
  const styles: Record<Order["status"], string> = {
    Placed: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    Crafting: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    Dispatched: "bg-purple-500/10 text-purple-600 border-purple-500/20",
    "Out for Delivery": "bg-indigo-500/10 text-indigo-600 border-indigo-500/20",
    Delivered: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
  };

  return (
    <Badge variant="outline" className={`text-[10px] font-semibold ${styles[status]}`}>
      {status}
    </Badge>
  );
}

function TrackingStepTimeline({ currentStatus }: { currentStatus: Order["status"] }) {
  const stages: Order["status"][] = [
    "Placed",
    "Crafting",
    "Dispatched",
    "Out for Delivery",
    "Delivered",
  ];
  const currentIndex = stages.indexOf(currentStatus);

  return (
    <div className="grid grid-cols-5 min-w-[320px] gap-2 text-center text-xs py-2">
      {stages.map((stg, idx) => {
        const isDone = idx <= currentIndex;
        const isCurrent = idx === currentIndex;
        return (
          <div key={stg} className="space-y-2 flex flex-col items-center">
            <div
              className={`w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm transition-all ${
                isDone
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-muted text-muted-foreground border border-border"
              } ${isCurrent ? "ring-4 ring-primary/20 scale-110" : ""}`}
            >
              {idx + 1}
            </div>
            <span
              className={`text-[10px] sm:text-[11px] font-medium leading-tight ${isDone ? "text-foreground" : "text-muted-foreground"}`}
            >
              {stg}
            </span>
          </div>
        );
      })}
    </div>
  );
}
