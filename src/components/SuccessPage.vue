<template>
  <div class="success-page">
    <div class="success-icon" aria-hidden="true">
      <span class="success-check">✓</span>
    </div>
    <h2 class="success-title">All set!</h2>
    <p class="success-message">
      Your profile has been submitted successfully. We’ll be in touch if we need anything else.
    </p>
    <button type="button" class="btn btn-form-primary px-4" @click="emit('startOver')">
      Start over
    </button>
  </div>
</template>

<script setup>
const emit = defineEmits(['startOver'])
</script>

<style scoped>
.success-page {
  text-align: center;
  padding: 2rem 0;
  min-height: 320px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.success-icon {
  width: 4rem;
  height: 4rem;
  border-radius: 50%;
  background: var(--color-success-soft);
  border: 2px solid var(--color-success);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
}

.success-check {
  font-size: 2rem;
  font-weight: 700;
  color: var(--color-success);
  line-height: 1;
}

.success-title {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 0.75rem;
  letter-spacing: -0.02em;
}

.success-message {
  font-size: 1.05rem;
  color: var(--color-text-muted);
  max-width: 360px;
  margin: 0 auto 1.75rem;
  line-height: 1.6;
}

.success-page .btn {
  min-width: 140px;
}
</style>
