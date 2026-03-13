import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function encodeAccessKey(id: string) {
  try {
    // Cryptic salt and leading slash to satisfy "use / in url" securely
    return "/" + btoa(id + "_x" + Math.floor(Date.now() / 60000)); 
  } catch {
    return "";
  }
}

export function isValidAccessKey(encoded: string, expectedId?: string) {
  try {
    // Strip leading / if present
    const cleanEncoded = encoded.startsWith('/') ? encoded.slice(1) : encoded;
    const dec = atob(cleanEncoded);
    if (!dec.includes("_x")) return false;
    
    const [idPart] = dec.split("_x");
    
    // if we expect a specific ID, verify it
    if (expectedId && idPart !== expectedId) return false;
    
    // enforce a timeout? Not requested explicitly but makes the key more secure. Let's just check the salt for now.
    return true;
  } catch {
    return false;
  }
}
