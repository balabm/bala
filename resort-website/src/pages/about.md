---
layout: layouts/base.njk
title: About Nitz Resort
description: Discover the story and values of Nitz Resort
permalink: /about/
---

<div class="about-hero">
  <div style="text-align: center;">
    <h1>{{ title }}</h1>
    <p class="about-subtitle">Where Luxury Meets Serenity</p>
  </div>
</div>

<section class="section-dark" style="padding: 4.5rem 0;">
  <div class="section-inner about-content">
    <section class="about-section">
      <h2>The Nitz Story</h2>
      <p>
        Founded in 2012, Nitz Resort emerged from a vision to create an extraordinary beachfront 
        sanctuary where guests could escape the ordinary and embrace the extraordinary. Over more than 
        a decade, we have evolved into one of the region's most coveted luxury destinations, known for 
        impeccable service, stunning architecture, and an unwavering commitment to creating memorable 
        experiences.
      </p>
      <p>
        Every detail at Nitz has been carefully curated to reflect our philosophy: that true luxury 
        is not about excess, but about thoughtfulness, authenticity, and a genuine connection with our guests.
      </p>
    </section>

    <section class="about-section">
      <h2>Our Mission</h2>
      <p>
        At Nitz Resort, our mission is to deliver transformative hospitality experiences that exceed 
        expectations and create lasting memories. We are dedicated to:
      </p>
      <ul class="about-list">
        <li><strong>Excellence:</strong> Maintaining the highest standards in every aspect of service and amenities</li>
        <li><strong>Personalization:</strong> Understanding and anticipating the unique needs of each guest</li>
        <li><strong>Authenticity:</strong> Honoring local culture while providing world-class service</li>
        <li><strong>Sustainability:</strong> Protecting our coastal environment for future generations</li>
        <li><strong>Innovation:</strong> Continuously evolving to provide fresh, memorable experiences</li>
      </ul>
    </section>

    <section class="about-section">
      <h2>Our Core Values</h2>
      <p>
        The Nitz experience is built on core values that guide every decision we make:
      </p>
      <ul class="about-list">
        <li><strong>Elegance:</strong> Refined design meets coastal beauty in every corner</li>
        <li><strong>Warmth:</strong> Genuine hospitality that makes guests feel like family</li>
        <li><strong>Integrity:</strong> Honesty and transparency in all we do</li>
        <li><strong>Community:</strong> Supporting local artisans, suppliers, and charitable causes</li>
        <li><strong>Stewardship:</strong> Acting as guardians of our natural surroundings</li>
      </ul>
    </section>

    <section class="about-section">
      <h2>Gallery & Visual Tour</h2>
      <p>
        Explore the beauty and sophistication of Nitz through our comprehensive gallery. From our 
        stunning oceanfront architecture to meticulously appointed suites and world-class dining facilities, 
        discover what makes Nitz a destination unlike any other.
      </p>
      <div style="margin-top: 2rem; text-align: center;">
        <a href="/gallery/" class="btn btn-primary">Browse Our Gallery</a>
      </div>
    </section>

    <section class="about-section">
      <h2>Location & Access</h2>
      <p>
        Located at <strong>{{ site.address }}</strong>, Nitz Resort enjoys a prime oceanfront position 
        with easy access to major attractions and transportation hubs. Situated just minutes from pristine 
        beaches and vibrant local culture, we offer the perfect balance of tranquility and accessibility.
      </p>
      <p>
        Our dedicated concierge team is available 24/7 to arrange transportation, activity bookings, 
        dining reservations, and any special requests to make your stay truly exceptional.
      </p>
    </section>

    <section class="about-section">
      <h2>Why Choose Nitz?</h2>
      <p style="color: var(--gold); font-size: 1.1rem; font-weight: 600;">
        ✦ Oceanfront location with panoramic views<br>
        ✦ World-class accommodations and amenities<br>
        ✦ Award-winning culinary experiences<br>
        ✦ Personalized concierge service<br>
        ✦ Commitment to sustainability<br>
        ✦ Unforgettable memories guaranteed
      </p>
    </section>
  </div>
</section>
<section class="section-dark" style="padding: 0 0 4rem;">
  <div class="section-inner about-content">
    <section class="about-section about-highlight">
      <h2>Plan Your Visit</h2>
      <p>
        We're ready to help you design the perfect stay—whether it's a romantic weekend, a family adventure,
        or a corporate retreat. Our team can arrange airport transfers, bespoke dining, private excursions,
        water sports, and local cultural experiences.
      </p>
      <p style="margin-top: 1rem;">
        <strong>Getting Here:</strong> 45 minutes from the international airport, 20 minutes from the city center,
        and directly on the beach.
      </p>
    </section>

    <section class="about-section about-highlight">
      <h2>Contact Information</h2>
      <p><strong>📞 Phone:</strong> <a href="tel:{{ site.phone }}">{{ site.phone }}</a></p>
      <p><strong>📧 Email:</strong> <a href="mailto:{{ site.email }}">{{ site.email }}</a></p>
      <p><strong>📍 Address:</strong> {{ site.address }}</p>
      <p style="margin-top: 1rem;">
        <strong>Follow Us:</strong>
        <a href="{{ site.socialLinks.facebook }}" target="_blank" rel="noopener">Facebook</a> •
        <a href="{{ site.socialLinks.instagram }}" target="_blank" rel="noopener">Instagram</a> •
        <a href="{{ site.socialLinks.twitter }}" target="_blank" rel="noopener">Twitter</a>
      </p>
    </section>
  </div>
</section>

{% include 'components/enquiry-form.njk' %}
