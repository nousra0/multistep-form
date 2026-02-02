<template>
  <div class="step-review">
    <div class="step-header">
      <span class="step-icon" aria-hidden="true">03</span>
      <h2 class="step-title">Review & submit</h2>
      <p class="step-desc">Check your details and submit.</p>
    </div>

    <div class="review-blocks">
      <div class="review-block">
        <div class="review-block-header">
          <span class="review-block-icon">👤</span>
          <span class="review-block-title">Personal</span>
        </div>
        <dl class="review-dl">
          <div class="review-row">
            <dt>Name</dt>
            <dd>{{ values.firstName }} {{ values.lastName }}</dd>
          </div>
          <div class="review-row">
            <dt>Email</dt>
            <dd>{{ values.email }}</dd>
          </div>
          <div class="review-row">
            <dt>Phone</dt>
            <dd>{{ values.phone }}</dd>
          </div>
        </dl>
      </div>

      <div class="review-block">
        <div class="review-block-header">
          <span class="review-block-icon">📍</span>
          <span class="review-block-title">Address</span>
        </div>
        <dl class="review-dl">
          <div class="review-row">
            <dt>Street</dt>
            <dd>{{ values.street }}</dd>
          </div>
          <div class="review-row">
            <dt>City</dt>
            <dd>{{ values.city }}</dd>
          </div>
          <div class="review-row">
            <dt>ZIP</dt>
            <dd>{{ values.zip }}</dd>
          </div>
          <div class="review-row">
            <dt>Country</dt>
            <dd>{{ values.country }}</dd>
          </div>
        </dl>
      </div>
    </div>

    <div class="step-actions">
      <button type="button" class="btn btn-form-secondary" @click="emit('back')">
        ← Back
      </button>
      <button type="button" class="btn btn-form-success px-4" @click="emit('submit')">
        Submit
        <span class="btn-check">✓</span>
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  values: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['submit', 'back'])
</script>

<style scoped>
.review-blocks {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  margin-bottom: 2rem;
}

.review-block {
  background: rgba(30, 58, 95, 0.04);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 1.25rem 1.5rem;
  transition: border-color var(--duration) var(--ease-out);
}

.review-block:hover {
  border-color: rgba(30, 58, 95, 0.2);
}

.review-block-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--color-border);
}

.review-block-icon {
  font-size: 1.1rem;
}

.review-block-title {
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-primary);
}

.review-dl {
  margin: 0;
  display: grid;
  gap: 0.6rem;
}

.review-row {
  display: grid;
  grid-template-columns: 100px 1fr;
  gap: 0.75rem;
  align-items: baseline;
}

.review-row dt {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-text-muted);
  margin: 0;
}

.review-row dd {
  font-size: 0.95rem;
  color: var(--color-text);
  margin: 0;
  word-break: break-word;
}

.step-actions {
  margin-top: 0;
}
</style>
