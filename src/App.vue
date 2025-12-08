<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="app-container">
    <header class="app-header">
      <div class="header-content">
        <div class="logo" @click="$router.push('/')">
          <span class="logo-text">心动捕手</span>
        </div>

        <nav class="nav-menu">
          <a
            :class="['nav-link', { 'active': $route.name === 'history' }]"
            @click="$router.push('/history')"
          >
            成长档案
          </a>
        </nav>
      </div>
    </header>
    
    <main class="app-content">
      <RouterView />
    </main>
    
    <footer class="app-footer">
      <p>© {{ new Date().getFullYear() }} 心动捕手 - 发现你的魅力，提升你的社交技巧</p>
    </footer>
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@300;400;500;700&display=swap');

:root {
  --primary-color: #5c6cff;
  --secondary-color: #ff6584;
  --accent-color: #45caff;
  --text-color: #2d3436;
  --text-light: #636e72;
  --background-color: #f8fafc;
  --card-background: #ffffff;
  --border-radius: 16px;
  --box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  --transition: all 0.3s ease;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Noto Sans SC', sans-serif;
  background-color: var(--background-color);
  color: var(--text-color);
  line-height: 1.6;
}

.app-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.app-header {
  background-color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
  padding: 1.2rem 2.5rem;
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  cursor: pointer;
  display: inline-block;
}

.nav-menu {
  display: flex;
  gap: 2rem;
}

.nav-link {
  position: relative;
  color: var(--text-color);
  text-decoration: none;
  font-size: 1.1rem;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  transition: var(--transition);

  &:hover {
    color: var(--primary-color);
    background-color: rgba(92, 108, 255, 0.05);
  }

  &.active {
    color: var(--primary-color);
    background-color: rgba(92, 108, 255, 0.1);

    &::after {
      content: '';
      position: absolute;
      bottom: -0.5rem;
      left: 50%;
      transform: translateX(-50%);
      width: 60%;
      height: 3px;
      background: linear-gradient(to right, var(--primary-color), var(--secondary-color));
      border-radius: 2px;
    }
  }
}

.logo-text {
  font-size: 1.8rem;
  font-weight: 800;
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color), var(--accent-color));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: -0.5px;
}

.app-content {
  flex: 1;
  padding: 2rem 0;
}

.app-footer {
  background-color: var(--card-background);
  padding: 1.5rem;
  text-align: center;
  color: var(--text-light);
  font-size: 0.9rem;
  margin-top: 2rem;
}
</style>
