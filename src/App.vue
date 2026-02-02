<template>
  <div class="app-container">
    <div class="app-bg">
      <div class="shape shape-1"></div>
      <div class="shape shape-2"></div>
      <div class="shape shape-3"></div>
    </div>
    <div class="container app-content">
      <div class="row justify-content-center">
        <div class="col-lg-9 col-xl-8">
          <header class="app-header">
            <span class="app-badge">Step by step</span>
            <h1 class="app-title">Complete your profile</h1>
            <p class="app-subtitle">
              Fill in the details below. You can move between steps anytime—we’ll save your progress.
            </p>
          </header>
          <MultiStepForm />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import MultiStepForm from './components/MultiStepForm.vue'
</script>

<style scoped>
.app-container {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
}

.app-bg {
  position: fixed;
  inset: 0;
  z-index: 0;
  background:
    radial-gradient(ellipse 80% 50% at 50% -20%, rgba(30, 58, 95, 0.12), transparent),
    radial-gradient(ellipse 60% 40% at 100% 50%, rgba(201, 162, 39, 0.08), transparent),
    radial-gradient(ellipse 50% 30% at 0% 80%, rgba(45, 106, 79, 0.06), transparent),
    var(--color-bg);
}

.shape {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.5;
}
.shape-1 {
  width: 400px;
  height: 400px;
  background: rgba(30, 58, 95, 0.08);
  top: -150px;
  right: -100px;
}
.shape-2 {
  width: 300px;
  height: 300px;
  background: rgba(201, 162, 39, 0.06);
  bottom: 20%;
  left: -80px;
}
.shape-3 {
  width: 250px;
  height: 250px;
  background: rgba(45, 106, 79, 0.05);
  bottom: -50px;
  right: 15%;
}

.app-content {
  position: relative;
  z-index: 1;
  padding: 2rem 0 4rem;
}

.app-header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.app-badge {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-primary);
  background: rgba(30, 58, 95, 0.08);
  padding: 0.35rem 0.85rem;
  border-radius: var(--radius-full);
  margin-bottom: 1rem;
}

.app-title {
  font-size: clamp(1.75rem, 4vw, 2.25rem);
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 0.6rem;
  letter-spacing: -0.02em;
}

.app-subtitle {
  font-size: 1.05rem;
  color: var(--color-text-muted);
  max-width: 420px;
  margin: 0 auto;
  line-height: 1.5;
}
</style>
