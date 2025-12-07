---
layout: layouts/base.njk
title: Nitz Gallery
description: Explore our collection of stunning photography showcasing the elegance and beauty of Nitz Resort
permalink: /gallery/
---

<section class="section-dark" style="padding: 4rem 0;">
  <div class="section-inner gallery-container">
    <div class="section-header">
      <h1>{{ title }}</h1>
      <div class="section-divider"></div>
      <p class="section-subtitle" style="max-width: 820px; margin-left: auto; margin-right: auto;">
        {{ description }}
      </p>
    </div>

    <div class="gallery-grid">
      <div class="gallery-item"><img src="/assets/images/building_outside_left.jpg" alt="Nitz Resort oceanfront exterior with warm lighting" loading="lazy"></div>
      <div class="gallery-item"><img src="/assets/images/buildlng_outside_right.jpg" alt="Stone facade and courtyard of Nitz Resort" loading="lazy"></div>
      <div class="gallery-item"><img src="/assets/images/Dealux_suite_bedroom_left.JPG" alt="Nitz Deluxe Suite bedroom" loading="lazy"></div>
      <div class="gallery-item"><img src="/assets/images/Dealux_suite_bathroom1.JPG" alt="Deluxe Suite bathroom detail" loading="lazy"></div>
      <div class="gallery-item"><img src="/assets/images/Dealux_suite_bathroom2.JPG" alt="Marble details in Deluxe bathroom" loading="lazy"></div>
      <div class="gallery-item"><img src="/assets/images/Dealux_suite_bathroom3.JPG" alt="Soaking tub in Deluxe Suite" loading="lazy"></div>
      <div class="gallery-item"><img src="/assets/images/Dealux_suite_bathroom4.JPG" alt="Rainfall shower in Deluxe bathroom" loading="lazy"></div>
      <div class="gallery-item"><img src="/assets/images/Dealux_suite_bathroom_eentry.JPG" alt="Bathroom entry of Deluxe Suite" loading="lazy"></div>
      <div class="gallery-item"><img src="/assets/images/Exe_suite_bedroom_left.JPG" alt="Executive Suite bedroom left view" loading="lazy"></div>
      <div class="gallery-item"><img src="/assets/images/Exe_suite_bedroom_right.JPG" alt="Executive Suite bedroom right view" loading="lazy"></div>
      <div class="gallery-item"><img src="/assets/images/Exe_suite_bathroom.jpg" alt="Executive Suite spa bathroom" loading="lazy"></div>
      <div class="gallery-item"><img src="/assets/images/dinning.jpg" alt="Nitz signature dining experience" loading="lazy"></div>
    </div>
  </div>
</section>

{% include 'components/enquiry-form.njk' %}
