import { Product } from "@/shared/schema";
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getFirstImage(product?: Product | null): string {
  if (!product?.images) return "/placeholder.png";
  try {
    const arr: string[] = JSON.parse(product.images.replace(/'/g, '"'));
    return arr?.[0] || arr?.[1] || "/placeholder.png";
  } catch {
    return "/placeholder.png";
  }
}