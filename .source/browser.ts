// @ts-nocheck
import { browser } from 'fumadocs-mdx/runtime/browser';
import type * as Config from '../source.config';

const create = browser<typeof Config, import("fumadocs-mdx/runtime/types").InternalTypeConfig & {
  DocData: {
  }
}>();
const browserCollections = {
  docs: create.doc("docs", {"contributing.mdx": () => import("../content/docs/contributing.mdx?collection=docs"), "index.mdx": () => import("../content/docs/index.mdx?collection=docs"), "theming.mdx": () => import("../content/docs/theming.mdx?collection=docs"), "components/accordion.mdx": () => import("../content/docs/components/accordion.mdx?collection=docs"), "components/alert.mdx": () => import("../content/docs/components/alert.mdx?collection=docs"), "components/button.mdx": () => import("../content/docs/components/button.mdx?collection=docs"), "components/card.mdx": () => import("../content/docs/components/card.mdx?collection=docs"), "components/carousel.mdx": () => import("../content/docs/components/carousel.mdx?collection=docs"), "components/form.mdx": () => import("../content/docs/components/form.mdx?collection=docs"), "components/index.mdx": () => import("../content/docs/components/index.mdx?collection=docs"), "getting-started/cli.mdx": () => import("../content/docs/getting-started/cli.mdx?collection=docs"), "getting-started/installation.mdx": () => import("../content/docs/getting-started/installation.mdx?collection=docs"), "getting-started/registry.mdx": () => import("../content/docs/getting-started/registry.mdx?collection=docs"), }),
};
export default browserCollections;