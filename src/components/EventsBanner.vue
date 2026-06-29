<script setup>
const products = [
  {
    title: 'Onsite',
    description: 'End-to-end digital registration for events of any scale. Check-in, badge printing, and real-time attendance tracking.',
  },
  {
    title: 'Raffle',
    description: 'Automated raffle draw system for hybrid and in-person events. Real-time entries, digital prizes, and engaging on-screen animations.',
  },
  {
    title: 'Conference',
    description: 'Dedicated mobile app for your event. Schedules, speaker profiles, maps, and push notifications — all in one place.',
  },
]
</script>

<template>
  <section class="section">
    <div class="container">
      <h2 id="events" class="section-title">ThinkBIT Events</h2>
      <p class="events-subtitle">Power your events with registration, raffle, and conference tools built for every moment.</p>
      <div class="events-grid">
        <article v-for="product in products" :key="product.title" class="event-card">
          <h3 class="event-title">{{ product.title }}</h3>
          <p class="event-desc">{{ product.description }}</p>
          <a href="#contact" class="card-link">LEARN MORE</a>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section-title {
  text-align: center;
  font-size: 40px;
  font-weight: 700;
  line-height: 1.3;
  color: var(--primary);
  margin: 0 auto 8px;
}

.events-subtitle {
  text-align: center;
  font-size: 18px;
  color: var(--text-body);
  max-width: 600px;
  margin: 0 auto 48px;
}

.events-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.event-card {
  text-align: center;
  padding: 32px 24px;
  border-radius: var(--border-radius-card);
  border: 1px solid var(--bg-alt);
  transition: box-shadow 0.3s, transform 0.3s var(--ease-out-quart);
}

.event-card:hover {
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  transform: translateY(-4px);
}

.event-title {
  font-size: 24px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--primary);
  margin-bottom: 8px;
}

.event-desc {
  font-size: 16px;
  color: var(--text-body);
  margin-bottom: 16px;
}

.card-link {
  font-size: 14px;
  font-weight: 600;
  color: var(--secondary);
  letter-spacing: 0.5px;
  transition: opacity 0.2s;
}

.card-link:hover {
  opacity: 0.7;
}

@media (max-width: 767px) {
  .section-title {
    font-size: 28px;
    margin-bottom: 32px;
  }

  .events-grid {
    grid-template-columns: 1fr;
  }
}
</style>
