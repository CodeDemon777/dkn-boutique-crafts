import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useStore, CartItem, Order, Address } from "@/lib/store";
import {
  ShoppingBag,
  Trash2,
  Gift,
  Calendar as CalendarIcon,
  Tag,
  Check,
  ChevronRight,
  Printer,
  Download,
  CreditCard,
  Building2,
  MapPin,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
  ShieldCheck,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Cart & Checkout — DKN" },
      {
        name: "description",
        content:
          "Review your DKN handcrafted items, select gift wrapping, apply coupons and complete secure checkout.",
      },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const navigate = useNavigate();
  const { cart, coupons, addresses, user, store } = useStore();

  // Cart Customizations State
  const [giftWrap, setGiftWrap] = useState(false);
  const [giftWrapRibbon, setGiftWrapRibbon] = useState("Rose Gold Satin");
  const [giftCardMessage, setGiftCardMessage] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("2026-07-30");

  // Coupon State
  const [couponCodeInput, setCouponCodeInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(
    null,
  );

  // Checkout & Confirmation State
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState(addresses[0]?.id || "");
  const [paymentMethod, setPaymentMethod] = useState("UPI (Google Pay / PhonePe)");
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const [isInvoiceOpen, setIsInvoiceOpen] = useState(false);

  // Calculations
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const giftWrapFee = giftWrap ? 99 : 0;
  const shippingFee = subtotal > 2000 || subtotal === 0 ? 0 : 75;

  let couponDiscount = 0;
  if (appliedCoupon) {
    couponDiscount = appliedCoupon.discount;
  }

  const tax = Math.round((subtotal - couponDiscount) * 0.05);
  const total = Math.max(0, subtotal + giftWrapFee + shippingFee + tax - couponDiscount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponCodeInput.trim().toUpperCase();
    const found = coupons.find((c) => c.code === code && c.isActive);

    if (!found) {
      toast.error("Invalid or expired coupon code.");
      return;
    }

    if (subtotal < found.minSpend) {
      toast.error(`Minimum order amount of ₹${found.minSpend} required for this coupon.`);
      return;
    }

    let calculatedDiscount = 0;
    if (found.type === "percent") {
      calculatedDiscount = (subtotal * found.value) / 100;
      if (found.maxDiscount && calculatedDiscount > found.maxDiscount) {
        calculatedDiscount = found.maxDiscount;
      }
    } else {
      calculatedDiscount = found.value;
    }

    setAppliedCoupon({ code: found.code, discount: calculatedDiscount });
    toast.success(`Coupon '${found.code}' applied successfully!`);
    setCouponCodeInput("");
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    toast("Coupon removed");
  };

  const handlePlaceOrder = () => {
    const chosenAddress = addresses.find((a) => a.id === selectedAddressId) || addresses[0];

    if (!chosenAddress) {
      toast.error("Please select a delivery address.");
      return;
    }

    const newOrder = store.createOrder({
      items: cart.map((c) => ({
        productId: c.product.id,
        name: c.product.name,
        price: c.product.price,
        quantity: c.quantity,
        image: c.product.images[0],
        selectedColor: c.selectedColor,
        selectedSize: c.selectedSize,
        personalization: c.personalization,
      })),
      subtotal,
      giftWrap,
      giftWrapFee,
      giftMessage: giftCardMessage,
      deliveryDate,
      couponCode: appliedCoupon?.code,
      discount: couponDiscount,
      shipping: shippingFee,
      tax,
      total,
      status: "Placed",
      shippingAddress: chosenAddress,
      paymentMethod,
      customerName: user.name,
      customerEmail: user.email,
    });

    setPlacedOrder(newOrder);
    setIsCheckoutOpen(false);
    toast.success("Order Placed Successfully!", {
      description: `Order ID: ${newOrder.id}`,
    });
  };

  const handlePrintInvoice = () => {
    window.print();
  };

  if (placedOrder) {
    return (
      <div className="min-h-screen bg-background py-8 sm:py-12 px-4">
        <div className="max-w-2xl mx-auto glass-card p-6 sm:p-8 rounded-3xl border border-border text-center space-y-6 animate-fade-up">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="h-8 w-8 sm:h-10 sm:w-10" />
          </div>

          <div>
            <Badge
              variant="outline"
              className="text-xs border-emerald-500/40 text-emerald-600 mb-2"
            >
              Order Confirmed & Placed
            </Badge>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-foreground">
              Thank You for Your Order!
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Order <strong className="text-foreground">{placedOrder.id}</strong> has been received
              by DKN artisans.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-muted/30 border border-border text-left space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Tracking Number:</span>
              <strong className="text-foreground">{placedOrder.trackingNumber}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Estimated Delivery Date:</span>
              <strong className="text-foreground">
                {placedOrder.deliveryDate || "3-5 Business Days"}
              </strong>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Payment Method:</span>
              <strong className="text-foreground">{placedOrder.paymentMethod}</strong>
            </div>
            <div className="flex justify-between border-t border-border/50 pt-2 font-semibold text-xs sm:text-sm">
              <span>Total Paid:</span>
              <span className="text-primary">₹{placedOrder.total}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Button
              onClick={() => setIsInvoiceOpen(true)}
              variant="outline"
              className="w-full sm:w-auto gap-2 text-xs font-semibold"
            >
              <Printer className="h-4 w-4 text-primary" /> View & Print DKN Invoice PDF
            </Button>
            <Link to="/account">
              <Button className="w-full sm:w-auto gap-2 text-xs font-semibold">
                Track Order Status
              </Button>
            </Link>
          </div>
        </div>

        {/* Invoice PDF Modal */}
        <InvoicePdfModal
          order={placedOrder}
          isOpen={isInvoiceOpen}
          onClose={() => setIsInvoiceOpen(false)}
          onPrint={handlePrintInvoice}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border py-6 sm:py-8 px-4 bg-gradient-boutique">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-foreground">
              DKN Shopping Cart
            </h1>
            <p className="text-xs text-muted-foreground">
              Review your handmade items, gift options & discount vouchers
            </p>
          </div>
          <Link
            to="/shop"
            className="text-xs font-medium text-primary hover:underline flex items-center gap-1"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Continue Shopping
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8">
        {cart.length === 0 ? (
          <div className="text-center py-16 glass-card rounded-2xl border border-border p-8">
            <ShoppingBag className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-xl font-bold text-foreground mb-2">Your Shopping Cart is Empty</h2>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-sm mx-auto mb-6">
              You haven't added any handcrafted DKN bouquets, ribbon hair clips, or hampers yet.
            </p>
            <Link to="/shop">
              <Button className="gap-2 text-xs font-semibold">Explore Shop Collection</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Left Items Column */}
            <div className="lg:col-span-2 space-y-6">
              {/* Item Cards */}
              <div className="space-y-3 sm:space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 sm:p-4 rounded-2xl bg-card border border-border flex flex-col sm:flex-row gap-3 sm:gap-4 items-start sm:items-center justify-between shadow-xs"
                  >
                    <div className="flex gap-3 sm:gap-4 items-center w-full sm:w-auto">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover bg-muted shrink-0"
                      />
                      <div className="space-y-1 flex-1">
                        <Link
                          to="/product/$productId"
                          params={{ productId: item.product.id }}
                          className="font-semibold text-foreground text-xs sm:text-sm hover:text-primary line-clamp-1"
                        >
                          {item.product.name}
                        </Link>
                        <div className="flex flex-wrap gap-1.5 text-[11px] text-muted-foreground">
                          {item.selectedColor && (
                            <span className="bg-muted px-2 py-0.5 rounded-md">
                              Color: {item.selectedColor}
                            </span>
                          )}
                          {item.selectedSize && (
                            <span className="bg-muted px-2 py-0.5 rounded-md">
                              Size: {item.selectedSize}
                            </span>
                          )}
                        </div>
                        {item.personalization && (
                          <p className="text-[10px] sm:text-[11px] text-primary italic line-clamp-1">
                            Tag: "{item.personalization}"
                          </p>
                        )}
                        <p className="font-bold text-foreground text-xs sm:hidden">
                          ₹{item.product.price * item.quantity}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between w-full sm:w-auto gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-border/50">
                      {/* Quantity Selector */}
                      <div className="flex items-center border border-border rounded-lg bg-background">
                        <button
                          onClick={() => store.updateCartQuantity(item.id, item.quantity - 1)}
                          className="px-2.5 py-1 text-xs font-bold hover:bg-muted"
                        >
                          -
                        </button>
                        <span className="px-3 text-xs font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => store.updateCartQuantity(item.id, item.quantity + 1)}
                          className="px-2.5 py-1 text-xs font-bold hover:bg-muted"
                        >
                          +
                        </button>
                      </div>

                      <span className="font-bold text-foreground text-sm hidden sm:block">
                        ₹{item.product.price * item.quantity}
                      </span>

                      <button
                        onClick={() => store.updateCartQuantity(item.id, 0)}
                        className="text-muted-foreground hover:text-destructive p-1.5 rounded-lg hover:bg-destructive/10 transition-colors"
                        title="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Gift Wrapping & Preferred Delivery Date Box */}
              <div className="p-4 sm:p-5 rounded-2xl glass-card border border-border space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-border">
                  <div className="flex items-center gap-2">
                    <Gift className="h-5 w-5 text-primary shrink-0" />
                    <h3 className="font-semibold text-foreground text-xs sm:text-sm">
                      DKN Gift Wrapping & Event Date
                    </h3>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={giftWrap}
                      onChange={(e) => setGiftWrap(e.target.checked)}
                      className="rounded text-primary focus:ring-primary h-4 w-4"
                    />
                    <span className="text-xs font-semibold text-foreground">
                      Add Gift Wrap (+ ₹99)
                    </span>
                  </label>
                </div>

                {giftWrap && (
                  <div className="space-y-3 pt-2 text-xs animate-fade-up">
                    <div>
                      <label className="font-medium text-foreground block mb-1">
                        Ribbon Accent Wrap:
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {["Rose Gold Satin", "Velvet Red", "Ivory Pearl"].map((rib) => (
                          <button
                            key={rib}
                            onClick={() => setGiftWrapRibbon(rib)}
                            className={`px-3 py-1.5 rounded-lg border font-medium ${
                              giftWrapRibbon === rib
                                ? "bg-primary text-primary-foreground border-primary"
                                : "bg-background border-border"
                            }`}
                          >
                            {rib}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="font-medium text-foreground block mb-1">
                        Printed Greeting Card Message:
                      </label>
                      <Textarea
                        placeholder="Write message to be printed inside wax-sealed gift envelope..."
                        value={giftCardMessage}
                        onChange={(e) => setGiftCardMessage(e.target.value)}
                        rows={2}
                        className="bg-background text-xs"
                      />
                    </div>
                  </div>
                )}

                {/* Delivery Date Picker */}
                <div className="pt-2">
                  <label className="text-xs font-medium text-foreground flex items-center gap-1.5 mb-1.5">
                    <CalendarIcon className="h-3.5 w-3.5 text-primary shrink-0" />
                    Preferred Delivery Date (For birthdays, weddings, anniversaries):
                  </label>
                  <Input
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full sm:w-60 h-9 text-xs bg-background"
                  />
                </div>
              </div>
            </div>

            {/* Right Order Summary Column */}
            <div className="space-y-6">
              {/* Coupon Form */}
              <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border space-y-3">
                <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                  <Tag className="h-4 w-4 text-primary shrink-0" />
                  Have a Promo / Coupon Code?
                </label>
                {appliedCoupon ? (
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs">
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-600" />
                      <span className="font-bold text-emerald-700">{appliedCoupon.code}</span>
                      <span className="text-emerald-600">(-₹{appliedCoupon.discount})</span>
                    </div>
                    <X
                      className="h-4 w-4 text-emerald-600 cursor-pointer hover:opacity-80"
                      onClick={handleRemoveCoupon}
                    />
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <Input
                      placeholder="e.g. BLOOM10"
                      value={couponCodeInput}
                      onChange={(e) => setCouponCodeInput(e.target.value)}
                      className="h-9 text-xs uppercase"
                    />
                    <Button
                      type="submit"
                      size="sm"
                      variant="outline"
                      className="h-9 px-3 text-xs font-semibold shrink-0"
                    >
                      Apply
                    </Button>
                  </form>
                )}
                <p className="text-[11px] text-muted-foreground">
                  Try code <strong className="text-primary">BLOOM10</strong> or{" "}
                  <strong className="text-primary">BOUTIQUE200</strong>
                </p>
              </div>

              {/* Price Summary Breakdown */}
              <div className="p-5 sm:p-6 rounded-2xl glass-card border border-border space-y-4 shadow-soft">
                <h3 className="font-semibold text-foreground text-base border-b border-border pb-3">
                  Order Summary
                </h3>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal ({cart.reduce((a, c) => a + c.quantity, 0)} items)</span>
                    <span className="font-medium text-foreground">₹{subtotal}</span>
                  </div>

                  {giftWrap && (
                    <div className="flex justify-between text-muted-foreground">
                      <span>DKN Gift Wrapping</span>
                      <span className="font-medium text-foreground">+₹{giftWrapFee}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-muted-foreground">
                    <span>Standard Express Shipping</span>
                    <span className="font-medium text-foreground">
                      {shippingFee === 0 ? "FREE" : `+₹${shippingFee}`}
                    </span>
                  </div>

                  {appliedCoupon && (
                    <div className="flex justify-between text-emerald-600 font-medium">
                      <span>Coupon Discount ({appliedCoupon.code})</span>
                      <span>-₹{couponDiscount}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-muted-foreground">
                    <span>Estimated Tax (5%)</span>
                    <span className="font-medium text-foreground">+₹{tax}</span>
                  </div>

                  <div className="border-t border-border pt-3 flex justify-between font-bold text-base text-foreground">
                    <span>Total Amount</span>
                    <span className="text-primary text-lg">₹{total}</span>
                  </div>
                </div>

                <Button
                  onClick={() => setIsCheckoutOpen(true)}
                  className="w-full h-12 font-bold text-sm shadow-boutique"
                >
                  Proceed to Checkout
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Checkout Modal */}
      <Dialog open={isCheckoutOpen} onOpenChange={setIsCheckoutOpen}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-lg font-display font-bold">
              Secure DKN Checkout
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-5 my-2">
            {/* Delivery Address Selector */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-primary shrink-0" /> Delivery Address
              </label>
              <RadioGroup
                value={selectedAddressId}
                onValueChange={setSelectedAddressId}
                className="space-y-2"
              >
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="flex items-start space-x-3 p-3 rounded-xl border border-border bg-card"
                  >
                    <RadioGroupItem value={addr.id} id={addr.id} className="mt-0.5" />
                    <Label
                      htmlFor={addr.id}
                      className="text-xs leading-normal cursor-pointer flex-1"
                    >
                      <div className="flex justify-between">
                        <strong className="text-foreground">{addr.name}</strong>
                        {addr.isDefault && (
                          <Badge variant="outline" className="text-[10px]">
                            Default
                          </Badge>
                        )}
                      </div>
                      <p className="text-muted-foreground mt-0.5">
                        {addr.street}, {addr.city}, {addr.state} - {addr.pincode}
                      </p>
                      <p className="text-muted-foreground font-mono mt-0.5">{addr.phone}</p>
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                <CreditCard className="h-4 w-4 text-primary shrink-0" /> Payment Method
              </label>
              <RadioGroup
                value={paymentMethod}
                onValueChange={setPaymentMethod}
                className="space-y-2"
              >
                {[
                  "UPI (Google Pay / PhonePe)",
                  "Credit / Debit Card",
                  "NetBanking",
                  "Cash on Delivery",
                ].map((pm) => (
                  <div
                    key={pm}
                    className="flex items-center space-x-3 p-2.5 rounded-xl border border-border bg-card"
                  >
                    <RadioGroupItem value={pm} id={pm} />
                    <Label
                      htmlFor={pm}
                      className="text-xs font-medium text-foreground cursor-pointer flex-1"
                    >
                      {pm}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div className="p-3 rounded-xl bg-muted/40 text-xs space-y-1">
              <div className="flex justify-between font-medium">
                <span>Final Payable Amount:</span>
                <span className="text-primary font-bold">₹{total}</span>
              </div>
              <p className="text-[10px] text-muted-foreground">
                Preferred Delivery Date: {deliveryDate}
              </p>
            </div>

            <Button
              onClick={handlePlaceOrder}
              className="w-full h-11 text-sm font-bold shadow-boutique"
            >
              Confirm & Place Order
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

{
  /* Printable Invoice PDF Component */
}
function InvoicePdfModal({
  order,
  isOpen,
  onClose,
  onPrint,
}: {
  order: Order;
  isOpen: boolean;
  onClose: () => void;
  onPrint: () => void;
}) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl overflow-y-auto max-h-[90vh] p-4 sm:p-6 bg-white text-slate-900 font-sans print:p-0">
        {/* Printable Area */}
        <div id="invoice-pdf" className="space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start border-b border-slate-200 pb-4 gap-2">
            <div className="flex items-center gap-3">
              <img src="/logo_dkn_1.png" alt="DKN" className="h-10 w-auto object-contain" />
              <div>
                <h2 className="text-2xl font-bold text-rose-600 font-serif">DKN</h2>
                <p className="text-xs text-slate-500">Handmade Boutique Crafts & Floral Design</p>
              </div>
            </div>
            <div className="text-left sm:text-right">
              <span className="inline-block px-3 py-1 bg-rose-100 text-rose-700 font-semibold text-xs rounded-md mb-1">
                TAX INVOICE
              </span>
              <p className="text-xs font-bold text-slate-700">Invoice #: {order.id}</p>
              <p className="text-xs text-slate-500">Date: {order.date}</p>
            </div>
          </div>

          {/* Customer & Address Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs border-b border-slate-200 pb-4">
            <div>
              <p className="font-bold text-slate-700 uppercase tracking-wider mb-1">
                Billed & Shipped To:
              </p>
              <p className="font-semibold text-slate-900">{order.shippingAddress.name}</p>
              <p className="text-slate-600">{order.shippingAddress.street}</p>
              <p className="text-slate-600">
                {order.shippingAddress.city}, {order.shippingAddress.state} -{" "}
                {order.shippingAddress.pincode}
              </p>
              <p className="text-slate-600">Phone: {order.shippingAddress.phone}</p>
            </div>
            <div>
              <p className="font-bold text-slate-700 uppercase tracking-wider mb-1">
                Order Details:
              </p>
              <p className="text-slate-600">
                <strong className="text-slate-800">Tracking #:</strong> {order.trackingNumber}
              </p>
              <p className="text-slate-600">
                <strong className="text-slate-800">Delivery Date:</strong>{" "}
                {order.deliveryDate || "Standard"}
              </p>
              <p className="text-slate-600">
                <strong className="text-slate-800">Payment Method:</strong> {order.paymentMethod}
              </p>
            </div>
          </div>

          {/* Items Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse min-w-[400px]">
              <thead>
                <tr className="bg-slate-100 text-slate-700 border-b border-slate-300">
                  <th className="py-2 px-3 font-semibold">Item Description</th>
                  <th className="py-2 px-3 font-semibold">Color / Size</th>
                  <th className="py-2 px-3 font-semibold text-center">Qty</th>
                  <th className="py-2 px-3 font-semibold text-right">Price</th>
                  <th className="py-2 px-3 font-semibold text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item, idx) => (
                  <tr key={idx} className="border-b border-slate-200">
                    <td className="py-2 px-3 font-medium text-slate-900">{item.name}</td>
                    <td className="py-2 px-3 text-slate-600">
                      {item.selectedColor || "-"} / {item.selectedSize || "-"}
                    </td>
                    <td className="py-2 px-3 text-center text-slate-800">{item.quantity}</td>
                    <td className="py-2 px-3 text-right text-slate-800">₹{item.price}</td>
                    <td className="py-2 px-3 text-right font-semibold text-slate-900">
                      ₹{item.price * item.quantity}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pricing Breakdown */}
          <div className="flex justify-end">
            <div className="w-full sm:w-64 space-y-1.5 text-xs text-slate-700">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>₹{order.subtotal}</span>
              </div>
              {order.giftWrap && (
                <div className="flex justify-between">
                  <span>Gift Wrapping:</span>
                  <span>₹{order.giftWrapFee}</span>
                </div>
              )}
              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Discount ({order.couponCode}):</span>
                  <span>-₹{order.discount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping:</span>
                <span>₹{order.shipping}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (5%):</span>
                <span>₹{order.tax}</span>
              </div>
              <div className="flex justify-between font-bold text-sm text-slate-900 border-t border-slate-300 pt-2">
                <span>Total Amount Paid:</span>
                <span className="text-rose-600">₹{order.total}</span>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-4 text-center text-[10px] text-slate-500">
            Thank you for supporting DKN craftsmanship! For questions, email hello@dkn.com
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 mt-4 print:hidden">
          <Button variant="outline" size="sm" onClick={onClose}>
            Close
          </Button>
          <Button
            size="sm"
            onClick={onPrint}
            className="gap-2 bg-rose-600 hover:bg-rose-700 text-white"
          >
            <Printer className="h-4 w-4" /> Print / Save as PDF
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
