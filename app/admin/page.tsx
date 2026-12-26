"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Layers,
  Plus,
  Pencil,
  Trash2,
  X,
  LogOut,
  ExternalLink,
  Search,
} from "lucide-react";
import { useProductStore } from "@/store/useProductStore";
import { Category, Order, OrderStatus, Product } from "@/types/store";
import { formatPrice, slugify } from "@/lib/utils";

type Tab = "overview" | "inventory" | "orders" | "collections";
const AUTH_KEY = "bebelune_admin_session_v2";

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [email, setEmail] = useState("admin@bebelune.com");
  const [password, setPassword] = useState("bebelune2026");
  const [loginError, setLoginError] = useState("");

  const [activeTab, setActiveTab] = useState<Tab>("inventory");
  const [invSearch, setInvSearch] = useState("");
  const [invCategory, setInvCategory] = useState("all");
  const [orders, setOrders] = useState<Order[]>([]);
  const [toast, setToast] = useState("");

  const products = useProductStore((s) => s.products);
  const categories = useProductStore((s) => s.categories);
  const fetchAll = useProductStore((s) => s.fetchAll);
  const addProduct = useProductStore((s) => s.addProduct);
  const updateProduct = useProductStore((s) => s.updateProduct);
  const deleteProduct = useProductStore((s) => s.deleteProduct);
  const saveCategories = useProductStore((s) => s.saveCategories);

  const [editingProd, setEditingProd] = useState<Product | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    category: "newborn",
    ageLabel: "0–12 Months",
    price: "",
    salePrice: "",
    stockCount: "10",
    sizes: "0–3M, 3–6M, 6–12M",
    images: "",
    shortDescription: "",
    description: "",
    fabric: "100% Organic Cotton",
    care: "Gentle cold wash. Dry flat.",
    inStock: true,
    featured: false,
    isBestSeller: false,
    isNewArrival: true,
  });

  const [draftCats, setDraftCats] = useState<Category[]>(categories);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2400);
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      setAuthed(sessionStorage.getItem(AUTH_KEY) === "true");
    }
    fetchAll();
    fetch("/api/orders", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setOrders(data);
      })
      .catch(() => {});
  }, [fetchAll]);

  useEffect(() => {
    setDraftCats(categories);
  }, [categories]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      email.trim().toLowerCase() === "admin@bebelune.com" &&
      password === "bebelune2026"
    ) {
      sessionStorage.setItem(AUTH_KEY, "true");
      setAuthed(true);
      setLoginError("");
    } else {
      setLoginError("Invalid email or password.");
    }
  };

  const openModal = (prod?: Product) => {
    if (prod) {
      setEditingProd(prod);
      setForm({
        title: prod.title,
        category: prod.category,
        ageLabel: prod.ageLabel,
        price: String(prod.price),
        salePrice: prod.salePrice ? String(prod.salePrice) : "",
        stockCount: String(prod.stockCount),
        sizes: prod.sizes.join(", "),
        images: prod.images.join("\n"),
        shortDescription: prod.shortDescription,
        description: prod.description,
        fabric: prod.fabric,
        care: prod.care,
        inStock: prod.inStock,
        featured: prod.featured,
        isBestSeller: prod.isBestSeller,
        isNewArrival: prod.isNewArrival,
      });
    } else {
      setEditingProd(null);
      setForm({
        title: "",
        category: categories[0]?.slug || "newborn",
        ageLabel: "0–12 Months",
        price: "",
        salePrice: "",
        stockCount: "10",
        sizes: "0–3M, 3–6M, 6–12M",
        images: "",
        shortDescription: "",
        description: "",
        fabric: "100% Organic Cotton",
        care: "Gentle cold wash. Dry flat.",
        inStock: true,
        featured: false,
        isBestSeller: false,
        isNewArrival: true,
      });
    }
    setModalOpen(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title: form.title.trim(),
      slug: editingProd?.slug || slugify(form.title),
      category: form.category,
      ageLabel: form.ageLabel.trim(),
      price: Number(form.price) || 0,
      salePrice: form.salePrice ? Number(form.salePrice) : undefined,
      stockCount: Number(form.stockCount) || 0,
      sizes: form.sizes
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      images: form.images
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      shortDescription: form.shortDescription.trim(),
      description: form.description.trim(),
      fabric: form.fabric.trim(),
      care: form.care.trim(),
      tags: [form.category],
      rating: editingProd?.rating ?? 4.9,
      reviewCount: editingProd?.reviewCount ?? 0,
      inStock: form.inStock,
      featured: form.featured,
      isBestSeller: form.isBestSeller,
      isNewArrival: form.isNewArrival,
    };

    if (editingProd) {
      await updateProduct(editingProd.id, payload);
      showToast("Piece updated");
    } else {
      await addProduct(payload);
      showToast("New piece added");
    }
    setModalOpen(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this piece from inventory?")) return;
    await deleteProduct(id);
    showToast("Piece removed");
  };

  const handleOrderStatus = async (id: string, status: OrderStatus) => {
    await fetch("/api/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    }).catch(() => {});
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    showToast(`Order marked as ${status}`);
  };

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-sand to-cream px-4 py-12">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md bg-card border border-border rounded-3xl p-8 shadow-sm text-center space-y-4"
        >
          <img
            src="/logo.jpg"
            alt="bebelune"
            className="w-16 h-16 rounded-full object-cover mx-auto border border-border"
          />
          <div>
            <h1 className="font-serif text-3xl font-medium text-espresso">
              bebelune Admin
            </h1>
            <p className="text-xs text-taupe mt-1">
              Manage babywear inventory, orders, and collections
            </p>
          </div>
          <div className="text-xs bg-sand border border-border rounded-xl p-2.5 text-espresso">
            Demo: <strong>admin@bebelune.com</strong> · <strong>bebelune2026</strong>
          </div>
          <div className="text-left space-y-1">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-taupe">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-cream text-sm outline-none focus:border-espresso"
            />
          </div>
          <div className="text-left space-y-1">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-taupe">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-cream text-sm outline-none focus:border-espresso"
            />
          </div>
          {loginError && <p className="text-xs text-[#8B3A3A]">{loginError}</p>}
          <button
            type="submit"
            className="w-full py-3 rounded-full bg-espresso text-cream text-sm font-medium hover:bg-espresso-dark transition-colors"
          >
            Sign In
          </button>
          <Link href="/" className="inline-block text-xs text-taupe underline pt-1">
            ← Back to Storefront
          </Link>
        </form>
      </div>
    );
  }

  const revenue = orders.reduce((s, o) => s + o.grandTotal, 0);
  const lowStockCount = products.filter((p) => !p.inStock || p.stockCount <= 8).length;
  const filteredInv = products.filter((p) => {
    const matchCat = invCategory === "all" || p.category === invCategory;
    const matchQ =
      !invSearch.trim() ||
      p.title.toLowerCase().includes(invSearch.toLowerCase());
    return matchCat && matchQ;
  });

  const navItems: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "overview", label: "Overview", icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: "inventory", label: "Inventory", icon: <Package className="w-4 h-4" /> },
    { id: "orders", label: "Orders", icon: <ShoppingBag className="w-4 h-4" /> },
    { id: "collections", label: "Collections", icon: <Layers className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-[248px_1fr] bg-cream">
      {/* Sidebar */}
      <aside className="bg-espresso text-cream p-5 flex flex-col gap-6 lg:sticky lg:top-0 lg:h-screen">
        <div className="flex items-center gap-3">
          <img
            src="/logo.jpg"
            alt="bebelune"
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <strong className="font-serif text-xl leading-none block">
              bebelune
            </strong>
            <span className="text-[10px] uppercase tracking-[0.14em] text-caramel">
              Admin Studio
            </span>
          </div>
        </div>

        <nav className="flex lg:flex-col gap-1.5 overflow-x-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium shrink-0 transition-colors ${
                activeTab === item.id
                  ? "bg-caramel/25 text-cream"
                  : "text-cream/75 hover:text-cream hover:bg-cream/10"
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="lg:mt-auto pt-4 border-t border-cream/15 flex lg:flex-col gap-3 text-xs text-cream/80">
          <Link href="/" className="inline-flex items-center gap-1.5 hover:text-caramel">
            <ExternalLink className="w-3.5 h-3.5" /> View Storefront
          </Link>
          <Link href="/products" className="inline-flex items-center gap-1.5 hover:text-caramel">
            <ExternalLink className="w-3.5 h-3.5" /> Shop All Page
          </Link>
          <button
            type="button"
            onClick={() => {
              sessionStorage.removeItem(AUTH_KEY);
              setAuthed(false);
            }}
            className="inline-flex items-center gap-1.5 hover:text-caramel text-left"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="p-5 sm:p-8 min-w-0 space-y-6">
        {activeTab === "overview" && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-caramel-dark">
                  Dashboard
                </span>
                <h1 className="font-serif text-3xl sm:text-4xl font-medium">
                  Overview
                </h1>
              </div>
              <button
                type="button"
                onClick={() => openModal()}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-espresso text-cream text-sm font-medium"
              >
                <Plus className="w-4 h-4" /> Add New Piece
              </button>
            </div>

            <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
              {[
                { label: "Total Revenue", val: formatPrice(revenue) },
                { label: "Orders", val: String(orders.length) },
                { label: "Active Pieces", val: String(products.length) },
                { label: "Low / Out of Stock", val: String(lowStockCount) },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="bg-card border border-border rounded-2xl p-5"
                >
                  <span className="text-[11px] uppercase tracking-wider text-taupe">
                    {kpi.label}
                  </span>
                  <strong className="block font-serif text-3xl font-medium text-espresso mt-1">
                    {kpi.val}
                  </strong>
                </div>
              ))}
            </div>

            <div className="bg-card border border-border rounded-2xl p-5 overflow-x-auto">
              <h2 className="font-serif text-2xl font-medium mb-4">
                Recent Orders
              </h2>
              <table className="w-full min-w-[620px] text-sm">
                <thead>
                  <tr className="text-left text-[11px] uppercase tracking-wider text-taupe border-b border-border">
                    <th className="pb-3">Order</th>
                    <th className="pb-3">Customer</th>
                    <th className="pb-3">Date</th>
                    <th className="pb-3">Total</th>
                    <th className="pb-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {orders.slice(0, 5).map((o) => (
                    <tr key={o.id}>
                      <td className="py-3 font-semibold">{o.orderNumber}</td>
                      <td className="py-3">{o.customerName}</td>
                      <td className="py-3 text-taupe">{o.createdAt}</td>
                      <td className="py-3 font-medium">
                        {formatPrice(o.grandTotal)}
                      </td>
                      <td className="py-3 capitalize">
                        <span className="px-2.5 py-1 rounded-full bg-sand text-xs font-medium">
                          {o.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === "inventory" && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-caramel-dark">
                  Catalog Management
                </span>
                <h1 className="font-serif text-3xl sm:text-4xl font-medium">
                  Inventory ({products.length})
                </h1>
              </div>
              <button
                type="button"
                onClick={() => openModal()}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-espresso text-cream text-sm font-medium"
              >
                <Plus className="w-4 h-4" /> Add New Piece
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 bg-card border border-border rounded-2xl p-3">
              <div className="flex-1 min-w-[200px] flex items-center gap-2 bg-cream border border-border rounded-full px-4 py-2">
                <Search className="w-4 h-4 text-taupe" />
                <input
                  value={invSearch}
                  onChange={(e) => setInvSearch(e.target.value)}
                  placeholder="Search pieces..."
                  className="bg-transparent text-sm outline-none w-full"
                />
              </div>
              <select
                value={invCategory}
                onChange={(e) => setInvCategory(e.target.value)}
                className="px-4 py-2 rounded-full border border-border bg-cream text-sm outline-none"
              >
                <option value="all">All Categories</option>
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="bg-card border border-border rounded-2xl p-4 overflow-x-auto">
              <table className="w-full min-w-[700px] text-sm">
                <thead>
                  <tr className="text-left text-[11px] uppercase tracking-wider text-taupe border-b border-border">
                    <th className="pb-3">Piece</th>
                    <th className="pb-3">Category</th>
                    <th className="pb-3">Price</th>
                    <th className="pb-3">Stock</th>
                    <th className="pb-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredInv.map((p) => (
                    <tr key={p.id}>
                      <td className="py-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.images[0] || "/logo.jpg"}
                            alt={p.title}
                            className="w-11 h-14 rounded-lg object-cover border border-border"
                          />
                          <div>
                            <div className="font-semibold text-espresso">
                              {p.title}
                            </div>
                            <Link
                              href={`/products/${p.slug}`}
                              target="_blank"
                              className="text-[11px] text-taupe underline"
                            >
                              View page ↗
                            </Link>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 text-taupe capitalize">{p.category}</td>
                      <td className="py-3 font-medium">
                        {formatPrice(p.salePrice ?? p.price)}
                        {p.salePrice && (
                          <div className="text-[11px] text-taupe line-through">
                            {formatPrice(p.price)}
                          </div>
                        )}
                      </td>
                      <td className="py-3">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                            !p.inStock || p.stockCount <= 0
                              ? "bg-[#F4E1E1] text-[#842E2E]"
                              : p.stockCount <= 8
                              ? "bg-[#F7EAD9] text-[#8A501F]"
                              : "bg-[#E6EFE3] text-[#36572E]"
                          }`}
                        >
                          {!p.inStock || p.stockCount <= 0
                            ? "Out of Stock"
                            : `${p.stockCount} in stock`}
                        </span>
                      </td>
                      <td className="py-3">
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => openModal(p)}
                            className="p-2 rounded-full border border-border hover:border-espresso"
                            aria-label="Edit"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(p.id)}
                            className="p-2 rounded-full border border-border text-[#8B3A3A] hover:bg-[#F4E1E1]"
                            aria-label="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === "orders" && (
          <>
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-caramel-dark">
                Fulfillment
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-medium">
                Orders ({orders.length})
              </h1>
            </div>
            <div className="bg-card border border-border rounded-2xl p-4 overflow-x-auto">
              <table className="w-full min-w-[700px] text-sm">
                <thead>
                  <tr className="text-left text-[11px] uppercase tracking-wider text-taupe border-b border-border">
                    <th className="pb-3">Order</th>
                    <th className="pb-3">Customer</th>
                    <th className="pb-3">Items</th>
                    <th className="pb-3">Total</th>
                    <th className="pb-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {orders.map((o) => (
                    <tr key={o.id}>
                      <td className="py-3">
                        <strong>{o.orderNumber}</strong>
                        <div className="text-[11px] text-taupe">{o.createdAt}</div>
                      </td>
                      <td className="py-3">
                        <div>{o.customerName}</div>
                        <div className="text-[11px] text-taupe">
                          {o.customerPhone}
                        </div>
                      </td>
                      <td className="py-3 text-xs text-espresso/85">
                        {o.items
                          .map((i) => `${i.quantity}× ${i.title} (${i.size})`)
                          .join(", ")}
                      </td>
                      <td className="py-3 font-semibold">
                        {formatPrice(o.grandTotal)}
                      </td>
                      <td className="py-3">
                        <select
                          value={o.status}
                          onChange={(e) =>
                            handleOrderStatus(o.id, e.target.value as OrderStatus)
                          }
                          className="px-3 py-1.5 rounded-full border border-border bg-cream text-xs outline-none capitalize"
                        >
                          {(
                            [
                              "pending",
                              "processing",
                              "shipped",
                              "delivered",
                              "cancelled",
                            ] as OrderStatus[]
                          ).map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === "collections" && (
          <>
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-caramel-dark">
                Curated Categories
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-medium">
                Collections
              </h1>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {draftCats.map((c, idx) => (
                <div
                  key={c.id}
                  className="bg-card border border-border rounded-2xl p-5 space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={c.image}
                      alt={c.name}
                      className="w-14 h-14 rounded-xl object-cover border border-border"
                    />
                    <div>
                      <h3 className="font-serif text-xl font-semibold">{c.name}</h3>
                      <span className="text-xs text-taupe">{c.slug}</span>
                    </div>
                  </div>
                  <input
                    value={c.name}
                    onChange={(e) => {
                      const next = [...draftCats];
                      next[idx] = { ...next[idx], name: e.target.value };
                      setDraftCats(next);
                    }}
                    className="w-full px-3.5 py-2 rounded-xl border border-border bg-cream text-sm"
                  />
                  <input
                    value={c.subtitle}
                    onChange={(e) => {
                      const next = [...draftCats];
                      next[idx] = { ...next[idx], subtitle: e.target.value };
                      setDraftCats(next);
                    }}
                    className="w-full px-3.5 py-2 rounded-xl border border-border bg-cream text-sm"
                  />
                  <input
                    value={c.image}
                    onChange={(e) => {
                      const next = [...draftCats];
                      next[idx] = { ...next[idx], image: e.target.value };
                      setDraftCats(next);
                    }}
                    className="w-full px-3.5 py-2 rounded-xl border border-border bg-cream text-xs"
                  />
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={async () => {
                await saveCategories(draftCats);
                showToast("Collections saved");
              }}
              className="px-7 py-3 rounded-full bg-espresso text-cream text-sm font-medium"
            >
              Save Collections
            </button>
          </>
        )}
      </main>

      {/* Product Add/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-espresso-dark/50"
            onClick={() => setModalOpen(false)}
          />
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-card border border-border rounded-3xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-2xl font-medium">
                {editingProd ? "Edit Piece" : "Add New Piece"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 text-taupe hover:text-espresso"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveProduct} className="space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <input
                  required
                  placeholder="Product Title"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl border border-border bg-cream"
                />
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl border border-border bg-cream"
                >
                  {categories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <input
                  required
                  placeholder="Age Label (e.g. 0–2 Years)"
                  value={form.ageLabel}
                  onChange={(e) => setForm({ ...form, ageLabel: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl border border-border bg-cream"
                />
                <input
                  placeholder="Sizes (comma-separated)"
                  value={form.sizes}
                  onChange={(e) => setForm({ ...form, sizes: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl border border-border bg-cream"
                />
                <input
                  type="number"
                  required
                  placeholder="Regular Price (Rs.)"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl border border-border bg-cream"
                />
                <input
                  type="number"
                  placeholder="Sale Price (Rs., optional)"
                  value={form.salePrice}
                  onChange={(e) => setForm({ ...form, salePrice: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl border border-border bg-cream"
                />
                <input
                  type="number"
                  required
                  placeholder="Stock Count"
                  value={form.stockCount}
                  onChange={(e) => setForm({ ...form, stockCount: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl border border-border bg-cream"
                />
                <input
                  placeholder="Fabric"
                  value={form.fabric}
                  onChange={(e) => setForm({ ...form, fabric: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl border border-border bg-cream"
                />
              </div>
              <textarea
                rows={2}
                placeholder="Image URLs (one per line)"
                value={form.images}
                onChange={(e) => setForm({ ...form, images: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-cream"
              />
              <textarea
                rows={3}
                placeholder="Description"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-cream"
              />
              <div className="flex flex-wrap gap-4 text-xs">
                {[
                  { k: "inStock", l: "In Stock" },
                  { k: "featured", l: "Featured" },
                  { k: "isBestSeller", l: "Best Seller" },
                  { k: "isNewArrival", l: "New Arrival" },
                ].map((flag) => (
                  <label key={flag.k} className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(form[flag.k as keyof typeof form])}
                      onChange={(e) =>
                        setForm({ ...form, [flag.k]: e.target.checked })
                      }
                      className="accent-espresso"
                    />
                    {flag.l}
                  </label>
                ))}
              </div>
              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2 rounded-full border border-espresso text-espresso"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-full bg-espresso text-cream font-medium"
                >
                  Save Piece
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-espresso text-cream text-xs font-medium px-5 py-2.5 rounded-full shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
