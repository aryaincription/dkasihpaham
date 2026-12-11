import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title:"The Little Detective Files", description:"Seven people. Seven secret codes. Seven stories worth keeping." };
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
