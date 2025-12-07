---
layout: layouts/base.njk
title: Home
---

<section class="hero">
  <div class="hero-content">
    <div class="hero-badge">
      <span>✨ Premium Beachfront Destination</span>
    </div>
    <h1 class="hero-title">Nitz Resort</h1>
    <p class="hero-subtitle">Where Luxury Meets Serenity</p>
    <p class="hero-description">{{ site.description }}</p>
    <div class="hero-cta">
      <a href="/rooms/" class="btn btn-primary btn-large">Discover Luxury</a>
      <a href="/contact/" class="btn btn-secondary btn-large">Reserve Now</a>
    </div>
  </div>
</section>

<section class="featured-rooms">
  <div class="section-inner">
    <div class="section-header">
      <h2 class="section-title">Curated Luxury Experiences</h2>
      <div class="section-divider"></div>
      <p class="section-subtitle">Each of our exceptional suites is designed for the discerning traveler</p>
    </div>

    <div class="rooms-grid">
      {% for room in rooms %}
        {% if room.featured %}
        <div class="room-card">
          <img src="{{ room.images[0] }}" alt="{{ room.name }}" class="room-card-image" loading="lazy">
          <div class="room-card-content">
            <h3 class="room-card-name">{{ room.name }}</h3>
            <p class="room-card-desc">{{ room.shortDescription }}</p>
            <div class="room-card-meta">
              <span>📐 {{ room.size }}</span>
              <span>•</span>
              <span>👥 {{ room.occupancy }} guests</span>
            </div>
            <div class="room-card-footer">
              <div class="room-card-price">
                <span class="price-label">From</span>
                <span class="room-price">{{ room.price | price }}</span>
              </div>
              <a href="/rooms/{{ room.id }}/" class="btn btn-primary">View Suite</a>
            </div>
          </div>
        </div>
        {% endif %}
      {% endfor %}
    </div>
  </div>
</section>

<section class="resort-intro" style="padding: 6rem 2rem; background: var(--bg-2);">
  <div style="max-width: 1000px; margin: 0 auto;">
    <div class="section-header">
      <h2 class="section-title">Your Perfect Escape Awaits</h2>
      <div class="section-divider"></div>
      <p class="section-subtitle" style="max-width: 800px; margin-left: auto; margin-right: auto; line-height: 1.8;">
        Nitz Resort is a premier beachfront destination where sophistication meets natural beauty. 
        Our commitment to excellence extends to every aspect of your stay—from our meticulously 
        appointed rooms to our world-class dining experiences. Create unforgettable memories in our sanctuary of luxury.
      </p>
    </div>
    <div class="hero-cta" style="margin-top: 2rem;">
      <a href="/gallery/" class="btn btn-primary">📸 View Gallery</a>
      <a href="/amenities/" class="btn btn-secondary">🏨 Explore Amenities</a>
      <a href="/about/" class="btn btn-secondary">📖 Our Story</a>
    </div>
  </div>
</section>

<section class="gallery-preview" style="padding: 6rem 2rem; background: var(--panel);">
  <div style="max-width: 1200px; margin: 0 auto;">
    <div class="section-header">
      <h2 class="section-title">Glimpse of Paradise</h2>
      <div class="section-divider"></div>
      <p class="section-subtitle">Explore the beauty and elegance of Nitz Resort</p>
    </div>

    <div class="gallery-grid-preview">
      <div class="gallery-preview-item">
        <img src="/assets/images/building_outside_left.jpg" alt="Resort exterior" loading="lazy">
      </div>
      <div class="gallery-preview-item">
        <img src="/assets/images/Dealux_suite_bedroom_left.JPG" alt="Deluxe bedroom" loading="lazy">
      </div>
      <div class="gallery-preview-item">
        <img src="/assets/images/Exe_suite_bathroom.jpg" alt="Executive bathroom" loading="lazy">
      </div>
      <div class="gallery-preview-item">
        <img src="/assets/images/dinning.jpg" alt="Dining" loading="lazy">
      </div>
    </div>

    <div style="text-align: center; margin-top: 3rem;">
      <a href="/gallery/" class="btn btn-primary btn-large">🎨 View Full Gallery</a>
    </div>
  </div>
</section>

<section style="padding: 5rem 2rem; background: var(--bg-2);">
  <div class="section-inner">
    <div class="section-header">
      <h2 class="section-title">Why Choose Nitz?</h2>
      <div class="section-divider"></div>
    </div>
    
    <div class="features-grid">
      <div class="feature-card">
        <div class="feature-icon">🏆</div>
        <h3 class="feature-title">World-Class Service</h3>
        <p class="feature-description">Personalized attention to every detail with our dedicated hospitality team</p>
      </div>
      <div class="feature-card">
        <div class="feature-icon-badge" style="color: #0EA5E9;">🌊</div>
        <h3 class="feature-title">Oceanfront Location</h3>
        <p class="feature-description">Pristine beaches and breathtaking sunset views from every suite</p>
      </div>
      <div class="feature-card">
        <div class="feature-icon">✨</div>
        <h3 class="feature-title">Luxury Experiences</h3>
        <p class="feature-description">Curated moments you'll never forget with world-class amenities</p>
      </div>
    </div>
  </div>
</section>

<section class="amenities section-dark">
  <div class="section-inner">
    <div class="section-header">
      <h2 class="section-title">Our Amenities & Services</h2>
      <div class="section-divider"></div>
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

<section class="section-warm" style="text-align: center;">
  <div class="section-inner" style="padding: 4rem 1.5rem;">
    <h2>Ready for Your Perfect Getaway?</h2>
    <div class="section-divider"></div>
    <p style="margin-bottom: 2rem; font-size: 1.1rem;">
      Browse our collection of rooms and find your ideal accommodation.
    </p>
    <a href="/rooms/" class="btn btn-primary" style="padding: 1rem 2.2rem; font-size: 1.05rem;">
      View All Rooms
    </a>
  </div>
</section>

{% include 'components/enquiry-form.njk' %}
