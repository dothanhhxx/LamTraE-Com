import type { Metadata } from "next";
import "./guide.css";
import QrGuideHub from "@/components/info/QrGuideHub";
import { ProductApiService } from "@/services/products.api";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Phim giới thiệu & Kết nối Lam Trà",
  description:
    "Xem phim giới thiệu Lam Trà chất lượng Full HD 1080p và kết nối nhanh Fanpage Facebook, kênh TikTok, Zalo tư vấn.",
};

export default async function QrGuidePage({
  searchParams,
}: {
  searchParams: Promise<{ tra?: string; sp?: string }>;
}) {
  const params = await searchParams;
  const products = await ProductApiService.getAllProducts(false);
  const initialSlug = params.tra || params.sp;

  return <QrGuideHub products={products} initialSlug={initialSlug} />;
}

