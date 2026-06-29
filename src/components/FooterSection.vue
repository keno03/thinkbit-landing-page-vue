<script setup>
</script>

<template>
  <footer id="contact" class="footer">
    <div class="container footer-grid">
      <div class="footer-brand">
        <div class="footer-logo">ThinkBIT</div>
        <p class="footer-tagline">10 Years</p>
        <p class="footer-motto">We make Ideas Happen</p>
      </div>

      <div class="footer-links">
        <h4 class="footer-heading">Services</h4>
        <a href="#">Outsource teams</a>
        <a href="#">Websites</a>
        <a href="#">Web Apps</a>
        <a href="#">Mobile Apps</a>
        <a href="#">Games</a>
      </div>

      <div class="footer-links">
        <h4 class="footer-heading">Events</h4>
        <a href="#">Onsite</a>
        <a href="#">Raffle</a>
        <a href="#">Conference</a>
      </div>

      <div class="footer-links">
        <h4 class="footer-heading">Company</h4>
        <a href="#">Our Company</a>
        <a href="#">Careers</a>
        <a href="#contact" class="cta-footer">LET'S TALK</a>
      </div>

      <div class="footer-badges">
        <h4 class="footer-heading">Certifications</h4>
        <div class="badge-list">
          <span class="badge">ISO 27001</span>
          <span class="badge">PSIA</span>
          <span class="badge">DMAP</span>
          <span class="badge">GDAP</span>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="container">
        <p>2026 &copy; ThinkBIT Solutions. Privacy Policy.</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--primary);
  color: #fff;
  padding-top: var(--section-padding-y);
}

.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 1.5fr;
  gap: 32px;
  padding-bottom: 48px;
}

.footer-logo {
  font-size: 28px;
  font-weight: 800;
  color: #fff;
  margin-bottom: 4px;
}

.footer-tagline {
  font-size: 14px;
  color: var(--secondary);
  font-weight: 600;
  margin-bottom: 12px;
}

.footer-motto {
  font-size: 15px;
  color: var(--text-light);
}

.footer-heading {
  font-size: 15px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 16px;
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-links a,
.cta-footer {
  font-size: 14px;
  color: var(--text-light);
  transition: color 0.2s;
}

.footer-links a:hover,
.cta-footer:hover {
  color: #fff;
}

.badge-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.badge {
  display: inline-flex;
  padding: 4px 12px;
  font-size: 12px;
  font-weight: 600;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: var(--border-radius-card);
  color: var(--text-light);
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding: 20px 0;
}

.footer-bottom p {
  font-size: 13px;
  color: var(--text-light);
  text-align: center;
}

@media (max-width: 767px) {
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}
</style>
