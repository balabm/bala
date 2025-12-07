---
layout: layouts/base.njk
title: Nitz Amenities & Services
description: Explore the world-class amenities and personalized services at Nitz Resort
permalink: /amenities/
---

<section class="section-dark" style="padding: 4rem 0;">
  <div class="section-inner">
    <div class="section-header">
      <h1>{{ title }}</h1>
      <div class="section-divider"></div>
      <p class="section-subtitle" style="max-width: 800px; margin-left: auto; margin-right: auto;">
        At Nitz, luxury extends far beyond your room. We offer an extensive collection of world-class 
        amenities and personalized services designed to enhance every moment of your stay.
      </p>
    </div>

    <div class="amenities-grid">
      {% for amenity in site.amenities %}
      <div class="amenity-card">
        <div class="amenity-icon">{{ amenity.icon }}</div>
        <h3>{{ amenity.name }}</h3>
        <p>{{ amenity.description }}</p>
      </div>
      {% endfor %}
    </div>
  </div>
</section>

<section class="section-warm" style="padding: 4rem 0; text-align: center;">
  <div class="section-inner">
    <h2>Curated Experiences Await</h2>
    <div class="section-divider"></div>
    <p class="section-subtitle" style="max-width: 640px; margin-left: auto; margin-right: auto;">
      From sunrise yoga on the beach to sunset cocktails by the infinity pool, our team is dedicated 
      to crafting personalized experiences that reflect your preferences and desires. Contact our 
      concierge to arrange special activities and exclusive arrangements.
    </p>
    <div class="hero-cta">
      <a href="/rooms/" class="btn btn-primary">Explore Our Rooms</a>
      <a href="/gallery/" class="btn btn-primary">View Photos</a>
    </div>
  </div>
</section>

<section class="section-dark" style="padding: 4rem 0;">
  <div class="section-inner">
    <div class="section-header">
      <h2 class="section-title">Amenities in Action</h2>
      <div class="section-divider"></div>
    </div>
    <div class="gallery-grid-compact">
      <div class="gallery-item"><img src="/assets/images/dinning.jpg" alt="Fine dining at Nitz" loading="lazy"></div>
      <div class="gallery-item"><img src="/assets/images/building_outside_left.jpg" alt="Nitz outdoor spaces" loading="lazy"></div>
      <div class="gallery-item"><img src="/assets/images/Exe_suite_bathroom.jpg" alt="Spa and wellness facilities" loading="lazy"></div>
      <div class="gallery-item"><img src="/assets/images/buildlng_outside_right.jpg" alt="Nitz resort grounds" loading="lazy"></div>
    </div>
  </div>
</section>

{% include 'components/enquiry-form.njk' %}
