import eleventyNavigationPlugin from "@11ty/eleventy-navigation";
import { HtmlBasePlugin } from "@11ty/eleventy";
import * as cheerio from "cheerio";

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("styles/style.css");
  eleventyConfig.addPassthroughCopy("script.js");
  eleventyConfig.addPassthroughCopy("images");

  eleventyConfig.addCollection("collection", function (collectionApi) {
    return collectionApi.getFilteredByTag("collection");
  });

  eleventyConfig.addPlugin(eleventyNavigationPlugin);
  eleventyConfig.addPlugin(HtmlBasePlugin);

  // excerpt stuff
  eleventyConfig.setFrontMatterParsingOptions({
    excerpt: true,
    excerpt_separator: "<!-- excerpt -->",
  });

  eleventyConfig.addFilter("highestNavParent", (html) => {
    if (!html || typeof html !== "string") return [];

    const $ = cheerio.load(html, null, false);
    const breadcrumbElements = $("div.breadcrumbs a");
    const highestBreadcrumbElement = breadcrumbElements.eq(0);
    const test = "global data is working";
    return console.log(highestBreadcrumbElement.text());
  });

  return {
    htmlTemplateEngine: "njk",
    pathPrefix: "/MorgansJournals/",

    dir: {
      input: ".",
      output: "_site",
    },
  };
}

/*
COLLECTION TAG LIST
"photoFolders" -- for the folders in the photos section
"babblingEntries" -- for the entries in the babbling section
"ventEntries"
"listEntries"

COLLECTION KEYS
photos: "Photos"
vent: "Vent"
babbling: "Babbling"
lists: "Lists"

COLLECTION ITEM FRONTMATTER LIST

"photoFolders":
---
title: "VAR"
layout: base.njk
permalink: "/photos/{{ title | slug }}/"
tags: photoFolders
eleventyNavigation: {"key":"VAR", "parent":"Photos"}
---

"babblingEntries","ventEntries", "listEntries":
---
title: "VAR"
layout: base.njk
permalink: "/VAR/{{ title | slug }}/"
tags: VAR Entries
des: "VAR"
fakeDate: VAR
type: page / folder
eleventyNavigation: {"key":"VAR", "parent":"VAR"}
---
note: ventEntries have 'tws' property, pinned posts have 'pinned' property

FOR FOLDERS

folder parent page:

'folderTag: tagHere'


for sub pages in folder:

'tags: ["mainTag","tagHere"]'
'eleventyExcludeFromCollections: ["mainTag"]'
where mainTag is for babbling, lists, or vent Entries

*/
