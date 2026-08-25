import { Cairo, Poppins } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata = {
  title: "BrandMe | وكالة التسويق الرقمي والبرمجة والتصميم",
  description:
    "BrandMe وكالة رقمية متكاملة متخصصة في التسويق الرقمي، البرمجة، التصميم الإبداعي. نخدم أكثر من 230 عميل في 12 دولة بمعدل رضا 99%.",
  keywords:
    "وكالة تسويق رقمي, تصميم مواقع, برمجة تطبيقات, brandme, SEO, تسويق اجتماعي",
  authors: [{ name: "BrandMe Agency" }],
  robots: "index, follow",
  openGraph: {
    type: "website",
    title: "BrandMe | وكالة التسويق الرقمي",
    description: "وكالة رقمية متكاملة للتسويق والبرمجة والتصميم",
    url: "https://brandmeofficial.com/",
    locale: "ar_SA",
    alternateLocale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "BrandMe | وكالة التسويق الرقمي",
    description: "وكالة رقمية متكاملة - 230+ عميل في 12 دولة",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${poppins.variable}`}
    >
      <body className="font-cairo antialiased bg-white text-gray-900" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
