import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility to merge Tailwind CSS classes with clsx and tailwind-merge.
 * Supports class name arrays and objects.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}