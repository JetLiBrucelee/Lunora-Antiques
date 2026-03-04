import { Clock, GlassWater, Award, Flower2, Armchair, Palette, Gem, Lamp, Layers } from "lucide-react";

export const categoryIcons: Record<string, typeof Clock> = {
  "Clocks": Clock,
  "Glass": GlassWater,
  "Silver": Award,
  "Porcelain & Ceramics": Flower2,
  "Furniture": Armchair,
  "Decorative Arts": Palette,
  "Jewelry": Gem,
  "Lighting": Lamp,
  "Rugs & Textiles": Layers,
};

export const categoryColors: Record<string, { bg: string; icon: string }> = {
  "Clocks": { bg: "from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30", icon: "text-amber-300 dark:text-amber-700" },
  "Glass": { bg: "from-sky-50 to-blue-50 dark:from-sky-950/30 dark:to-blue-950/30", icon: "text-sky-300 dark:text-sky-700" },
  "Silver": { bg: "from-slate-100 to-gray-100 dark:from-slate-900/50 dark:to-gray-900/50", icon: "text-slate-300 dark:text-slate-600" },
  "Porcelain & Ceramics": { bg: "from-rose-50 to-pink-50 dark:from-rose-950/30 dark:to-pink-950/30", icon: "text-rose-200 dark:text-rose-800" },
  "Furniture": { bg: "from-orange-50 to-amber-50 dark:from-orange-950/30 dark:to-amber-950/30", icon: "text-orange-200 dark:text-orange-800" },
  "Decorative Arts": { bg: "from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30", icon: "text-emerald-200 dark:text-emerald-800" },
  "Jewelry": { bg: "from-violet-50 to-purple-50 dark:from-violet-950/30 dark:to-purple-950/30", icon: "text-violet-200 dark:text-violet-800" },
  "Lighting": { bg: "from-yellow-50 to-amber-50 dark:from-yellow-950/30 dark:to-amber-950/30", icon: "text-yellow-200 dark:text-yellow-800" },
  "Rugs & Textiles": { bg: "from-red-50 to-rose-50 dark:from-red-950/30 dark:to-rose-950/30", icon: "text-red-200 dark:text-red-800" },
};

export const defaultColors = {
  bg: "from-stone-100 to-stone-50 dark:from-stone-900/50 dark:to-stone-800/50",
  icon: "text-stone-300 dark:text-stone-600",
};
