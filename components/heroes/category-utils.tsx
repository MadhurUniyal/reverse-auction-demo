import {
  Car,
  Home,
  Palette,
  Watch,
  Package,
  Gem,
  Shirt,
  Laptop,
  Book,
  Music,
  Camera,
  Utensils,
  Sofa,
  Dumbbell,
  Plane,
  LucideIcon,
} from "lucide-react";

/**
 * Dynamically maps a category handle to its corresponding Lucide icon
 * based on keywords in the handle name. No hardcoding required!
 */
export function getCategoryIcon(handle: string): LucideIcon {
  if (!handle) return Package;

  const lowerHandle = handle.toLowerCase();

  // Smart keyword-based matching
  if (
    lowerHandle.includes("vehicle") ||
    lowerHandle.includes("car") ||
    lowerHandle.includes("auto") ||
    lowerHandle.includes("truck") ||
    lowerHandle.includes("bike")
  ) {
    return Car;
  }
  if (
    lowerHandle.includes("real") ||
    lowerHandle.includes("estate") ||
    lowerHandle.includes("property") ||
    lowerHandle.includes("home") ||
    lowerHandle.includes("house")
  ) {
    return Home;
  }
  if (
    lowerHandle.includes("art") ||
    lowerHandle.includes("paint") ||
    lowerHandle.includes("collectible") ||
    lowerHandle.includes("antique")
  ) {
    return Palette;
  }
  if (
    lowerHandle.includes("watch") ||
    lowerHandle.includes("jewelry") ||
    lowerHandle.includes("jewel") ||
    lowerHandle.includes("diamond")
  ) {
    return Watch;
  }
  if (
    lowerHandle.includes("gem") ||
    lowerHandle.includes("stone") ||
    lowerHandle.includes("crystal")
  ) {
    return Gem;
  }
  if (
    lowerHandle.includes("cloth") ||
    lowerHandle.includes("fashion") ||
    lowerHandle.includes("apparel") ||
    lowerHandle.includes("wear")
  ) {
    return Shirt;
  }
  if (
    lowerHandle.includes("electron") ||
    lowerHandle.includes("computer") ||
    lowerHandle.includes("laptop") ||
    lowerHandle.includes("tech")
  ) {
    return Laptop;
  }
  if (
    lowerHandle.includes("book") ||
    lowerHandle.includes("literature") ||
    lowerHandle.includes("magazine")
  ) {
    return Book;
  }
  if (
    lowerHandle.includes("music") ||
    lowerHandle.includes("instrument") ||
    lowerHandle.includes("audio")
  ) {
    return Music;
  }
  if (
    lowerHandle.includes("camera") ||
    lowerHandle.includes("photo") ||
    lowerHandle.includes("video")
  ) {
    return Camera;
  }
  if (
    lowerHandle.includes("food") ||
    lowerHandle.includes("kitchen") ||
    lowerHandle.includes("cook")
  ) {
    return Utensils;
  }
  if (
    lowerHandle.includes("furniture") ||
    lowerHandle.includes("sofa") ||
    lowerHandle.includes("chair") ||
    lowerHandle.includes("table")
  ) {
    return Sofa;
  }
  if (
    lowerHandle.includes("sport") ||
    lowerHandle.includes("fitness") ||
    lowerHandle.includes("gym") ||
    lowerHandle.includes("exercise")
  ) {
    return Dumbbell;
  }
  if (
    lowerHandle.includes("travel") ||
    lowerHandle.includes("tour") ||
    lowerHandle.includes("vacation") ||
    lowerHandle.includes("flight")
  ) {
    return Plane;
  }

  // Default fallback for any category
  return Package;
}
