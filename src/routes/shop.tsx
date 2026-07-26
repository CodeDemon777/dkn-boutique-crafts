import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { useStore, Product } from "@/lib/store";
import {
  Search,
  SlidersHorizontal,
  X,
  Heart,
  Star,
  ShoppingBag,
  Check,
  RotateCcw,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Catalog — DKN" },
      {
        name: "description",
        content:
          "Filter and search handmade satin bouquets, hair accessories, chocolate flowers, and personalized DKN boutique gifts.",
      },
    ],
  }),
  component: ShopPage,
});

const CATEGORIES = [
  "Hair Accessories",
  "Bridal Bouquets",
  "Chocolate Bouquets",
  "Gift Hampers",
  "Greeting Cards",
  "Resin & Keychains",
];

const OCCASIONS = ["Wedding", "Birthday", "Anniversary", "Baby Shower", "Valentine", "Diwali"];

const COLORS = [
  { name: "Blush", hex: "#F4C2C2" },
  { name: "Gold", hex: "#D4AF37" },
  { name: "Ivory", hex: "#FFFDD0" },
  { name: "Peach", hex: "#FFDAB9" },
  { name: "Cocoa", hex: "#7B3F00" },
  { name: "Lavender", hex: "#E6E6FA" },
  { name: "Sage", hex: "#9CAF88" },
  { name: "Red", hex: "#C41E3A" },
];

const MATERIALS = [
  "Satin Ribbon",
  "Velvet",
  "Silk",
  "Resin",
  "Chocolate",
  "Dried Floral",
  "Cardstock",
];

const COLLECTIONS = [
  "Wedding Grace",
  "Celebration Delights",
  "Eternal Floral",
  "Artisanal Keepsakes",
];

