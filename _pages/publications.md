---
layout: default
permalink: /publications/
title: Publications
description: Papers on robot learning, manipulation, perception, and intelligent remanufacturing.
nav: true
nav_order: 2
---

<div class="paper-archive">
  <header class="archive-masthead">
    <h1>Publications</h1>
    <a href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}&amp;hl=en">Google Scholar <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>
  </header>

{% assign feature = site.data.research | where: 'id', 'eol3d' | first %}

  <section class="archive-feature" aria-labelledby="archive-feature-title">
    <div class="archive-feature-copy">
      <h2 id="archive-feature-title">{{ feature.name }}</h2>
      <p>Inside 66 desktop computers, one disassembly step at a time.</p>
      <div class="archive-feature-links">
        <a href="{{ feature.links.first.url }}">Read paper <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
        <a href="#liu2026eol3d">Publication details</a>
      </div>
    </div>
    <fieldset class="archive-plate">
      <legend class="sr-only">Explore EoL3D dataset views</legend>
      <input class="sr-only" type="radio" id="plate-cloud" name="dataset-view" checked>
      <label for="plate-cloud">Point cloud</label>
      <img src="{{ '/assets/img/research/eol3d/point-cloud.webp' | relative_url }}" alt="A Dell desktop reconstructed in 3D, with the components colored and separated." width="1200" height="900">
      <input class="sr-only" type="radio" id="plate-mask" name="dataset-view">
      <label for="plate-mask">Part masks</label>
      <img src="{{ '/assets/img/research/eol3d/masks.webp' | relative_url }}" alt="An overhead photo of an HP desktop with each visible component outlined and colored." width="1200" height="900">
      <input class="sr-only" type="radio" id="plate-views" name="dataset-view">
      <label for="plate-views">Camera views</label>
      <img src="{{ '/assets/img/research/eol3d/views.webp' | relative_url }}" alt="The same desktop recorded from four camera angles after one disassembly step." width="1200" height="900">
    </fieldset>
  </section>

  <section class="archive-index" aria-label="Publication index">
    {% include bib_search.liquid %}
    <div class="archive-years">
      {% bibliography --template bib_archive %}
    </div>
  </section>
</div>
