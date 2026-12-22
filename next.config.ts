import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Vercelデプロイ用設定（静的エクスポート無効） */

  // 開発中に、同じWi-Fiのスマホから http://<MacのIP>:3000 で確認できるようにする（本番には影響しない）
  allowedDevOrigins: ["192.168.0.184", "192.168.*.*"],
};

export default nextConfig;