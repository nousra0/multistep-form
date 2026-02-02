<template>
  <div class="multistep-form">
    <Transition name="fade" mode="out-in">
      <div :key="isSubmitted ? 'success' : 'form'" class="multistep-form-content">
        <div v-if="isSubmitted" class="form-card">
          <div class="form-card-inner">
            <SuccessPage @start-over="onStartOver" />
          </div>
        </div>
        <template v-else>
    <div class="stepper">
      <div class="stepper-track">
        <div
          class="stepper-progress"
          :style="{ width: progressWidth }"
        ></div>
      </div>
      <div class="stepper-steps">
        <button
          v-for="(step, index) in steps"
          :key="step.id"
          type="button"
          class="stepper-step"
          :class="{
            'stepper-step--active': currentStep === index,
            'stepper-step--done': completedSteps.includes(index),
            'stepper-step--clickable': index < currentStep || completedSteps.includes(index - 1),
          }"
          :disabled="!(index < currentStep || completedSteps.includes(index - 1))"
          @click="goToStep(index)"
        >
          <span class="stepper-dot">
            <span v-if="completedSteps.includes(index)" class="stepper-check">✓</span>
            <span v-else class="stepper-num">{{ index + 1 }}</span>
          </span>
          <span class="stepper-label">{{ step.title }}</span>
        </button>
      </div>
    </div>

    <div class="form-card">
      <div class="form-card-inner">
        <Transition name="step" mode="out-in">
          <Step1Personal
            v-if="currentStep === 0"
            :values="formValues"
            @update:values="(v) => Object.assign(formValues, v)"
            @next="onStep1Next"
          />
          <Step2Address
            v-else-if="currentStep === 1"
            :values="formValues"
            @update:values="(v) => Object.assign(formValues, v)"
            @next="onStep2Next"
            @back="onStep2Back"
          />
          <Step3Review
            v-else
            :values="formValues"
            @submit="onSubmit"
            @back="onStep3Back"
          />
        </Transition>
      </div>
    </div>
        </template>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import Step1Personal from './steps/Step1Personal.vue'
import Step2Address from './steps/Step2Address.vue'
import Step3Review from './steps/Step3Review.vue'
import SuccessPage from './SuccessPage.vue'

const steps = [
  { id: 'personal', title: 'Personal' },
  { id: 'address', title: 'Address' },
  { id: 'review', title: 'Review' },
]

const currentStep = ref(0)
const completedSteps = ref([])
const isSubmitted = ref(false)

const progressWidth = computed(() => {
  if (currentStep.value === 0) return '0%'
  const segment = 100 / (steps.length - 1)
  return `${currentStep.value * segment}%`
})

const formValues = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  street: '',
  city: '',
  zip: '',
  country: '',
})

function goToStep(index) {
  if (index < currentStep.value || completedSteps.value.includes(index - 1)) {
    currentStep.value = index
  }
}

function onStep1Next() {
  completedSteps.value = [...new Set([...completedSteps.value, 0])]
  currentStep.value = 1
}

function onStep2Next() {
  completedSteps.value = [...new Set([...completedSteps.value, 1])]
  currentStep.value = 2
}

function onStep2Back() {
  currentStep.value = 0
}

function onStep3Back() {
  currentStep.value = 1
}

function onSubmit() {
  isSubmitted.value = true
}

function onStartOver() {
  isSubmitted.value = false
  currentStep.value = 0
  completedSteps.value = []
  Object.assign(formValues, {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    zip: '',
    country: '',
  })
}
</script>

<style scoped>
.multistep-form {
  margin-top: 0.5rem;
}

.stepper {
  position: relative;
  margin-bottom: 2rem;
}

.stepper-track {
  position: absolute;
  top: 1.25rem;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--color-border);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.stepper-progress {
  height: 100%;
  background: linear-gradient(90deg, var(--color-primary), var(--color-success));
  border-radius: var(--radius-full);
  transition: width 0.4s var(--ease-out);
}

.stepper-steps {
  display: flex;
  justify-content: space-between;
  position: relative;
  z-index: 1;
}

.stepper-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  background: none;
  border: none;
  cursor: default;
  padding: 0;
  font-family: inherit;
}

.stepper-step--clickable {
  cursor: pointer;
}

.stepper-step--clickable:hover .stepper-dot {
  border-color: var(--color-primary);
  background: rgba(30, 58, 95, 0.06);
}

.stepper-dot {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  background: var(--color-bg-elevated);
  border: 2px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 0.875rem;
  color: var(--color-text-muted);
  transition: all var(--duration) var(--ease-out);
  box-shadow: var(--shadow-sm);
}

.stepper-step--active .stepper-dot {
  border-color: var(--color-primary);
  background: var(--color-primary);
  color: #fff;
  box-shadow: 0 0 0 4px rgba(30, 58, 95, 0.2);
}

.stepper-step--done .stepper-dot {
  border-color: var(--color-success);
  background: var(--color-success);
  color: #fff;
}

.stepper-check {
  font-size: 0.9rem;
  line-height: 1;
}

.stepper-num {
  line-height: 1;
}

.stepper-label {
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--color-text-muted);
}

.stepper-step--active .stepper-label,
.stepper-step--done .stepper-label {
  color: var(--color-text);
}

.form-card {
  background: var(--color-surface);
  backdrop-filter: blur(12px);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-md);
  border: 1px solid rgba(255, 255, 255, 0.6);
  overflow: visible;
}

.form-card-inner {
  padding: 2.25rem 2rem;
  min-height: 320px;
}

.step-enter-active,
.step-leave-active {
  transition: opacity 0.25s var(--ease-out), transform 0.25s var(--ease-out);
}

.step-enter-from {
  opacity: 0;
  transform: translateX(12px);
}

.step-leave-to {
  opacity: 0;
  transform: translateX(-12px);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s var(--ease-out);
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
