import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "عروب المهيزع — أعمال التصميم",
    short_name: "عروب المهيزع",
    description: "أصمّم تجارب بصرية تدعم التحوّل المؤسسي وصناعة القرار",
    start_url: "/",
    display: "standalone",
    background_color: "#05060a",
    theme_color: "#05060a",
    lang: "ar",
    dir: "rtl",
  };
}
