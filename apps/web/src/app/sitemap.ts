import { seo } from "~/lib/seo";

const sitemap = () => seo.buildSitemap([{ path: "/", priority: 1 }]);

export default sitemap;
