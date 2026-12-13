import logoSvg from "@/assets/brand/logo.svg?raw";

/** Share images can't read CSS variables, so the brand colours repeat here. */
export const OG_COLORS = {
  cream: "#f7f1ea",
  charcoal: "#4d4d4d",
  teal: "#99cccc",
};

/** The logo as an image node for satori, scaled to `width`. */
export const ogLogo = (width: number) => ({
  type: "img" as const,
  props: {
    src: `data:image/svg+xml;base64,${Buffer.from(logoSvg).toString("base64")}`,
    width,
    height: Math.round((width * 163.75) / 625),
  },
});
