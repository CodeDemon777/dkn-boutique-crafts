import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useStore, Product, Coupon, Order } from "@/lib/store";
import {
  DollarSign,
  ShoppingBag,
  AlertTriangle,
  Package,
  Users,
  Plus,
  Trash2,
  Edit3,
  TrendingUp,
  BarChart3,
  PieChart as PieChartIcon,
  Tag,
  CheckCircle2,
  Search,
  Filter,
  RefreshCw,
  Sparkles,
  SlidersHorizontal,
  ArrowUpRight,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
} from "recharts";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Portal & Operations — DKN" },
      {
        name: "description",
        content:
          "DKN store analytics, revenue charts, low-stock alerts, catalog CRUD management, and coupon administration.",
      },
    ],
  }),
  component: AdminDashboardPage,
});

function AdminDashboardPage() {
  const { products, orders, coupons, store } = useStore();

  // Low stock products filter (stock <= 5)
  const lowStockProducts = products.filter((p) => p.stockCount <= 5);

  // Metrics
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const totalOrders = orders.length;
  const activeProductsCount = products.length;

  // Add Product Modal State
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [prodName, setProdName] = useState("");
  const [prodPrice, setProdPrice] = useState("1499");
  const [prodCategory, setProdCategory] = useState("Bridal Bouquets");
  const [prodStock, setProdStock] = useState("10");
  const [prodImage, setProdImage] = useState(
    "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=800&q=80",
  );
  const [prodDesc, setProdDesc] = useState(
    "Handcrafted satin ribbon bouquet made by master DKN artisans.",
  );

  // Edit Product Modal State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editOriginalPrice, setEditOriginalPrice] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [editStock, setEditStock] = useState("");
  const [editImage, setEditImage] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const [editBadge, setEditBadge] = useState("");

  // Add Coupon Modal State
  const [isAddCouponOpen, setIsAddCouponOpen] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [couponVal, setCouponVal] = useState("200");
  const [couponMin, setCouponMin] = useState("1000");

  // Restock Modal State
  const [restockProduct, setRestockProduct] = useState<Product | null>(null);
  const [restockQty, setRestockQty] = useState("10");

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    store.addProduct({
      name: prodName,
      price: Number(prodPrice),
      originalPrice: Number(prodPrice) + 300,
      category: prodCategory,
      occasion: ["Wedding", "Birthday"],
      color: ["Blush", "Ivory"],
      material: ["Satin Ribbon"],
      collection: "Wedding Grace",
      isNew: true,
      isBestSeller: false,
      inStock: true,
      stockCount: Number(prodStock),
      rating: 5.0,
      reviewsCount: 0,
      images: [prodImage],
      description: prodDesc,
      features: ["100% Handmade", "Includes DKN gift box"],
      options: { colors: ["Blush", "Ivory"], sizes: ["Standard"] },
      badge: "New Arrival",
    });
    toast.success(`Product '${prodName}' added to DKN store catalog!`);
    setIsAddProductOpen(false);
    setProdName("");
  };

  const handleOpenEditProduct = (prod: Product) => {
    setEditingProduct(prod);
    setEditName(prod.name);
    setEditPrice(String(prod.price));
    setEditOriginalPrice(String(prod.originalPrice || prod.price + 300));
    setEditCategory(prod.category);
    setEditStock(String(prod.stockCount));
    setEditImage(prod.images[0] || "");
    setEditDesc(prod.description);
    setEditBadge(prod.badge || "");
  };

  const handleSaveProductEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    store.updateProduct(editingProduct.id, {
      name: editName,
      price: Number(editPrice),
      originalPrice: Number(editOriginalPrice) || null,
      category: editCategory,
      stockCount: Number(editStock),
      inStock: Number(editStock) > 0,
      images: [editImage],
      description: editDesc,
      badge: editBadge.trim() || null,
    });

    toast.success(`Updated ${editName} successfully!`);
    setEditingProduct(null);
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    store.addCoupon({
      code: couponCode.toUpperCase(),
      type: "fixed",
      value: Number(couponVal),
      minSpend: Number(couponMin),
      isActive: true,
      usageCount: 0,
      expiryDate: "2026-12-31",
    });
    toast.success(`Coupon code '${couponCode}' created!`);
    setIsAddCouponOpen(false);
    setCouponCode("");
  };

  const handleRestockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (restockProduct) {
      store.restockProduct(restockProduct.id, Number(restockQty));
      toast.success(`Restocked ${restockProduct.name} by +${restockQty} units!`);
      setRestockProduct(null);
    }
  };

  // Recharts Chart Data Calculations
  const revenueChartData = [
    { month: "Jan", revenue: 42000, orders: 28 },
    { month: "Feb", revenue: 58000, orders: 39 },
    { month: "Mar", revenue: 51000, orders: 34 },
    { month: "Apr", revenue: 74000, orders: 48 },
    { month: "May", revenue: 89000, orders: 62 },
    { month: "Jun", revenue: 95000, orders: 71 },
    { month: "Jul", revenue: totalRevenue + 120000, orders: totalOrders + 85 },
  ];

  const categoryPieData = [
    { name: "Bridal Bouquets", value: 45, color: "#D96C8B" },
    { name: "Hair Accessories", value: 25, color: "#C8B6E2" },
    { name: "Chocolate Bouquets", value: 18, color: "#D4AF37" },
    { name: "Gift Hampers", value: 12, color: "#9CAF88" },
  ];

  const topSellingBarData = products.slice(0, 5).map((p) => ({
    name: p.name.length > 12 ? p.name.slice(0, 12) + "..." : p.name,
    sales: p.reviewsCount * 3 + Math.floor(Math.random() * 20),
    revenue: p.price * 15,
  }));

  return (
    <div className="min-h-screen bg-background">
      {/* Admin Header */}
      <div className="bg-gradient-boutique border-b border-border py-6 md:py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge className="bg-primary text-primary-foreground text-xs font-semibold">
                👑 DKN Admin Portal
              </Badge>
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-foreground">
              Admin Control Center & Analytics
            </h1>
            <p className="text-xs text-muted-foreground">
              Create, Edit & Restock Products, Manage Orders, and View Financial Metrics.
            </p>
          </div>

          <div className="flex gap-2">
            <Link to="/shop">
              <Button variant="outline" size="sm" className="gap-1.5 text-xs font-semibold">
                View Live Storefront <ArrowUpRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 md:py-8 space-y-8">
        {/* Top 5 Metrics Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          <div className="p-4 sm:p-5 rounded-2xl glass-card border border-border space-y-1">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider">
                Total Revenue
              </span>
              <DollarSign className="h-4 w-4 text-primary shrink-0" />
            </div>
            <p className="text-xl sm:text-2xl font-bold text-foreground">
              ₹{totalRevenue.toLocaleString()}
            </p>
            <p className="text-[10px] sm:text-[11px] text-emerald-600 font-medium flex items-center gap-0.5">
              <TrendingUp className="h-3 w-3" /> +18.4% growth
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl glass-card border border-border space-y-1">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider">
                Total Orders
              </span>
              <ShoppingBag className="h-4 w-4 text-primary shrink-0" />
            </div>
            <p className="text-xl sm:text-2xl font-bold text-foreground">{totalOrders}</p>
            <p className="text-[10px] sm:text-[11px] text-muted-foreground">Across all regions</p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl glass-card border border-border space-y-1">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider">
                Low Stock Alerts
              </span>
              <AlertTriangle
                className={`h-4 w-4 ${lowStockProducts.length > 0 ? "text-amber-500 animate-pulse" : "text-emerald-500"} shrink-0`}
              />
            </div>
            <p className="text-xl sm:text-2xl font-bold text-foreground">
              {lowStockProducts.length}
            </p>
            <p className="text-[10px] sm:text-[11px] text-amber-600 font-medium">
              Items ≤ 5 stock count
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl glass-card border border-border space-y-1">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider">
                Active Crafts
              </span>
              <Package className="h-4 w-4 text-primary shrink-0" />
            </div>
            <p className="text-xl sm:text-2xl font-bold text-foreground">{activeProductsCount}</p>
            <p className="text-[10px] sm:text-[11px] text-muted-foreground">In active catalog</p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl glass-card border border-border space-y-1 col-span-2 sm:col-span-1">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider">
                Coupons Active
              </span>
              <Tag className="h-4 w-4 text-primary shrink-0" />
            </div>
            <p className="text-xl sm:text-2xl font-bold text-foreground">
              {coupons.filter((c) => c.isActive).length}
            </p>
            <p className="text-[10px] sm:text-[11px] text-muted-foreground">
              {coupons.length} total codes
            </p>
          </div>
        </div>

        {/* Low Stock Alert Center Banner */}
        {lowStockProducts.length > 0 && (
          <div className="p-4 sm:p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-amber-700 font-semibold text-xs sm:text-sm">
                <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5 text-amber-600 shrink-0" />
                <span>
                  Low Stock Warning! {lowStockProducts.length} items require immediate restocking.
                </span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {lowStockProducts.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between gap-3 bg-background/80 p-2.5 rounded-xl border border-amber-500/20 text-xs flex-1 min-w-[220px]"
                >
                  <span className="font-semibold text-foreground truncate max-w-[140px]">
                    {p.name}
                  </span>
                  <div className="flex items-center gap-2">
                    <Badge variant="destructive" className="text-[10px]">
                      {p.stockCount} Left
                    </Badge>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setRestockProduct(p)}
                      className="h-7 text-[11px] px-2 font-semibold"
                    >
                      + Restock
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Dashboard Tabs */}
        <Tabs defaultValue="products" className="space-y-6">
          <div className="overflow-x-auto pb-1 scrollbar-none">
            <TabsList className="flex w-max min-w-full bg-muted/50 p-1 rounded-2xl h-auto gap-1">
              <TabsTrigger
                value="products"
                className="gap-2 text-xs font-semibold py-2.5 px-3 shrink-0"
              >
                <Package className="h-3.5 w-3.5" /> Product Management & Editor ({products.length})
              </TabsTrigger>
              <TabsTrigger
                value="analytics"
                className="gap-2 text-xs font-semibold py-2.5 px-3 shrink-0"
              >
                <BarChart3 className="h-3.5 w-3.5" /> Revenue & Charts
              </TabsTrigger>
              <TabsTrigger
                value="coupons"
                className="gap-2 text-xs font-semibold py-2.5 px-3 shrink-0"
              >
                <Tag className="h-3.5 w-3.5" /> Coupon Vouchers ({coupons.length})
              </TabsTrigger>
              <TabsTrigger
                value="orders"
                className="gap-2 text-xs font-semibold py-2.5 px-3 shrink-0"
              >
                <ShoppingBag className="h-3.5 w-3.5" /> Order Fulfillment ({orders.length})
              </TabsTrigger>
            </TabsList>
          </div>

          {/* TAB 1: Product Catalog CRUD with EDIT Product capabilities */}
          <TabsContent value="products" className="space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-lg sm:text-xl font-display font-bold text-foreground">
                  Products & Inventory Editor
                </h2>
                <p className="text-xs text-muted-foreground">
                  Create new products or click "Edit" to modify price, stock, images & details.
                </p>
              </div>

              <Dialog open={isAddProductOpen} onOpenChange={setIsAddProductOpen}>
                <DialogTrigger asChild>
                  <Button className="gap-2 text-xs font-semibold w-full sm:w-auto">
                    <Plus className="h-4 w-4" /> Add New Craft Product
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Add New Product to Catalog</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleCreateProduct} className="space-y-3 text-xs mt-2">
                    <div>
                      <label className="font-semibold block mb-1">Product Title</label>
                      <Input
                        value={prodName}
                        onChange={(e) => setProdName(e.target.value)}
                        required
                        placeholder="e.g. Royal Gold Satin Posy"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="font-semibold block mb-1">Price (₹)</label>
                        <Input
                          type="number"
                          value={prodPrice}
                          onChange={(e) => setProdPrice(e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <label className="font-semibold block mb-1">Initial Stock</label>
                        <Input
                          type="number"
                          value={prodStock}
                          onChange={(e) => setProdStock(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">Category</label>
                      <Select value={prodCategory} onValueChange={setProdCategory}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Bridal Bouquets">Bridal Bouquets</SelectItem>
                          <SelectItem value="Hair Accessories">Hair Accessories</SelectItem>
                          <SelectItem value="Chocolate Bouquets">Chocolate Bouquets</SelectItem>
                          <SelectItem value="Gift Hampers">Gift Hampers</SelectItem>
                          <SelectItem value="Greeting Cards">Greeting Cards</SelectItem>
                          <SelectItem value="Resin & Keychains">Resin & Keychains</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">Image URL</label>
                      <Input
                        value={prodImage}
                        onChange={(e) => setProdImage(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">Description</label>
                      <Textarea
                        value={prodDesc}
                        onChange={(e) => setProdDesc(e.target.value)}
                        rows={2}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full font-bold">
                      Create Product
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            {/* Products Data Table */}
            <div className="rounded-2xl border border-border bg-card overflow-x-auto">
              <table className="w-full text-xs text-left min-w-[700px]">
                <thead className="bg-muted/50 text-muted-foreground uppercase text-[10px] font-semibold border-b border-border">
                  <tr>
                    <th className="py-3 px-4">Craft Product</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Price</th>
                    <th className="py-3 px-4">Stock</th>
                    <th className="py-3 px-4">Badge</th>
                    <th className="py-3 px-4 text-right">Admin Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-muted/20">
                      <td className="py-3 px-4 font-semibold text-foreground flex items-center gap-3">
                        <img
                          src={p.images[0]}
                          alt=""
                          className="w-10 h-10 rounded-lg object-cover bg-muted shrink-0"
                        />
                        <div>
                          <p className="line-clamp-1">{p.name}</p>
                          <span className="text-[10px] text-muted-foreground">{p.id}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">{p.category}</td>
                      <td className="py-3 px-4 font-bold text-foreground">₹{p.price}</td>
                      <td className="py-3 px-4">
                        {p.stockCount <= 5 ? (
                          <Badge variant="destructive" className="text-[10px]">
                            {p.stockCount} Low
                          </Badge>
                        ) : (
                          <span className="text-emerald-600 font-semibold">
                            {p.stockCount} in stock
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">
                        {p.badge ? (
                          <Badge variant="outline" className="text-[10px]">
                            {p.badge}
                          </Badge>
                        ) : (
                          "-"
                        )}
                      </td>
                      <td className="py-3 px-4 text-right space-x-1">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleOpenEditProduct(p)}
                          className="h-7 text-[11px] px-2 font-medium gap-1 text-primary border-primary/30"
                        >
                          <Edit3 className="h-3 w-3" /> Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setRestockProduct(p)}
                          className="h-7 text-[11px] px-2"
                        >
                          Restock
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => store.deleteProduct(p.id)}
                          className="h-7 text-[11px] px-2 text-destructive"
                        >
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>

          {/* TAB 2: Analytics Charts */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Monthly Revenue Chart */}
              <div className="lg:col-span-2 p-4 sm:p-6 rounded-3xl glass-card border border-border space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-display font-bold text-foreground text-base sm:text-lg">
                      Revenue Growth & Order Trends
                    </h3>
                    <p className="text-xs text-muted-foreground">Monthly sales breakdown in INR</p>
                  </div>
                  <Badge variant="outline" className="text-xs font-medium">
                    Monthly
                  </Badge>
                </div>
                <div className="h-56 sm:h-72 w-full pt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueChartData}>
                      <defs>
                        <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#D96C8B" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#D96C8B" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                      <XAxis
                        dataKey="month"
                        tickLine={false}
                        axisLine={false}
                        tick={{ fontSize: 11 }}
                      />
                      <YAxis
                        tickLine={false}
                        axisLine={false}
                        tick={{ fontSize: 11 }}
                        tickFormatter={(v) => `₹${v / 1000}k`}
                      />
                      <Tooltip
                        formatter={(value: number | string | Array<number | string>) => [
                          `₹${Number(value).toLocaleString()}`,
                          "Revenue",
                        ]}
                      />
                      <Area
                        type="monotone"
                        dataKey="revenue"
                        stroke="#D96C8B"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorRev)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Category Sales Share Pie Chart */}
              <div className="p-4 sm:p-6 rounded-3xl glass-card border border-border space-y-4">
                <div>
                  <h3 className="font-display font-bold text-foreground text-base sm:text-lg">
                    Category Sales Share
                  </h3>
                  <p className="text-xs text-muted-foreground">Distribution by product line</p>
                </div>
                <div className="h-48 sm:h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryPieData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={65}
                        label
                      >
                        {categoryPieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-1 text-xs">
                  {categoryPieData.map((item) => (
                    <div
                      key={item.name}
                      className="flex justify-between items-center text-muted-foreground"
                    >
                      <span className="flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="truncate">{item.name}</span>
                      </span>
                      <strong className="text-foreground shrink-0">{item.value}%</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Top Products Bar Chart */}
            <div className="p-4 sm:p-6 rounded-3xl glass-card border border-border space-y-4">
              <div>
                <h3 className="font-display font-bold text-foreground text-base sm:text-lg">
                  Top Performing Crafts
                </h3>
                <p className="text-xs text-muted-foreground">Highest volume items</p>
              </div>
              <div className="h-56 sm:h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={topSellingBarData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="sales" fill="#C8B6E2" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </TabsContent>

          {/* TAB 3: Coupon Vouchers Management */}
          <TabsContent value="coupons" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg sm:text-xl font-display font-bold text-foreground">
                Store Coupon Codes
              </h2>
              <Dialog open={isAddCouponOpen} onOpenChange={setIsAddCouponOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" className="gap-1.5 text-xs">
                    <Plus className="h-4 w-4" /> Create Coupon
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Create Discount Voucher</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleCreateCoupon} className="space-y-3 text-xs mt-2">
                    <div>
                      <label className="font-semibold block mb-1">Coupon Code</label>
                      <Input
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        placeholder="e.g. FESTIVE25"
                        required
                        className="uppercase"
                      />
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">Discount Amount (Fixed ₹)</label>
                      <Input
                        type="number"
                        value={couponVal}
                        onChange={(e) => setCouponVal(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">Min Spend Required (₹)</label>
                      <Input
                        type="number"
                        value={couponMin}
                        onChange={(e) => setCouponMin(e.target.value)}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full">
                      Save Coupon
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {coupons.map((c) => (
                <div
                  key={c.code}
                  className="p-4 rounded-2xl bg-card border border-border space-y-2"
                >
                  <div className="flex justify-between items-center">
                    <strong className="text-primary font-mono text-base">{c.code}</strong>
                    <Badge
                      variant={c.isActive ? "secondary" : "outline"}
                      className={c.isActive ? "bg-emerald-500/10 text-emerald-600" : ""}
                    >
                      {c.isActive ? "Active" : "Disabled"}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Discount:{" "}
                    <strong className="text-foreground">
                      {c.type === "percent" ? `${c.value}% OFF` : `₹${c.value} OFF`}
                    </strong>
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Min Order: ₹{c.minSpend} • Used {c.usageCount} times
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => store.toggleCouponActive(c.code)}
                    className="w-full text-xs h-8"
                  >
                    {c.isActive ? "Disable Voucher" : "Enable Voucher"}
                  </Button>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* TAB 4: Customer Orders & Fulfillment */}
          <TabsContent value="orders" className="space-y-4">
            <h2 className="text-lg sm:text-xl font-display font-bold text-foreground">
              Order Fulfillment Center
            </h2>
            <div className="space-y-4">
              {orders.map((ord) => (
                <div
                  key={ord.id}
                  className="p-4 sm:p-5 rounded-2xl bg-card border border-border space-y-3 text-xs"
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-border/60 pb-3">
                    <div>
                      <strong className="text-foreground text-sm">{ord.id}</strong>
                      <span className="text-muted-foreground block sm:inline sm:ml-2">
                        Customer: {ord.customerName} ({ord.customerEmail})
                      </span>
                    </div>
                    <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-2">
                      <span className="font-bold text-primary text-sm">₹{ord.total}</span>
                      <Select
                        value={ord.status}
                        onValueChange={(
                          val:
                            "Placed" | "Crafting" | "Dispatched" | "Out for Delivery" | "Delivered",
                        ) => store.updateOrderStatus(ord.id, val)}
                      >
                        <SelectTrigger className="w-32 sm:w-36 h-8 text-xs font-semibold">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Placed">Placed</SelectItem>
                          <SelectItem value="Crafting">Crafting</SelectItem>
                          <SelectItem value="Dispatched">Dispatched</SelectItem>
                          <SelectItem value="Out for Delivery">Out for Delivery</SelectItem>
                          <SelectItem value="Delivered">Delivered</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <p className="text-muted-foreground">
                    Address: {ord.shippingAddress.street}, {ord.shippingAddress.city} -{" "}
                    {ord.shippingAddress.pincode}
                  </p>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* EDIT PRODUCT DIALOG */}
      {editingProduct && (
        <Dialog open={!!editingProduct} onOpenChange={() => setEditingProduct(null)}>
          <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-base font-bold">
                <Edit3 className="h-4 w-4 text-primary" /> Edit Product: {editingProduct.name}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSaveProductEdit} className="space-y-3 text-xs mt-2">
              <div>
                <label className="font-semibold block mb-1">Product Title</label>
                <Input value={editName} onChange={(e) => setEditName(e.target.value)} required />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-semibold block mb-1">Price (₹)</label>
                  <Input
                    type="number"
                    value={editPrice}
                    onChange={(e) => setEditPrice(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="font-semibold block mb-1">Original Price (₹)</label>
                  <Input
                    type="number"
                    value={editOriginalPrice}
                    onChange={(e) => setEditOriginalPrice(e.target.value)}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-semibold block mb-1">Category</label>
                  <Select value={editCategory} onValueChange={setEditCategory}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Bridal Bouquets">Bridal Bouquets</SelectItem>
                      <SelectItem value="Hair Accessories">Hair Accessories</SelectItem>
                      <SelectItem value="Chocolate Bouquets">Chocolate Bouquets</SelectItem>
                      <SelectItem value="Gift Hampers">Gift Hampers</SelectItem>
                      <SelectItem value="Greeting Cards">Greeting Cards</SelectItem>
                      <SelectItem value="Resin & Keychains">Resin & Keychains</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="font-semibold block mb-1">Stock Count</label>
                  <Input
                    type="number"
                    value={editStock}
                    onChange={(e) => setEditStock(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div>
                <label className="font-semibold block mb-1">Badge Tag</label>
                <Input
                  value={editBadge}
                  onChange={(e) => setEditBadge(e.target.value)}
                  placeholder="e.g. Best Seller, New Arrival, Limited"
                />
              </div>
              <div>
                <label className="font-semibold block mb-1">Main Image URL</label>
                <Input value={editImage} onChange={(e) => setEditImage(e.target.value)} required />
              </div>
              <div>
                <label className="font-semibold block mb-1">Product Description</label>
                <Textarea
                  value={editDesc}
                  onChange={(e) => setEditDesc(e.target.value)}
                  rows={3}
                  required
                />
              </div>

              <div className="flex gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setEditingProduct(null)}
                  className="w-1/2"
                >
                  Cancel
                </Button>
                <Button type="submit" className="w-1/2 font-bold shadow-boutique">
                  Save Changes
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      )}

      {/* Restock Dialog */}
      {restockProduct && (
        <Dialog open={!!restockProduct} onOpenChange={() => setRestockProduct(null)}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Restock Inventory: {restockProduct.name}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleRestockSubmit} className="space-y-4 mt-2 text-xs">
              <p className="text-muted-foreground">
                Current Stock: <strong>{restockProduct.stockCount}</strong> units
              </p>
              <div>
                <label className="font-semibold block mb-1">Add Stock Count (+ units)</label>
                <Input
                  type="number"
                  value={restockQty}
                  onChange={(e) => setRestockQty(e.target.value)}
                  required
                  min={1}
                />
              </div>
              <Button type="submit" className="w-full font-bold">
                Update Inventory
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
