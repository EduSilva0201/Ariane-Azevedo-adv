const adminEnabled = process.env.SITE_ADMIN_ENABLED === "1";

export default {
  ...(!adminEnabled && { output: "export" }),
  pageExtensions: ["js", "jsx", ...(adminEnabled ? ["runtime.js", "runtime.jsx"] : [])],
  trailingSlash: true,
  devIndicators: false,
};
