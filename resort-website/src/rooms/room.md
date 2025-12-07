layout: layouts/room.njk
pagination:
  data: rooms
  size: 1
  alias: room
permalink: "/rooms/{{ room.id | slug }}/index.html"
eleventyComputed:
  title: "{{ room.name }}"
---
