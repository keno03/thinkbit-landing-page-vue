<script setup>
import heroImage from '../assets/hero.png'
</script>

<template>
  <section id="hero" class="hero section">
    <div class="container hero-grid">
      <div class="hero-content">
        <h1 class="hero-title">Let's launch your software!</h1>
        <p class="hero-subtitle">Trusted by Enterprises, Government Agencies, NGOs, SMEs, and Startups</p>
        <a href="#contact" class="hero-cta">INQUIRE NOW</a>
      </div>
      <div class="hero-visual">
        <img :src="heroImage" alt="ThinkBIT Solutions — software development team at work" class="hero-image" />
      </div>
    </div>
    <div class="social-proof">
      <div class="container social-proof-inner">
        <span>Hotel 101</span>
        <span class="sep">|</span>
        <span>PhilHealth</span>
        <span class="sep">|</span>
        <span>Ogilvy</span>
        <span class="sep">|</span>
        <span>UNDP</span>
        <span class="sep">|</span>
        <span>Globe</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding-bottom: 0;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: center;
  min-height: 500px;
}

.hero-content {
  max-width: 560px;
}

.hero-title {
  font-size: 56px;
  font-weight: 800;
  line-height: 1.2;
  color: var(--primary);
  margin-bottom: 20px;
  animation: fade-in-up 600ms var(--ease-out-quart) both;
}

.hero-subtitle {
  font-size: 18px;
  color: var(--text-body);
  margin-bottom: 32px;
  line-height: 1.6;
  animation: fade-in-up 600ms var(--ease-out-quart) 150ms both;
}

.hero-cta {
  display: inline-flex;
  align-items: center;
  padding: 14px 36px;
  background: var(--secondary);
  color: #fff;
  font-size: 15px;
  font-weight: 700;
  border-radius: var(--border-radius-pill);
  letter-spacing: 0.5px;
  transition: opacity 0.2s, transform 0.2s var(--ease-out-quart);
  animation: fade-in-up 600ms var(--ease-out-quart) 300ms both;
}

.hero-cta:hover {
  opacity: 0.9;
  transform: scale(1.03);
}

.hero-cta:active {
  transform: scale(0.97);
}

.hero-visual {
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-image {
  width: 100%;
  max-width: 480px;
  border-radius: var(--border-radius-card);
  object-fit: cover;
  animation: fade-in-up 600ms var(--ease-out-quart) 450ms both;
}

.social-proof {
  background: var(--bg-alt);
  padding: 24px 0;
  margin-top: 80px;
}

.social-proof-inner {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
  font-size: 15px;
  font-weight: 500;
  color: var(--text-body);
}

.sep {
  color: var(--text-light);
}

@media (max-width: 767px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 32px;
    min-height: auto;
  }

  .hero-title {
    font-size: 36px;
  }

  .hero-content {
    max-width: 100%;
  }

  .social-proof {
    margin-top: 40px;
  }
}
</style>
