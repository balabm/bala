---
layout: layouts/base.njk
title: Nitz Rooms & Suites
description: Discover our collection of elegant rooms, suites, villas and exclusive experiences
permalink: /rooms/
---

<section class="section-dark" style="padding-top: 3.5rem; padding-bottom: 4.5rem;">
  <div class="section-inner rooms-container">
    <div class="section-header">
      <h1>{{ title }}</h1>
      <div class="section-divider"></div>
      <p class="section-subtitle">{{ description }}</p>
      <p class="section-subtitle" style="margin-top: 1.5rem; max-width: 800px; margin-left: auto; margin-right: auto;">
        At Nitz, every accommodation is a masterpiece of design and comfort, offering an 
        unparalleled blend of luxury, sophistication, and personal service.
      </p>
    </div>

    <div class="rooms-grid">
      {% for room in rooms %}
      <div class="room-card">
        <img src="{{ room.images[0] }}" alt="{{ room.name }}" class="room-card-image" loading="lazy">
        <div class="room-card-content">
          <h3 class="room-card-name">{{ room.name }}</h3>
          <p class="room-card-desc">{{ room.shortDescription }}</p>
          <div class="room-card-meta">
            <span>{{ room.size }}</span>
            <span>•</span>
            <span>{{ room.occupancy }} guests max</span>
          </div>
          <ul class="room-amenities">
            {% for amenity in room.amenities | slice(0, 3) %}
            <li>{{ amenity }}</li>
            {% endfor %}
          </ul>
          <div class="room-card-gallery">
            {% for image in room.images | slice(0, 3) %}
            <div class="room-thumb">
              <img src="{{ image }}" alt="{{ room.name }} photo {{ loop.index }}" loading="lazy">
            </div>
            {% endfor %}
          </div>
          <div class="room-card-footer">
            <span class="room-price">{{ room.price | price }}</span>
            <a href="/rooms/{{ room.id }}/" class="btn btn-primary">Explore</a>
          </div>
        </div>
      </div>
      {% endfor %}
    </div>
  </div>
</section>

<section class="section-warm" style="padding: 4rem 0;">
  <div class="section-inner" style="text-align: center;">
    <h2>Experience Nitz Luxury</h2>
    <div class="section-divider"></div>
    <p class="section-subtitle">
      Whether you choose our Deluxe Suite for an intimate escape, our Executive Suite for business and leisure, 
      or our stunning Oceanfront Villa for the ultimate in privacy, you'll discover that every detail at Nitz 
      has been thoughtfully designed for your comfort and satisfaction.
    </p>
    <div class="hero-cta" style="margin-top: 2rem;">
      <a href="/gallery/" class="btn btn-primary">View Photos</a>
      <a href="/contact/" class="btn btn-primary">Make a Reservation</a>
    </div>
  </div>
</section>

{% include 'components/enquiry-form.njk' %}
