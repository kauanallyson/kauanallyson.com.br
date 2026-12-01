import type { NextConfig } from "next";

const standalone = process.env.NEXT_BUILD_STANDALONE === "1";

const nextConfig: NextConfig = {
	output: standalone ? "standalone" : "export",
	images: { unoptimized: !standalone },
	reactCompiler: true,
	turbopack: {
		rules: {
			"*.css": {
				loaders: ["@tailwindcss/turbopack"],
				as: "*.css",
			},
		},
	},
};

export default nextConfig;
