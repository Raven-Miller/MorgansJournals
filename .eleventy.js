import eleventyNavigationPlugin from "@11ty/eleventy-navigation";
import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("styles/style.css");
  eleventyConfig.addPassthroughCopy("script.js");
  eleventyConfig.addPassthroughCopy("images");

  eleventyConfig.addCollection("collection", function (collectionApi) {
    return collectionApi.getFilteredByTag("collection");
  });

  eleventyConfig.addPlugin(eleventyNavigationPlugin);
  eleventyConfig.addPlugin(HtmlBasePlugin);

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

COLLECTION ITEM FRONTMATTER LIST

"photoFolders":
---
title: "Lake Winston"
layout: base.njk
permalink: "/photos/{{ title | slug }}/"
tags: photoFolders
eleventyNavigation:
  key: Lake Winston
  parent: Photos
---

"babblingEntries","ventEntries", "listEntries":
---
title: "Babbling Test"
layout: base.njk
permalink: "/{{ title | slug }}/"
tags: tag
des: "this is a test"
fakeDate: 10/12/80
type: page
eleventyNavigation:
  key: Babbling Test
  parent: Babbling
---
*/
