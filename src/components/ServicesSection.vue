<script setup>
const services = [
  {
    title: 'Outsource teams',
    description: 'Access vetted industry professionals who integrate with your team in weeks. Scale your engineering capacity without the overhead of hiring.',
  },
  {
    title: 'Websites',
    description: 'SEO-first, mobile-optimized websites built for performance. We design and develop with your conversion goals in mind.',
  },
  {
    title: 'Web Apps',
    description: 'Polished, secure, and scalable web applications. From internal tools to customer-facing platforms, we deliver production-ready solutions.',
  },
  {
    title: 'Mobile Apps',
    description: 'Intuitive mobile experiences that captivate users and drive engagement. Native and cross-platform development tailored to your audience.',
  },
  {
    title: 'Games and Asset Production',
    description: 'Engaging and visually stunning mobile games. Full-cycle production from concept art to launch and live operations.',
  },
]
</script>

<template>
  <section class="section section-alt">
    <div class="container">
      <h2 id="services" class="section-title">FROM IDEA TO LAUNCH</h2>
      <div class="services-grid">
        <article v-for="service in services" :key="service.title" class="service-card">
          <h3 class="card-title">{{ service.title }}</h3>
          <p class="card-desc">{{ service.description }}</p>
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
  margin-bottom: 48px;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
}

.service-card {
  background: var(--bg-main);
  padding: 24px;
  border-radius: var(--border-radius-card);
  transition: box-shadow 0.3s, transform 0.3s var(--ease-out-quart);
  display: flex;
  flex-direction: column;
}

.service-card:hover {
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  transform: translateY(-4px);
}

.card-title {
  font-size: 24px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--primary);
  margin-bottom: 12px;
}

.card-desc {
  font-size: 16px;
  color: var(--text-body);
  margin-bottom: 16px;
  flex: 1;
}

.card-link {
  font-size: 14px;
  font-weight: 600;
  color: var(--secondary);
  letter-spacing: 0.5px;
  transition: opacity 0.2s;
  align-self: flex-start;
}

.card-link:hover {
  opacity: 0.7;
}

@media (max-width: 767px) {
  .section-title {
    font-size: 28px;
    margin-bottom: 32px;
  }

  .services-grid {
    grid-template-columns: 1fr;
  }
}
</style>