function ShopPage() {
  const { products, wishlist, store } = useStore();

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [selectedCollections, setSelectedCollections] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
  const [onlyNew, setOnlyNew] = useState(false);
  const [onlyBestSellers, setOnlyBestSellers] = useState(false);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [sortBy, setSortBy] = useState<
    "featured" | "price-low" | "price-high" | "rating" | "newest"
  >("featured");

  const toggleArrayItem = (arr: string[], setArr: (val: string[]) => void, item: string) => {
    if (arr.includes(item)) {
      setArr(arr.filter((i) => i !== item));
    } else {
      setArr([...arr, item]);
    }
  };

  const clearAllFilters = () => {
    setSearchQuery("");
    setSelectedCategories([]);
    setSelectedOccasions([]);
    setSelectedColors([]);
    setSelectedMaterials([]);
    setSelectedCollections([]);
    setPriceRange([0, 5000]);
    setOnlyNew(false);
    setOnlyBestSellers(false);
    setOnlyInStock(false);
    setSortBy("featured");
  };

  const activeFilterCount =
    (searchQuery ? 1 : 0) +
    selectedCategories.length +
    selectedOccasions.length +
    selectedColors.length +
    selectedMaterials.length +
    selectedCollections.length +
    (priceRange[0] > 0 || priceRange[1] < 5000 ? 1 : 0) +
    (onlyNew ? 1 : 0) +
    (onlyBestSellers ? 1 : 0) +
    (onlyInStock ? 1 : 0);

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchesName = p.name.toLowerCase().includes(q);
          const matchesCat = p.category.toLowerCase().includes(q);
          const matchesDesc = p.description.toLowerCase().includes(q);
          if (!matchesName && !matchesCat && !matchesDesc) return false;
        }

        if (selectedCategories.length > 0 && !selectedCategories.includes(p.category)) return false;
        if (
          selectedOccasions.length > 0 &&
          !p.occasion.some((occ) => selectedOccasions.includes(occ))
        )
          return false;
        if (selectedColors.length > 0 && !p.color.some((col) => selectedColors.includes(col)))
          return false;
        if (
          selectedMaterials.length > 0 &&
          !p.material.some((mat) => selectedMaterials.includes(mat))
        )
          return false;
        if (selectedCollections.length > 0 && !selectedCollections.includes(p.collection))
          return false;
        if (p.price < priceRange[0] || p.price > priceRange[1]) return false;
        if (onlyNew && !p.isNew) return false;
        if (onlyBestSellers && !p.isBestSeller) return false;
        if (onlyInStock && !p.inStock) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-low") return a.price - b.price;
        if (sortBy === "price-high") return b.price - a.price;
        if (sortBy === "rating") return b.rating - a.rating;
        if (sortBy === "newest") return Number(b.isNew) - Number(a.isNew);
        return 0;
      });
  }, [
    products,
    searchQuery,
    selectedCategories,
    selectedOccasions,
    selectedColors,
    selectedMaterials,
    selectedCollections,
    priceRange,
    onlyNew,
    onlyBestSellers,
    onlyInStock,
    sortBy,
  ]);

  const FilterSidebarContent = (
    <div className="space-y-6 text-xs text-foreground/80">
      <div className="flex items-center justify-between pb-3 border-b border-border">
        <h3 className="font-semibold text-sm text-foreground flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-primary" />
          Filter DKN Catalog
        </h3>
        {activeFilterCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            className="text-xs text-primary hover:text-primary/80 h-7 px-2"
          >
            <RotateCcw className="h-3 w-3 mr-1" /> Reset ({activeFilterCount})
          </Button>
        )}
      </div>

      {/* Categories */}
      <div className="space-y-2">
        <label className="font-medium text-foreground text-xs block">Category</label>
        <div className="space-y-1.5">
          {CATEGORIES.map((cat) => (
            <label
              key={cat}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
            >
              <Checkbox
                checked={selectedCategories.includes(cat)}
                onCheckedChange={() =>
                  toggleArrayItem(selectedCategories, setSelectedCategories, cat)
                }
              />
              <span>{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Slider */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <label className="font-medium text-foreground text-xs">Price Range</label>
          <span className="text-xs font-semibold text-primary">
            ₹{priceRange[0]} – ₹{priceRange[1]}
          </span>
        </div>
        <Slider
          value={[priceRange[0], priceRange[1]]}
          min={0}
          max={5000}
          step={100}
          onValueChange={(val) => setPriceRange([val[0], val[1]])}
          className="my-1"
        />
      </div>

      {/* Occasion */}
      <div className="space-y-2">
        <label className="font-medium text-foreground text-xs block">Occasion</label>
        <div className="grid grid-cols-2 gap-1.5">
          {OCCASIONS.map((occ) => {
            const isSel = selectedOccasions.includes(occ);
            return (
              <button
                key={occ}
                onClick={() => toggleArrayItem(selectedOccasions, setSelectedOccasions, occ)}
                className={`text-[11px] px-2.5 py-1.5 rounded-xl border text-left transition-all ${
                  isSel
                    ? "bg-primary text-primary-foreground border-primary font-medium"
                    : "bg-background hover:bg-muted text-muted-foreground border-border"
                }`}
              >
                {occ}
              </button>
            );
          })}
        </div>
      </div>

      {/* Color Swatches */}
      <div className="space-y-2">
        <label className="font-medium text-foreground text-xs block">Color Shades</label>
        <div className="flex flex-wrap gap-2">
          {COLORS.map((col) => {
            const isSel = selectedColors.includes(col.name);
            return (
              <button
                key={col.name}
                onClick={() => toggleArrayItem(selectedColors, setSelectedColors, col.name)}
                title={col.name}
                className={`w-6 h-6 rounded-full border border-border relative flex items-center justify-center transition-transform hover:scale-110 ${
                  isSel ? "ring-2 ring-primary ring-offset-1 border-primary" : ""
                }`}
                style={{ backgroundColor: col.hex }}
              >
                {isSel && (
                  <Check
                    className={`h-3 w-3 ${["Ivory", "Peach", "Blush"].includes(col.name) ? "text-foreground" : "text-white"}`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Material */}
      <div className="space-y-2">
        <label className="font-medium text-foreground text-xs block">Material</label>
        <div className="space-y-1.5">
          {MATERIALS.map((mat) => (
            <label
              key={mat}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <Checkbox
                checked={selectedMaterials.includes(mat)}
                onCheckedChange={() =>
                  toggleArrayItem(selectedMaterials, setSelectedMaterials, mat)
                }
              />
              <span>{mat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Quick Toggles */}
      <div className="space-y-2 pt-3 border-t border-border">
        <label className="font-medium text-foreground text-xs block">Quick Toggles</label>
        <div className="space-y-1.5">
          <label className="flex items-center gap-2 cursor-pointer text-muted-foreground hover:text-foreground">
            <Checkbox checked={onlyNew} onCheckedChange={(c) => setOnlyNew(!!c)} />
            <span>New Arrivals</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer text-muted-foreground hover:text-foreground">
            <Checkbox checked={onlyBestSellers} onCheckedChange={(c) => setOnlyBestSellers(!!c)} />
            <span>Best Sellers</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer text-muted-foreground hover:text-foreground">
            <Checkbox checked={onlyInStock} onCheckedChange={(c) => setOnlyInStock(!!c)} />
            <span>In Stock Only</span>
          </label>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header Banner */}
      <div className="border-b border-border py-8 px-4 bg-gradient-boutique">
        <div className="max-w-7xl mx-auto text-center space-y-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            DKN Storefront
          </span>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">
            DKN Handcrafted Collection
          </h1>
          <p className="text-muted-foreground max-w-md mx-auto text-xs">
            Filter by ribbon shades, materials, occasions, or prices to find your bespoke DKN floral
            arrangement.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
        {/* Search & Sort Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 pb-4 border-b border-border">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search DKN crafts, colors, cards..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-8 h-9 text-xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between w-full sm:w-auto gap-3">
            {/* Mobile Filter Button */}
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2 h-9 text-xs">
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[280px] overflow-y-auto">
                  <SheetHeader className="mb-4 text-left">
                    <SheetTitle className="text-base font-bold">Filter Catalog</SheetTitle>
                  </SheetHeader>
                  {FilterSidebarContent}
                </SheetContent>
              </Sheet>
            </div>

            <span className="text-xs text-muted-foreground font-medium">
              <strong className="text-foreground">{filteredProducts.length}</strong> items
            </span>

            <Select
              value={sortBy}
              onValueChange={(val: "featured" | "price-low" | "price-high" | "rating" | "newest") =>
                setSortBy(val)
              }
            >
              <SelectTrigger className="w-[150px] h-9 text-xs">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="newest">Newest Arrivals</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Active Filter Chips */}
        {activeFilterCount > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="text-[11px] text-muted-foreground font-medium mr-1">Active:</span>
            {searchQuery && (
              <Badge variant="secondary" className="gap-1 text-[11px] font-normal">
                "{searchQuery}"{" "}
                <X className="h-3 w-3 cursor-pointer" onClick={() => setSearchQuery("")} />
              </Badge>
            )}
            {selectedCategories.map((cat) => (
              <Badge key={cat} variant="secondary" className="gap-1 text-[11px] font-normal">
                {cat}{" "}
                <X
                  className="h-3 w-3 cursor-pointer"
                  onClick={() => toggleArrayItem(selectedCategories, setSelectedCategories, cat)}
                />
              </Badge>
            ))}
            {selectedOccasions.map((occ) => (
              <Badge key={occ} variant="secondary" className="gap-1 text-[11px] font-normal">
                {occ}{" "}
                <X
                  className="h-3 w-3 cursor-pointer"
                  onClick={() => toggleArrayItem(selectedOccasions, setSelectedOccasions, occ)}
                />
              </Badge>
            ))}
            {selectedColors.map((col) => (
              <Badge key={col} variant="secondary" className="gap-1 text-[11px] font-normal">
                {col}{" "}
                <X
                  className="h-3 w-3 cursor-pointer"
                  onClick={() => toggleArrayItem(selectedColors, setSelectedColors, col)}
                />
              </Badge>
            ))}
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAllFilters}
              className="text-[11px] text-primary h-6 px-2"
            >
              Clear All
            </Button>
          </div>
        )}

        {/* Grid & Sidebar Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden md:block md:col-span-1">
            <div className="sticky top-20 bg-card p-5 rounded-2xl border border-border/80 shadow-xs">
              {FilterSidebarContent}
            </div>
          </aside>

          {/* Product Grid */}
          <main className="md:col-span-3">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-16 bg-card rounded-2xl border border-border p-8">
                <Sparkles className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                <h3 className="text-base font-semibold text-foreground mb-1">
                  No DKN items match your filter criteria
                </h3>
                <p className="text-xs text-muted-foreground max-w-sm mx-auto mb-5">
                  Try broadening your price range or clearing selected colors and categories.
                </p>
                <Button onClick={clearAllFilters} variant="outline" size="sm">
                  Reset All Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    wishlist={wishlist}
                    store={store}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

function ProductCard({
  product,
  wishlist,
  store,
}: {
  product: Product;
  wishlist: string[];
  store: ReturnType<typeof useStore>;
}) {
  const isWishlisted = wishlist.includes(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    store.addToCart({
      product,
      quantity: 1,
      selectedColor: product.options.colors?.[0] || product.color[0],
      selectedSize: product.options.sizes?.[0] || "Standard",
    });
    toast.success(`Added ${product.name} to cart!`);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    store.toggleWishlist(product.id);
    toast(isWishlisted ? "Removed from wishlist" : "Saved to wishlist");
  };

  return (
    <div className="group relative bg-card rounded-2xl border border-border/80 overflow-hidden shadow-soft hover:shadow-boutique transition-all duration-300 flex flex-col justify-between">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Badge Overlay */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
          {product.badge && (
            <Badge className="bg-primary text-primary-foreground text-[10px] font-semibold px-2 py-0.5 shadow-xs">
              {product.badge}
            </Badge>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/85 backdrop-blur-md flex items-center justify-center text-foreground hover:text-primary transition-colors shadow-xs z-10"
        >
          <Heart className={`h-3.5 w-3.5 ${isWishlisted ? "fill-primary text-primary" : ""}`} />
        </button>
      </div>

      {/* Card Details */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between text-[11px] text-muted-foreground mb-1">
            <span>{product.category}</span>
            <div className="flex items-center text-amber-500 font-medium">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400 mr-0.5" />
              <span>{product.rating}</span>
            </div>
          </div>

          <Link
            to="/product/$productId"
            params={{ productId: product.id }}
            className="group-hover:text-primary transition-colors"
          >
            <h3 className="font-semibold text-foreground text-xs sm:text-sm line-clamp-1">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border/50">
          <div className="flex items-baseline gap-1.5">
            <span className="font-bold text-foreground text-sm sm:text-base">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-[11px] text-muted-foreground line-through">
                ₹{product.originalPrice}
              </span>
            )}
          </div>

          <Button
            size="sm"
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="rounded-xl px-3 h-8 text-xs font-medium gap-1"
          >
            <ShoppingBag className="h-3.5 w-3.5" /> Add
          </Button>
        </div>
      </div>
    </div>
  );
}
