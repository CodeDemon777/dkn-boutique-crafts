import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useStore, Product, Review } from "@/lib/store";
import {
  Star,
  Heart,
  ShoppingBag,
  Truck,
  ShieldCheck,
  RotateCcw,
  Sparkles,
  Check,
  ZoomIn,
  MessageSquarePlus,
  Share2,
  X,
  Ribbon,
  PackageCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";

export const Route = createFileRoute("/product/$productId")({
  head: ({ params }) => ({
    meta: [
      { title: `Boutique Product Detail — Bloom & Bow` },
      {
        name: "description",
        content: "Handcrafted boutique bouquets, hair accessories and custom gift packages.",
      },
    ],
  }),
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const { productId } = Route.useParams();
  const navigate = useNavigate();
  const { products, wishlist, reviews, store } = useStore();

  const product = products.find((p) => p.id === productId) || products[0];
  const prodReviews = reviews.filter((r) => r.productId === product.id);
  const isWishlisted = wishlist.includes(product.id);

  // Gallery state & image zoom
  const [selectedImage, setSelectedImage] = useState(product.images[0] || "");
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0, show: false });
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Swatches & Customization
  const [selectedColor, setSelectedColor] = useState(
    product.options.colors?.[0] || product.color[0] || "Default",
  );
  const [selectedSize, setSelectedSize] = useState(product.options.sizes?.[0] || "Standard");
  const [personalizationMessage, setPersonalizationMessage] = useState("");
  const [quantity, setQuantity] = useState(1);

  // Write Review Modal
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [newRating, setNewRating] = useState(5);
  const [newTitle, setNewTitle] = useState("");
  const [newComment, setNewComment] = useState("");
  const [newAuthor, setNewAuthor] = useState("");

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y, show: true });
  };

  const handleMouseLeave = () => {
    setZoomPos((prev) => ({ ...prev, show: false }));
  };

  const handleAddToCart = () => {
    store.addToCart({
      product,
      quantity,
      selectedColor,
      selectedSize,
      personalization: personalizationMessage,
    });
    toast.success(`Added ${quantity}x ${product.name} to cart!`, {
      description: `Color: ${selectedColor} • Variant: ${selectedSize}`,
    });
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate({ to: "/cart" });
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newComment.trim() || !newAuthor.trim()) {
      toast.error("Please fill in all review fields.");
      return;
    }

    store.addReview({
      productId: product.id,
      author: newAuthor,
      rating: newRating,
      title: newTitle,
      comment: newComment,
      verified: true,
    });

    toast.success("Thank you for your review!");
    setIsReviewModalOpen(false);
    setNewTitle("");
    setNewComment("");
    setNewAuthor("");
  };

  const relatedProducts = products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.category === product.category || p.collection === product.collection),
    )
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="border-b border-border py-3 px-4 bg-card/60">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-foreground transition-colors">
            Shop
          </Link>
          <span>/</span>
          <span className="text-foreground font-medium truncate">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
        {/* Top Product Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Gallery Column */}
          <div className="space-y-3">
            {/* Main Interactive Zoom Canvas */}
            <div
              className="relative aspect-square rounded-2xl overflow-hidden bg-muted border border-border cursor-zoom-in group shadow-soft"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onClick={() => setIsLightboxOpen(true)}
            >
              <img
                src={selectedImage || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />

              {/* Lens Magnifier Zoom Overlay */}
              {zoomPos.show && (
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-150"
                  style={{
                    backgroundImage: `url(${selectedImage || product.images[0]})`,
                    backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
                    backgroundSize: "220%",
                  }}
                />
              )}

              {/* Zoom Prompt Badge */}
              <div className="absolute bottom-3 right-3 bg-black/60 text-white text-[11px] px-3 py-1 rounded-full backdrop-blur-md flex items-center gap-1.5 pointer-events-none">
                <ZoomIn className="h-3 w-3" /> Hover to Zoom • Lightbox
              </div>

              {product.badge && (
                <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-semibold px-2.5 py-0.5 shadow-xs">
                  {product.badge}
                </Badge>
              )}
            </div>

            {/* Thumbnails */}
            <div className="flex gap-2.5 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    selectedImage === img
                      ? "border-primary ring-2 ring-primary/20"
                      : "border-border opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Specs & Buying Options Column */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <Badge
                  variant="outline"
                  className="text-xs font-normal border-primary/30 text-primary"
                >
                  {product.category} • {product.collection}
                </Badge>
                <div className="flex items-center text-amber-500 font-semibold text-xs sm:text-sm">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400 mr-1" />
                  <span>{product.rating}</span>
                  <span className="text-muted-foreground font-normal ml-1">
                    ({prodReviews.length} reviews)
                  </span>
                </div>
              </div>

              <h1 className="text-2xl sm:text-3xl font-display font-bold text-foreground">
                {product.name}
              </h1>

              <p className="text-xs sm:text-sm text-muted-foreground mt-2 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Price & Stock status */}
            <div className="p-4 rounded-xl bg-card border border-border/80 flex items-center justify-between">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl sm:text-3xl font-bold text-foreground">
                    ₹{product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through">
                      ₹{product.originalPrice}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Taxes included • Free Boutique Packaging
                </p>
              </div>

              <div>
                {product.stockCount > 0 ? (
                  <Badge
                    variant="outline"
                    className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20 px-2.5 py-0.5 text-xs"
                  >
                    In Stock ({product.stockCount} left)
                  </Badge>
                ) : (
                  <Badge variant="destructive" className="px-2.5 py-0.5 text-xs">
                    Out of Stock
                  </Badge>
                )}
              </div>
            </div>

            {/* Swatch 1: Color selection */}
            {product.options.colors && product.options.colors.length > 0 && (
              <div className="space-y-2">
                <label className="text-xs font-semibold text-foreground uppercase tracking-wider block">
                  Select Shade: <span className="text-primary font-bold">{selectedColor}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.options.colors.map((color) => {
                    const isSelected = selectedColor === color;
                    return (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-3 py-1 rounded-xl text-xs border font-medium transition-all ${
                          isSelected
                            ? "bg-primary text-primary-foreground border-primary shadow-xs"
                            : "bg-background hover:bg-muted border-border text-foreground"
                        }`}
                      >
                        {color}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Swatch 2: Size / Option selection */}
            {product.options.sizes && product.options.sizes.length > 0 && (
              <div className="space-y-2">
                <label className="text-xs font-semibold text-foreground uppercase tracking-wider block">
                  Variant / Size: <span className="text-primary font-bold">{selectedSize}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.options.sizes.map((sz) => {
                    const isSelected = selectedSize === sz;
                    return (
                      <button
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs border font-medium transition-all ${
                          isSelected
                            ? "bg-primary text-primary-foreground border-primary shadow-xs"
                            : "bg-background hover:bg-muted border-border text-foreground"
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Personalization message input */}
            <div className="p-3.5 rounded-xl border border-primary/20 bg-blush/40 space-y-1.5">
              <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                <Ribbon className="h-3.5 w-3.5 text-primary shrink-0" />
                Custom Gift Card / Ribbon Tag Message (Optional)
              </label>
              <Textarea
                placeholder="e.g. 'Happy 25th Birthday Sarah! With love, Alex'"
                value={personalizationMessage}
                onChange={(e) => setPersonalizationMessage(e.target.value)}
                rows={2}
                className="bg-background text-xs"
              />
            </div>

            {/* Quantity & Action Buttons */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-border rounded-xl bg-background overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 text-foreground hover:bg-muted font-bold text-xs"
                  >
                    -
                  </button>
                  <span className="px-3 text-xs font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 text-foreground hover:bg-muted font-bold text-xs"
                  >
                    +
                  </button>
                </div>

                <Button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  variant="outline"
                  className="flex-1 h-11 border-primary text-primary hover:bg-primary/10 gap-2 font-semibold text-xs sm:text-sm"
                >
                  <ShoppingBag className="h-4 w-4" /> Add to Cart
                </Button>

                <button
                  onClick={() => store.toggleWishlist(product.id)}
                  className={`w-11 h-11 rounded-xl border border-border flex items-center justify-center transition-colors shrink-0 ${
                    isWishlisted
                      ? "bg-primary/10 text-primary border-primary"
                      : "bg-background hover:bg-muted text-muted-foreground"
                  }`}
                >
                  <Heart className={`h-4 w-4 ${isWishlisted ? "fill-primary" : ""}`} />
                </button>
              </div>

              <Button
                onClick={handleBuyNow}
                disabled={!product.inStock}
                className="w-full h-11 font-bold text-xs sm:text-sm shadow-boutique"
              >
                Buy Now (Proceed to Checkout)
              </Button>
            </div>
          </div>
        </div>

        {/* Product Craft Features */}
        <div className="bg-card p-5 sm:p-6 rounded-2xl border border-border space-y-3">
          <h2 className="text-base sm:text-lg font-display font-bold text-foreground">
            Craftsmanship & Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
            {product.features.map((feat, idx) => (
              <div key={idx} className="flex items-center gap-2 text-muted-foreground">
                <Check className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews Section */}
        <div className="space-y-4 pt-2">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-border">
            <div>
              <h2 className="text-xl font-display font-bold text-foreground">Customer Reviews</h2>
              <p className="text-xs text-muted-foreground">Verified boutique buyer experiences</p>
            </div>

            <Dialog open={isReviewModalOpen} onOpenChange={setIsReviewModalOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="gap-1.5 text-xs font-semibold">
                  <MessageSquarePlus className="h-3.5 w-3.5 text-primary" />
                  Write a Review
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Write a Review for {product.name}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleAddReview} className="space-y-3 mt-2 text-xs">
                  <div>
                    <label className="font-medium text-foreground block mb-1">Star Rating</label>
                    <div className="flex gap-1 text-amber-400">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setNewRating(star)}
                          className="p-1 hover:scale-110 transition-transform"
                        >
                          <Star
                            className={`h-5 w-5 ${star <= newRating ? "fill-amber-400" : "text-muted"}`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Your Name</label>
                    <Input
                      placeholder="e.g. Sophia M."
                      value={newAuthor}
                      onChange={(e) => setNewAuthor(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">Review Title</label>
                    <Input
                      placeholder="e.g. Stunning bouquet & fast shipping!"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <label className="font-medium text-foreground block mb-1">
                      Detailed Comment
                    </label>
                    <Textarea
                      placeholder="Share details about the ribbon craftsmanship, color accuracy, packaging, or recipient reaction..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      rows={3}
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full">
                    Submit Review
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {prodReviews.length === 0 ? (
            <div className="text-center py-8 bg-muted/20 rounded-xl border border-border text-xs text-muted-foreground">
              No reviews yet for this product. Be the first to share your thoughts!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {prodReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="p-4 rounded-2xl bg-card border border-border space-y-1.5 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-foreground">{rev.author}</span>
                    <span className="text-[10px] text-muted-foreground">{rev.date}</span>
                  </div>

                  <div className="flex items-center text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${i < rev.rating ? "fill-amber-400 text-amber-400" : "text-muted"}`}
                      />
                    ))}
                  </div>

                  <h4 className="font-semibold text-foreground">{rev.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">{rev.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="space-y-4 pt-4 border-t border-border">
            <h2 className="text-xl font-display font-bold text-foreground">You Might Also Love</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {relatedProducts.map((rel) => (
                <Link
                  key={rel.id}
                  to="/product/$productId"
                  params={{ productId: rel.id }}
                  className="group bg-card rounded-2xl border border-border p-3 hover:shadow-soft transition-all"
                >
                  <div className="aspect-square rounded-xl overflow-hidden bg-muted mb-2">
                    <img
                      src={rel.images[0]}
                      alt={rel.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <span className="text-[10px] text-muted-foreground">{rel.category}</span>
                  <h3 className="font-semibold text-foreground text-xs line-clamp-1 group-hover:text-primary">
                    {rel.name}
                  </h3>
                  <p className="font-bold text-foreground text-xs mt-0.5">₹{rel.price}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Dialog */}
      <Dialog open={isLightboxOpen} onOpenChange={setIsLightboxOpen}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-black/90 border-none">
          <div className="relative aspect-square max-h-[80vh] flex items-center justify-center">
            <img
              src={selectedImage || product.images[0]}
              alt=""
              className="max-w-full max-h-full object-contain"
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
