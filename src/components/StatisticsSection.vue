<script setup>
const stats = [
  { value: '600+', label: '# of total projects' },
  { value: '10+', label: 'Years in the business' },
  { value: '300+', label: 'Satisfied clients' },
  { value: '10+', label: 'Countries worked with' },
]
</script>

<template>
  <section class="section section-dark stats">
    <div class="container stats-grid">
      <div v-for="stat in stats" :key="stat.label" class="stat-item">
        <span class="stat-value">{{ stat.value }}</span>
        <span class="stat-label">{{ stat.label }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stats-grid {
  display: flex;
  justify-content: center;
  gap: 48px;
  flex-wrap: wrap;
}

.stat-item {
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.stat-value {
  font-size: 48px;
  font-weight: 800;
  line-height: 1.1;
  color: #fff;
}

.stat-label {
  font-size: 15px;
  color: var(--text-light);
}

@media (max-width: 767px) {
  .stats-grid {
    gap: 32px;
  }

  .stat-value {
    font-size: 36px;
  }
}
</style>
