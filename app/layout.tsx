import "./globals.css";
import type { Metadata, Viewport } from "next";
export const metadata: Metadata = { title: "Level Up", manifest: "/manifest.json", icons: { icon: "/icon-192.png", apple: "/icon-180.png" }, appleWebApp: { capable: true, title: "Level Up", statusBarStyle: "black-translucent" } };
export const viewport: Viewport = { themeColor: "#07070b", width: "device-width", initialScale: 1, maximumScale: 1, viewportFit: "cover" };
export default function R({ children }: { children: React.ReactNode }) { return <html lang="en" className="lite"><body>{children}</body></html>; }
