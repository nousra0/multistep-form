<template>
  <div class="step-personal">
    <div class="step-header">
      <span class="step-icon" aria-hidden="true">01</span>
      <h2 class="step-title">Personal</h2>
      <p class="step-desc">Tell us about yourself.</p>
    </div>
    <form @submit.prevent="handleNext" class="step-form">
      <div class="row g-3">
        <div class="col-md-6">
          <label class="form-label">First name</label>
          <input
            v-model="firstName"
            type="text"
            name="firstName"
            class="form-control"
            :class="{ 'is-invalid': showErrors && errors.firstName }"
            placeholder="Jane"
          />
          <div v-if="showErrors && errors.firstName" class="invalid-feedback">{{ errors.firstName }}</div>
        </div>
        <div class="col-md-6">
          <label class="form-label">Last name</label>
          <input
            v-model="lastName"
            type="text"
            name="lastName"
            class="form-control"
            :class="{ 'is-invalid': showErrors && errors.lastName }"
            placeholder="Doe"
          />
          <div v-if="showErrors && errors.lastName" class="invalid-feedback">{{ errors.lastName }}</div>
        </div>
        <div class="col-12">
          <label class="form-label">Email</label>
          <input
            v-model="email"
            type="email"
            name="email"
            class="form-control"
            :class="{ 'is-invalid': showErrors && errors.email }"
            placeholder="jane@example.com"
          />
          <div v-if="showErrors && errors.email" class="invalid-feedback">{{ errors.email }}</div>
        </div>
        <div class="col-12">
          <label class="form-label">Phone</label>
          <div
            class="phone-input-wrapper"
            :class="{ 'phone-input-wrapper--invalid': showErrors && errors.phone }"
          >
            <vue-tel-input
              v-model="phone"
              mode="international"
              placeholder="234 567 8900"
              :auto-default-country="false"
              :default-country="defaultCountry"
            />
          </div>
          <div v-if="showErrors && errors.phone" class="invalid-feedback">{{ errors.phone }}</div>
        </div>
      </div>
      <div class="step-actions">
        <div></div>
        <button type="submit" class="btn btn-form-primary px-4">
          Continue
          <span class="btn-arrow">→</span>
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { watch, computed, ref, onMounted } from 'vue'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/yup'
import { personalSchema } from '../../schemas'
import { getCountryFromLocale } from '../../utils/geo'

const defaultCountry = ref('')
onMounted(() => {
  defaultCountry.value = getCountryFromLocale() || ''
})

const props = defineProps({
  values: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['update:values', 'next'])

const { defineField, handleSubmit, setValues, setFieldValue, errors, submitCount } = useForm({
  validationSchema: toTypedSchema(personalSchema),
  initialValues: {
    firstName: props.values.firstName,
    lastName: props.values.lastName,
    email: props.values.email,
    phone: props.values.phone,
  },
  validateOnMount: false,
})

const showErrors = computed(() => submitCount.value > 0)

const [firstName] = defineField('firstName')
const [lastName] = defineField('lastName')
const [email] = defineField('email')
const [phone] = defineField('phone')

function sanitizePhone(value) {
  if (value == null || value === '') return ''
  const digitsAndPlus = String(value).replace(/[^\d+]/g, '')
  const plusCount = (digitsAndPlus.match(/\+/g) || []).length
  if (plusCount <= 1 && digitsAndPlus.startsWith('+')) return digitsAndPlus
  return digitsAndPlus.replace(/\+/g, '')
}

watch(phone, (newVal) => {
  const sanitized = sanitizePhone(newVal)
  if (sanitized !== newVal) setFieldValue('phone', sanitized)
})

watch(
  () => props.values,
  (newVal) => {
    setValues({
      firstName: newVal.firstName,
      lastName: newVal.lastName,
      email: newVal.email,
      phone: newVal.phone,
    })
  },
  { deep: true }
)

watch([firstName, lastName, email, phone], () => {
  emit('update:values', {
    ...props.values,
    firstName: firstName.value,
    lastName: lastName.value,
    email: email.value,
    phone: phone.value,
  })
}, { deep: true })

const handleNext = handleSubmit((values) => {
  emit('update:values', { ...props.values, ...values })
  emit('next')
})
</script>
