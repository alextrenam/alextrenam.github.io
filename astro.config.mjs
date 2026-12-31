// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from "@astrojs/markdown-remark";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

import { katexMacros } from "./katex_macros.js";

// https://astro.build/config

export default defineConfig({
    markdown: {
        processor: unified({
            remarkPlugins: [remarkMath],
            rehypePlugins: [
	        [rehypeKatex, {
	            macros: katexMacros,	     
	        }],
	    ],
	}),
    },
});
