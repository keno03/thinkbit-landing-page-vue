<script setup>
</script>

<template>
  <section class="page-hero section">
    <div class="container">
      <h1 class="page-title">Our Company</h1>
      <p class="page-subtitle">10 years of turning ideas into software that matters.</p>
    </div>
  </section>

  <section class="section section-alt">
    <div class="container company-grid">
      <div class="company-text">
        <h2>Who We Are</h2>
        <p>ThinkBIT Solutions is a software development company built for organizations that need more than just code — they need a partner who understands mission-critical systems. Since 2016, we've delivered 600+ projects across enterprise, government, NGO, and startup sectors in 10+ countries.</p>
        <p>Our teams combine deep technical expertise with a practical understanding of how software drives real-world outcomes. We don't just build to spec; we build to solve.</p>
      </div>
      <div class="company-stats">
        <div class="stat-block">
          <span class="stat-num">600+</span>
          <span class="stat-label">Projects delivered</span>
        </div>
        <div class="stat-block">
          <span class="stat-num">10+</span>
          <span class="stat-label">Years in business</span>
        </div>
        <div class="stat-block">
          <span class="stat-num">300+</span>
          <span class="stat-label">Satisfied clients</span>
        </div>
        <div class="stat-block">
          <span class="stat-num">10+</span>
          <span class="stat-label">Countries</span>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <h2 class="centered-title">What We Stand For</h2>
      <div class="values-grid">
        <article class="value-card">
          <h3>Quality First</h3>
          <p>Every line of code we ship meets production standards. We don't cut corners to meet deadlines — we plan so we don't have to.</p>
        </article>
        <article class="value-card">
          <h3>Client Partnership</h3>
          <p>We embed with your team, learn your domain, and take ownership of outcomes. You get a team that cares like it's their own product.</p>
        </article>
        <article class="value-card">
          <h3>Security & Compliance</h3>
          <p>ISO 27001 certified. We handle sensitive data across government and enterprise with the rigor those institutions demand.</p>
        </article>
        <article class="value-card">
          <h3>End-to-End Delivery</h3>
          <p>From discovery and design to deployment and live operations. One team, one contract, no handoff gaps.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="section section-dark">
    <div class="container">
      <h2 class="centered-title" style="color: #fff;">Certifications</h2>
      <p class="centered-subtitle">We maintain the certifications that matter to enterprise and government partners.</p>
      <div class="certs-grid">
        <div class="cert-badge">
          <span class="cert-name">ISO 27001</span>
          <span class="cert-desc">Information Security Management</span>
        </div>
        <div class="cert-badge">
          <span class="cert-name">PSIA</span>
          <span class="cert-desc">Philippine Software Industry Association</span>
        </div>
        <div class="cert-badge">
          <span class="cert-name">DMAP</span>
          <span class="cert-desc">Digital Media Accreditation</span>
        </div>
        <div class="cert-badge">
          <span class="cert-name">GDAP</span>
          <span class="cert-desc">Google Digital Accreditation</span>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <h2 class="centered-title">Let's Build Together</h2>
      <p class="centered-subtitle">Have a project in mind? We'd love to hear about it.</p>
      <div class="cta-center">
        <a href="#contact" class="hero-cta">LET'S TALK</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.page-hero {
  padding-top: 120px;
  text-align: center;
}

.page-title {
  font-size: 56px;
  font-weight: 800;
  line-height: 1.2;
  color: var(--primary);
  margin-bottom: 16px;
}

.page-subtitle {
  font-size: 20px;
  color: var(--text-body);
  max-width: 560px;
  margin: 0 auto;
}

.company-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  align-items: center;
}

.company-text h2 {
  font-size: 32px;
  font-weight: 700;
  color: var(--primary);
  margin-bottom: 20px;
}

.company-text p {
  font-size: 16px;
  color: var(--text-body);
  line-height: 1.8;
  margin-bottom: 16px;
}

.company-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.stat-block {
  text-align: center;
  padding: 32px 16px;
  background: var(--bg-main);
  border-radius: var(--border-radius-card);
}

.stat-num {
  display: block;
  font-size: 36px;
  font-weight: 800;
  color: var(--primary);
  line-height: 1.1;
  margin-bottom: 8px;
}

.stat-label {
  font-size: 14px;
  color: var(--text-body);
}

.centered-title {
  text-align: center;
  font-size: 40px;
  font-weight: 700;
  color: var(--primary);
  margin-bottom: 16px;
}

.centered-subtitle {
  text-align: center;
  font-size: 18px;
  color: var(--text-body);
  max-width: 560px;
  margin: 0 auto 48px;
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.value-card {
  padding: 32px;
  background: var(--bg-alt);
  border-radius: var(--border-radius-card);
  transition: transform 0.3s var(--ease-out-quart), box-shadow 0.3s;
}

.value-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.value-card h3 {
  font-size: 20px;
  font-weight: 600;
  color: var(--primary);
  margin-bottom: 12px;
}

.value-card p {
  font-size: 15px;
  color: var(--text-body);
  line-height: 1.6;
}

.certs-grid {
  display: flex;
  justify-content: center;
  gap: 24px;
  flex-wrap: wrap;
}

.cert-badge {
  text-align: center;
  padding: 24px 32px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: var(--border-radius-card);
  min-width: 200px;
}

.cert-name {
  display: block;
  font-size: 18px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 4px;
}

.cert-desc {
  display: block;
  font-size: 13px;
  color: var(--text-light);
}

.cta-center {
  text-align: center;
}

.hero-cta {
  display: inline-flex;
  align-items: center;
  padding: 14px 36px;
  background: var(--secondary);
  color: #fff;
  font-size: 14px;
  font-weight: 700;
  border-radius: var(--border-radius-pill);
  letter-spacing: 0.5px;
  text-transform: uppercase;
  transition: opacity 0.2s, transform 0.2s var(--ease-out-quart);
}

.hero-cta:hover {
  opacity: 0.9;
  transform: scale(1.03);
}

.hero-cta:active {
  transform: scale(0.97);
}

@media (max-width: 767px) {
  .page-title {
    font-size: 36px;
  }

  .company-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .company-stats {
    grid-template-columns: 1fr;
  }

  .values-grid {
    grid-template-columns: 1fr;
  }

  .page-hero {
    padding-top: 100px;
  }
}
</style>
