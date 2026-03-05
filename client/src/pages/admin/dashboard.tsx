import { useState, useMemo, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAdmin } from "@/hooks/use-admin";
import { useLocation, Link } from "wouter";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  LayoutDashboard, Package, PlusCircle, LogOut, Search,
  Trash2, Edit, Star, Loader2, ShoppingBag, Tag, BarChart3, ChevronLeft, ChevronRight
} from "lucide-react";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel,
  AlertDialogContent, AlertDialogDescription, AlertDialogFooter,
  AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";

interface AdminProduct {
  id: number;
  name: string;
  category: string;
  price: number;
  images: string[];
  featured: boolean | null;
  inStock: boolean | null;
  itemNumber: string | null;
  slug: string;
}

interface AdminStats {
  totalProducts: number;
  categories: number;
  featured: number;
  inStock: number;
  categoryStats: { category: string; count: number }[];
}

const ITEMS_PER_PAGE = 20;

export default function AdminDashboard() {
  const { isAuthenticated, isLoading: authLoading, logout, admin } = useAdmin();
  const [, setLocation] = useLocation();
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"dashboard" | "products">("dashboard");
  const [currentPage, setCurrentPage] = useState(1);
  const { toast } = useToast();

  const { data: stats, isLoading: statsLoading } = useQuery<AdminStats>({
    queryKey: ["/api/admin/stats"],
    enabled: isAuthenticated,
  });

  const { data: products, isLoading: productsLoading } = useQuery<AdminProduct[]>({
    queryKey: ["/api/admin/products"],
    enabled: isAuthenticated,
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/admin/products/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/products"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      toast({ title: "Product deleted successfully" });
    },
    onError: () => {
      toast({ title: "Failed to delete product", variant: "destructive" });
    },
  });

  const filteredProducts = useMemo(() => {
    if (!products) return [];
    if (!search) return products;
    const q = search.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.itemNumber?.toLowerCase().includes(q)
    );
  }, [products, search]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      setLocation("/admin/login");
    }
  }, [authLoading, isAuthenticated, setLocation]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="w-8 h-8 animate-spin text-[#1e2a42]" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside className="w-64 bg-[#1e2a42] text-white flex flex-col min-h-screen fixed left-0 top-0">
        <div className="p-6 border-b border-white/10">
          <h1 className="font-serif text-lg font-bold" data-testid="text-admin-brand">Courtstawar</h1>
          <p className="text-xs text-gray-400 mt-1">Admin Dashboard</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors ${
              activeTab === "dashboard"
                ? "bg-white/10 text-amber-400"
                : "text-gray-300 hover:bg-white/5 hover:text-white"
            }`}
            data-testid="button-nav-dashboard"
          >
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </button>
          <button
            onClick={() => { setActiveTab("products"); setCurrentPage(1); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors ${
              activeTab === "products"
                ? "bg-white/10 text-amber-400"
                : "text-gray-300 hover:bg-white/5 hover:text-white"
            }`}
            data-testid="button-nav-products"
          >
            <Package className="w-4 h-4" />
            Products
          </button>
          <Link
            href="/admin/products/new"
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-gray-300 hover:bg-white/5 hover:text-white transition-colors"
            data-testid="link-add-product"
          >
            <PlusCircle className="w-4 h-4" />
            Add Product
          </Link>
        </nav>
        <div className="p-4 border-t border-white/10">
          <p className="text-xs text-gray-400 mb-2 truncate">{admin?.email}</p>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => logout()}
            className="w-full text-gray-300 hover:text-white hover:bg-white/10"
            data-testid="button-logout"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </aside>

      <main className="flex-1 ml-64 p-8">
        {activeTab === "dashboard" && (
          <div>
            <h2 className="text-2xl font-serif font-bold text-[#1e2a42] mb-6" data-testid="text-dashboard-title">
              Dashboard Overview
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card className="border-0 shadow-md">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">Total Products</p>
                      <p className="text-3xl font-bold text-[#1e2a42]" data-testid="text-stat-total">
                        {statsLoading ? "..." : stats?.totalProducts || 0}
                      </p>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
                      <ShoppingBag className="w-6 h-6 text-blue-500" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-md">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">Categories</p>
                      <p className="text-3xl font-bold text-[#1e2a42]" data-testid="text-stat-categories">
                        {statsLoading ? "..." : stats?.categories || 0}
                      </p>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center">
                      <Tag className="w-6 h-6 text-green-500" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-md">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">Featured</p>
                      <p className="text-3xl font-bold text-[#1e2a42]" data-testid="text-stat-featured">
                        {statsLoading ? "..." : stats?.featured || 0}
                      </p>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center">
                      <Star className="w-6 h-6 text-amber-500" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-md">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">In Stock</p>
                      <p className="text-3xl font-bold text-[#1e2a42]" data-testid="text-stat-instock">
                        {statsLoading ? "..." : stats?.inStock || 0}
                      </p>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center">
                      <BarChart3 className="w-6 h-6 text-emerald-500" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {stats?.categoryStats && (
              <Card className="border-0 shadow-md">
                <CardHeader>
                  <CardTitle className="text-lg font-serif text-[#1e2a42]">Products by Category</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {stats.categoryStats.map((cat) => (
                      <div key={cat.category} className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">{cat.category}</span>
                        <div className="flex items-center gap-3">
                          <div className="w-48 h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#1e2a42] rounded-full"
                              style={{ width: `${(cat.count / (stats.totalProducts || 1)) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium text-gray-600 w-10 text-right">{cat.count}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {activeTab === "products" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-serif font-bold text-[#1e2a42]" data-testid="text-products-title">
                Products ({filteredProducts.length})
              </h2>
              <Link href="/admin/products/new">
                <Button className="bg-[#1e2a42] hover:bg-[#2a3a5c]" data-testid="button-add-product">
                  <PlusCircle className="w-4 h-4 mr-2" />
                  Add Product
                </Button>
              </Link>
            </div>

            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search products by name, category, or item number..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                className="pl-10"
                data-testid="input-search-products"
              />
            </div>

            <Card className="border-0 shadow-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Image</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Name</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Category</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Price</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Item #</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                      <th className="text-right py-3 px-4 font-medium text-gray-600">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {productsLoading ? (
                      <tr>
                        <td colSpan={7} className="py-12 text-center text-gray-500">
                          <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2" />
                          Loading products...
                        </td>
                      </tr>
                    ) : paginatedProducts.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-12 text-center text-gray-500">
                          No products found
                        </td>
                      </tr>
                    ) : (
                      paginatedProducts.map((product) => (
                        <tr key={product.id} className="hover:bg-gray-50 transition-colors" data-testid={`row-product-${product.id}`}>
                          <td className="py-3 px-4">
                            <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
                              <img
                                src={product.images[0] || "/images/placeholder.jpg"}
                                alt={product.name}
                                className="w-full h-full object-cover"
                                onError={(e) => { (e.target as HTMLImageElement).src = "/images/placeholder.jpg"; }}
                              />
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <p className="font-medium text-gray-900 line-clamp-1">{product.name}</p>
                          </td>
                          <td className="py-3 px-4 text-gray-600">{product.category}</td>
                          <td className="py-3 px-4 text-gray-900 font-medium">
                            ${product.price.toLocaleString()}
                          </td>
                          <td className="py-3 px-4 text-gray-500 font-mono text-xs">
                            {product.itemNumber || "—"}
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              {product.featured && (
                                <span className="inline-flex items-center px-2 py-0.5 text-xs rounded-full bg-amber-100 text-amber-700">
                                  <Star className="w-3 h-3 mr-1" /> Featured
                                </span>
                              )}
                              <span className={`inline-flex items-center px-2 py-0.5 text-xs rounded-full ${
                                product.inStock ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                              }`}>
                                {product.inStock ? "In Stock" : "Sold"}
                              </span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Link href={`/admin/products/${product.id}/edit`}>
                                <Button variant="ghost" size="sm" data-testid={`button-edit-${product.id}`}>
                                  <Edit className="w-4 h-4" />
                                </Button>
                              </Link>
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-700" data-testid={`button-delete-${product.id}`}>
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>Delete Product</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      Are you sure you want to delete "{product.name}"? This action cannot be undone.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction
                                      onClick={() => deleteMutation.mutate(product.id)}
                                      className="bg-red-600 hover:bg-red-700"
                                      data-testid={`button-confirm-delete-${product.id}`}
                                    >
                                      Delete
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {totalPages > 1 && (
                <div className="flex items-center justify-between px-4 py-3 border-t bg-gray-50">
                  <p className="text-sm text-gray-500">
                    Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1} to{" "}
                    {Math.min(currentPage * ITEMS_PER_PAGE, filteredProducts.length)} of {filteredProducts.length}
                  </p>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage((p) => p - 1)}
                      data-testid="button-prev-page"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <span className="text-sm text-gray-600">
                      Page {currentPage} of {totalPages}
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage((p) => p + 1)}
                      data-testid="button-next-page"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}
