import { useState, useCallback, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAdmin } from "@/hooks/use-admin";
import { useLocation, useParams } from "wouter";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  ArrowLeft, Upload, Sparkles, Save, Loader2, ImagePlus, X
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Product } from "@shared/schema";

const CATEGORIES = [
  "Clocks", "Glass", "Silver", "Porcelain & Ceramics",
  "Furniture", "Decorative Arts", "Jewelry", "Lighting", "Rugs & Textiles"
];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

function generateItemNumber(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `LGA-${num}`;
}

export default function AdminProductForm() {
  const { isAuthenticated, isLoading: authLoading } = useAdmin();
  const [, setLocation] = useLocation();
  const params = useParams<{ id: string }>();
  const isEditing = !!params.id;
  const { toast } = useToast();

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    slug: "",
    description: "",
    shortDescription: "",
    price: 0,
    images: [] as string[],
    category: "Decorative Arts",
    period: "",
    maker: "",
    material: "",
    origin: "",
    style: "",
    productType: "",
    dimensions: "",
    featured: false,
    inStock: true,
    itemNumber: generateItemNumber(),
  });

  const { data: existingProduct, isLoading: productLoading } = useQuery<Product>({
    queryKey: ["/api/admin/products", params.id],
    enabled: isEditing && isAuthenticated,
  });

  useEffect(() => {
    if (existingProduct) {
      setForm({
        name: existingProduct.name,
        slug: existingProduct.slug,
        description: existingProduct.description,
        shortDescription: existingProduct.shortDescription || "",
        price: existingProduct.price,
        images: existingProduct.images,
        category: existingProduct.category,
        period: existingProduct.period || "",
        maker: existingProduct.maker || "",
        material: existingProduct.material || "",
        origin: existingProduct.origin || "",
        style: existingProduct.style || "",
        productType: existingProduct.productType || "",
        dimensions: existingProduct.dimensions || "",
        featured: existingProduct.featured || false,
        inStock: existingProduct.inStock !== false,
        itemNumber: existingProduct.itemNumber || generateItemNumber(),
      });
      if (existingProduct.images[0]) {
        setImagePreview(existingProduct.images[0]);
      }
    }
  }, [existingProduct]);

  const saveMutation = useMutation({
    mutationFn: async (data: typeof form) => {
      if (isEditing) {
        const res = await apiRequest("PATCH", `/api/admin/products/${params.id}`, data);
        return res.json();
      } else {
        const res = await apiRequest("POST", "/api/admin/products", data);
        return res.json();
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/products"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      toast({ title: isEditing ? "Product updated successfully" : "Product created successfully" });
      setLocation("/admin");
    },
    onError: (error: Error) => {
      toast({ title: "Failed to save product", description: error.message, variant: "destructive" });
    },
  });

  const updateField = (field: string, value: any) => {
    setForm((prev) => {
      const updated = { ...prev, [field]: value };
      if (field === "name" && !isEditing) {
        updated.slug = slugify(value);
      }
      return updated;
    });
  };

  const handleImageSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => {
      setImagePreview(ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => {
      setImagePreview(ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleUploadImage = async (): Promise<string | null> => {
    if (!imageFile) return form.images[0] || null;
    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("image", imageFile);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
        credentials: "include",
      });
      if (!res.ok) throw new Error("Upload failed");
      const { url } = await res.json();
      return url;
    } catch (error) {
      toast({ title: "Failed to upload image", variant: "destructive" });
      return null;
    } finally {
      setIsUploading(false);
    }
  };

  const getAnalyzableImage = async (src: string): Promise<string> => {
    if (src.startsWith("data:")) {
      return src;
    }
    if (src.startsWith("http://") || src.startsWith("https://")) {
      return src;
    }
    const response = await fetch(src);
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  };

  const handleAnalyze = async () => {
    if (!imagePreview) {
      toast({ title: "Please select an image first", variant: "destructive" });
      return;
    }
    setIsAnalyzing(true);
    try {
      const imageData = await getAnalyzableImage(imagePreview);
      const res = await apiRequest("POST", "/api/admin/analyze-image", { image: imageData });
      const analysis = await res.json();
      setForm((prev) => ({
        ...prev,
        name: analysis.name || prev.name,
        slug: slugify(analysis.name || prev.name),
        description: analysis.description || prev.description,
        shortDescription: analysis.shortDescription || prev.shortDescription,
        category: analysis.category || prev.category,
        period: analysis.period || prev.period,
        maker: analysis.maker || prev.maker,
        material: analysis.material || prev.material,
        origin: analysis.origin || prev.origin,
        style: analysis.style || prev.style,
        productType: analysis.productType || prev.productType,
        dimensions: analysis.dimensions || prev.dimensions,
        price: analysis.suggestedPrice || prev.price,
      }));
      toast({ title: "AI analysis complete! Fields have been filled." });
    } catch (error) {
      toast({ title: "AI analysis failed", description: "Please fill in the fields manually.", variant: "destructive" });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const imageUrl = await handleUploadImage();
    const images = imageUrl ? [imageUrl] : form.images;
    saveMutation.mutate({ ...form, images });
  };

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      setLocation("/admin/login");
    }
  }, [authLoading, isAuthenticated, setLocation]);

  if (authLoading || (isEditing && productLoading)) {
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
    <div className="min-h-screen bg-gray-50">
      <header className="bg-[#1e2a42] text-white py-4 px-8">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation("/admin")}
              className="text-gray-300 hover:text-white hover:bg-white/10"
              data-testid="button-back-to-dashboard"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <h1 className="font-serif text-xl" data-testid="text-form-title">
              {isEditing ? "Edit Product" : "Add New Product"}
            </h1>
          </div>
        </div>
      </header>

      <form onSubmit={handleSave} className="max-w-6xl mx-auto p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg font-serif text-[#1e2a42]">Product Image</CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  className={`relative border-2 border-dashed rounded-xl p-6 text-center transition-colors ${
                    imagePreview ? "border-green-300 bg-green-50" : "border-gray-300 hover:border-[#1e2a42]"
                  }`}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={handleDrop}
                  data-testid="dropzone-image"
                >
                  {imagePreview ? (
                    <div className="relative">
                      <img
                        src={imagePreview}
                        alt="Product preview"
                        className="w-full rounded-lg max-h-64 object-contain"
                      />
                      <button
                        type="button"
                        onClick={() => { setImagePreview(null); setImageFile(null); }}
                        className="absolute top-2 right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
                        data-testid="button-remove-image"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="cursor-pointer block">
                      <ImagePlus className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-gray-600 text-sm">Drag & drop or click to upload</p>
                      <p className="text-gray-400 text-xs mt-1">JPG, PNG, GIF, WEBP (max 10MB)</p>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/gif,image/webp"
                        onChange={handleImageSelect}
                        className="hidden"
                        data-testid="input-image-file"
                      />
                    </label>
                  )}
                </div>

                {imagePreview && (
                  <Button
                    type="button"
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    className="w-full mt-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
                    data-testid="button-analyze-ai"
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 mr-2" />
                        Analyze with AI
                      </>
                    )}
                  </Button>
                )}
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg font-serif text-[#1e2a42]">Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="featured" className="text-sm text-gray-700">Featured Product</Label>
                  <Switch
                    id="featured"
                    checked={form.featured}
                    onCheckedChange={(val) => updateField("featured", val)}
                    data-testid="switch-featured"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="inStock" className="text-sm text-gray-700">In Stock</Label>
                  <Switch
                    id="inStock"
                    checked={form.inStock}
                    onCheckedChange={(val) => updateField("inStock", val)}
                    data-testid="switch-instock"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm text-gray-700">Item Number</Label>
                  <Input
                    value={form.itemNumber}
                    onChange={(e) => updateField("itemNumber", e.target.value)}
                    placeholder="LGA-0000"
                    data-testid="input-item-number"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg font-serif text-[#1e2a42]">Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-700">Product Name *</Label>
                    <Input
                      value={form.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      placeholder="Victorian Mahogany Writing Desk"
                      required
                      data-testid="input-product-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-700">Slug</Label>
                    <Input
                      value={form.slug}
                      onChange={(e) => updateField("slug", e.target.value)}
                      placeholder="victorian-mahogany-writing-desk"
                      data-testid="input-slug"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm text-gray-700">Short Description</Label>
                  <Input
                    value={form.shortDescription}
                    onChange={(e) => updateField("shortDescription", e.target.value)}
                    placeholder="A brief one-line summary"
                    data-testid="input-short-description"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm text-gray-700">Full Description *</Label>
                  <Textarea
                    value={form.description}
                    onChange={(e) => updateField("description", e.target.value)}
                    placeholder="Detailed description of the antique piece..."
                    rows={6}
                    required
                    data-testid="input-description"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-700">Price ($) *</Label>
                    <Input
                      type="number"
                      value={form.price || ""}
                      onChange={(e) => updateField("price", parseInt(e.target.value) || 0)}
                      placeholder="1500"
                      required
                      data-testid="input-price"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-700">Category *</Label>
                    <Select value={form.category} onValueChange={(val) => updateField("category", val)}>
                      <SelectTrigger data-testid="select-category">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {CATEGORIES.map((cat) => (
                          <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg font-serif text-[#1e2a42]">Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-700">Period</Label>
                    <Input
                      value={form.period}
                      onChange={(e) => updateField("period", e.target.value)}
                      placeholder="Victorian Era, c. 1870"
                      data-testid="input-period"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-700">Maker</Label>
                    <Input
                      value={form.maker}
                      onChange={(e) => updateField("maker", e.target.value)}
                      placeholder="Thomas Chippendale"
                      data-testid="input-maker"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-700">Material</Label>
                    <Input
                      value={form.material}
                      onChange={(e) => updateField("material", e.target.value)}
                      placeholder="Mahogany & Brass"
                      data-testid="input-material"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-700">Origin</Label>
                    <Input
                      value={form.origin}
                      onChange={(e) => updateField("origin", e.target.value)}
                      placeholder="England"
                      data-testid="input-origin"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-700">Style</Label>
                    <Input
                      value={form.style}
                      onChange={(e) => updateField("style", e.target.value)}
                      placeholder="Chippendale"
                      data-testid="input-style"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-700">Product Type</Label>
                    <Input
                      value={form.productType}
                      onChange={(e) => updateField("productType", e.target.value)}
                      placeholder="Writing Desk"
                      data-testid="input-product-type"
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label className="text-sm text-gray-700">Dimensions</Label>
                    <Input
                      value={form.dimensions}
                      onChange={(e) => updateField("dimensions", e.target.value)}
                      placeholder='30"H x 48"W x 24"D'
                      data-testid="input-dimensions"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setLocation("/admin")}
                data-testid="button-cancel"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-[#1e2a42] hover:bg-[#2a3a5c] px-8"
                disabled={saveMutation.isPending || isUploading}
                data-testid="button-save-product"
              >
                {saveMutation.isPending || isUploading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    {isEditing ? "Update Product" : "Create Product"}
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
