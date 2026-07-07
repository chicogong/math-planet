import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Math Planet | 数学星球",
    short_name: "Math Planet",
    description: "面向 3-12 岁孩子的数学思维小游戏：数感、运算、空间、逻辑和生活数学。",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#f0f9ff",
    theme_color: "#0284c7",
    categories: ["education", "games", "kids"],
    lang: "zh-CN",
    icons: [
      {
        src: "/icon?size=192",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon?size=192",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon?size=512",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon?size=512",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "凑十星星",
        short_name: "凑十",
        description: "快速找到和为 10 的数字组合。",
        url: "/games/make-10",
        icons: [{ src: "/icon?size=192", sizes: "192x192", type: "image/png" }],
      },
      {
        name: "生活超市",
        short_name: "超市",
        description: "在购物、预算和找零中练习真实数学。",
        url: "/games/life-market",
        icons: [{ src: "/icon?size=192", sizes: "192x192", type: "image/png" }],
      },
      {
        name: "家长说明",
        short_name: "家长",
        description: "了解 Math Planet 的学习建议和隐私说明。",
        url: "/parents",
        icons: [{ src: "/icon?size=192", sizes: "192x192", type: "image/png" }],
      },
    ],
  };
}
