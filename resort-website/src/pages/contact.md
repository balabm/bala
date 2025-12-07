---
layout: layouts/base.njk
title: Contact Nitz Resort
description: Get in touch with our team for reservations, inquiries, or special requests
permalink: /contact/
---

<section class="section-dark" style="padding: 4rem 0;">
  <div class="section-inner" style="max-width: 960px;">
    <div class="section-header">
      <h1>{{ title }}</h1>
      <div class="section-divider"></div>
      <p class="section-subtitle">
        Our dedicated team is ready to assist you with reservations, group bookings, events, or any special requests. 
        We're here to make your Nitz experience unforgettable.
      </p>
    </div>

    <div class="contact-grid">
      <div class="amenity-card">
        <h3>📞 Call Our Reservations Team</h3>
        <p><a href="tel:{{ site.phone }}" class="contact-link">{{ site.phone }}</a></p>
        <p class="contact-meta">Available 24/7 for booking and inquiries</p>
      </div>
      <div class="amenity-card">
        <h3>📧 Email Us</h3>
        <p><a href="mailto:{{ site.email }}" class="contact-link">{{ site.email }}</a></p>
        <p class="contact-meta">We respond within 2 hours during business hours</p>
      </div>
      <div class="amenity-card">
        <h3>📍 Visit Nitz</h3>
        <p style="color: var(--muted);">{{ site.address }}</p>
        <p class="contact-meta">Direct oceanfront location, easy airport access</p>
      </div>
      <div class="amenity-card">
        <h3>🕐 Business Hours</h3>
        <p style="color: var(--muted);">
          Mon-Fri: 7:00 AM - 11:00 PM<br>
          Sat-Sun: 7:00 AM - 12:00 AM<br>
          24/7 Concierge for Guests
        </p>
      </div>
    </div>

    <div class="contact-highlight">
      <h3 style="color: var(--gold);">✦ Planning Your Escape ✦</h3>
      <p style="color: var(--muted);">
        Whether you're looking for a romantic weekend getaway, family adventure, or corporate retreat, 
        Nitz Resort is the perfect destination. Our concierge team specializes in creating customized experiences 
        tailored to your preferences. <a href="/gallery/" style="color: var(--gold); text-decoration: underline;">Explore our gallery</a> 
        to get inspired, or reach out to discuss your perfect stay.
      </p>
    </div>

    <h2 class="section-title" style="margin-top: 3rem; color: var(--gold);">Send us a Message</h2>
    {% include 'components/enquiry-form.njk' %}
  </div>
</section>
