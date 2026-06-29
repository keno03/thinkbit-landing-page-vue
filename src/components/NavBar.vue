<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const menuOpen = ref(false)

const toggleMenu = () => {
  menuOpen.value = !menuOpen.value
}

watch(() => route.path, () => {
  menuOpen.value = false
})
</script>

<template>
  <header class="navbar">
    <div class="container navbar-inner">
      <router-link to="/" class="logo">ThinkBIT</router-link>

      <button class="hamburger" :class="{ open: menuOpen }" @click="toggleMenu" aria-label="Toggle navigation">
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav class="nav-links" :class="{ open: menuOpen }">
        <router-link to="/#services" class="nav-link">Services</router-link>
        <router-link to="/#events" class="nav-link">Events</router-link>
        <a href="#" class="nav-link">Odoo</a>
        <router-link to="/company" class="nav-link">Our Company</router-link>
        <a href="#" class="nav-link">Careers</a>
      </nav>

      <router-link to="/#contact" class="cta-button">LET'S TALK</router-link>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--bg-main);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.navbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
}

.logo {
  font-size: 24px;
  font-weight: 800;
  color: var(--primary);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 32px;
}

.nav-link {
  font-size: 15px;
  font-weight: 500;
  color: var(--primary);
  transition: opacity 0.2s;
}

.nav-link:hover {
  opacity: 0.7;
}

.cta-button {
  display: inline-flex;
  align-items: center;
  padding: 10px 28px;
  background: var(--secondary);
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  border-radius: var(--border-radius-pill);
  transition: opacity 0.2s, transform 0.2s var(--ease-out-quart);
}

.cta-button:hover {
  opacity: 0.9;
  transform: scale(1.03);
}

.cta-button:active {
  transform: scale(0.97);
}

.hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
}

.hamburger span {
  display: block;
  width: 24px;
  height: 2px;
  background: var(--primary);
  border-radius: 2px;
  transition: 0.3s;
}

.hamburger.open span:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}

.hamburger.open span:nth-child(2) {
  opacity: 0;
}

.hamburger.open span:nth-child(3) {
  transform: rotate(-45deg) translate(5px, -5px);
}

@media (max-width: 767px) {
  .nav-links {
    position: fixed;
    top: 72px;
    left: 0;
    right: 0;
    flex-direction: column;
    background: var(--bg-main);
    padding: 24px;
    gap: 20px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    transform: translateY(-100%);
    opacity: 0;
    pointer-events: none;
    transition: 0.3s;
  }

  .nav-links.open {
    transform: translateY(0);
    opacity: 1;
    pointer-events: auto;
  }

  .hamburger {
    display: flex;
  }

  .cta-button {
    margin-left: auto;
    margin-right: 12px;
  }
}
</style>
