<template>
  <div class="step-address">
    <div class="step-header">
      <span class="step-icon" aria-hidden="true">02</span>
      <h2 class="step-title">Address</h2>
      <p class="step-desc">Where should we reach you?</p>
    </div>
    <form @submit.prevent="handleNext" class="step-form">
      <div class="row g-3">
        <div class="col-md-6">
          <label class="form-label">Country</label>
          <div
            class="country-search-wrapper"
            :class="{ 'country-search-wrapper--invalid': showErrors && errors.country }"
          >
            <input
              ref="countryInputRef"
              v-model="countrySearchQuery"
              type="text"
              autocomplete="off"
              class="form-control country-search-input"
              :class="{ 'country-search-input--hidden': country && !countryDropdownOpen }"
              :placeholder="(country && !countryDropdownOpen) ? '' : 'Search or select country'"
              @focus="countryDropdownOpen = true"
              @blur="onCountryBlur"
            />
            <span
              v-if="country && !countryDropdownOpen"
              class="country-search-selected"
              @mousedown.prevent="openCountryDropdown"
            >
              {{ flagFor(countryCodeForName(country)) }} {{ country }}
            </span>
            <ul
              v-show="countryDropdownOpen"
              class="country-search-dropdown"
              @mousedown.prevent
            >
              <li
                v-for="c in filteredCountries"
                :key="c[1]"
                class="country-search-option"
                :class="{ 'country-search-option--active': c[0] === country }"
                @mousedown="selectCountry(c[0])"
              >
                {{ flagFor(c[1]) }} {{ c[0] }}
              </li>
              <li v-if="filteredCountries.length === 0" class="country-search-option country-search-option--empty">
                No countries found
              </li>
            </ul>
          </div>
          <div v-if="showErrors && errors.country" class="invalid-feedback">{{ errors.country }}</div>
        </div>
        <div class="col-md-6">
          <label class="form-label">City</label>
          <select
            v-model="city"
            name="city"
            class="form-control form-select"
            :class="{ 'is-invalid': showErrors && errors.city }"
            :disabled="!cityList.length"
          >
            <option value="" disabled>
              {{ !country ? 'Select country first' : cityList.length ? 'Select city' : 'No cities for this country' }}
            </option>
            <option
              v-for="item in cityList"
              :key="item[0]"
              :value="item[0]"
            >
              {{ item[0] }}
            </option>
          </select>
          <div v-if="showErrors && errors.city" class="invalid-feedback">{{ errors.city }}</div>
        </div>
        <div class="col-md-8">
          <label class="form-label">Street address</label>
          <input
            v-model="street"
            type="text"
            name="street"
            class="form-control"
            :class="{ 'is-invalid': showErrors && errors.street }"
            placeholder="123 Main St"
          />
          <div v-if="showErrors && errors.street" class="invalid-feedback">{{ errors.street }}</div>
        </div>
        <div class="col-md-4">
          <label class="form-label">ZIP / Postal code</label>
          <input
            v-model="zip"
            type="text"
            name="zip"
            class="form-control"
            :class="{ 'is-invalid': showErrors && errors.zip }"
            placeholder="10001"
          />
          <div v-if="showErrors && errors.zip" class="invalid-feedback">{{ errors.zip }}</div>
        </div>
      </div>
      <div class="step-actions">
        <button type="button" class="btn btn-form-secondary" @click="emit('back')">
          ← Back
        </button>
        <button type="submit" class="btn btn-form-primary px-4">
          Continue
          <span class="btn-arrow">→</span>
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/yup'
import { addressSchema } from '../../schemas'
import { allCountries } from 'country-region-data'
import getUnicodeFlagIcon from 'country-flag-icons/unicode'

const countryInputRef = ref(null)
const countrySearchQuery = ref('')
const countryDropdownOpen = ref(false)

const props = defineProps({
  values: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['update:values', 'next', 'back'])

const { defineField, handleSubmit, setValues, setFieldValue, errors, submitCount } = useForm({
  validationSchema: toTypedSchema(addressSchema),
  initialValues: {
    street: props.values.street,
    city: props.values.city,
    zip: props.values.zip,
    country: props.values.country,
  },
  validateOnMount: false,
})

const showErrors = computed(() => submitCount.value > 0)

const countryList = allCountries

const filteredCountries = computed(() => {
  const q = (countrySearchQuery.value || '').trim().toLowerCase()
  if (!q) return countryList
  return countryList.filter(
    (c) =>
      (c[0] && c[0].toLowerCase().includes(q)) ||
      (c[1] && c[1].toLowerCase().includes(q))
  )
})

function countryCodeForName(name) {
  const found = countryList.find((c) => c[0] === name)
  return found ? found[1] : ''
}

function selectCountry(name) {
  setFieldValue('country', name)
  countrySearchQuery.value = ''
  countryDropdownOpen.value = false
}

function openCountryDropdown() {
  countryDropdownOpen.value = true
  countrySearchQuery.value = ''
  setTimeout(() => countryInputRef.value?.focus(), 0)
}

function onCountryBlur() {
  setTimeout(() => {
    countryDropdownOpen.value = false
    if (country.value) countrySearchQuery.value = ''
  }, 200)
}

const cityList = computed(() => {
  if (!country.value) return []
  const found = countryList.find((c) => c[0] === country.value)
  return found && Array.isArray(found[2]) ? found[2] : []
})

function flagFor(countryCode) {
  try {
    return getUnicodeFlagIcon(countryCode) || ''
  } catch {
    return ''
  }
}

const [street] = defineField('street')
const [city] = defineField('city')
const [zip] = defineField('zip')
const [country] = defineField('country')

watch(
  () => props.values,
  (newVal) => {
    setValues({
      street: newVal.street,
      city: newVal.city,
      zip: newVal.zip,
      country: newVal.country,
    })
  },
  { deep: true }
)

watch(country, (newCountry, oldCountry) => {
  if (oldCountry !== undefined && newCountry !== oldCountry) {
    setFieldValue('city', '')
  }
})

watch([street, city, zip, country], () => {
  emit('update:values', {
    ...props.values,
    street: street.value,
    city: city.value,
    zip: zip.value,
    country: country.value,
  })
}, { deep: true })

const handleNext = handleSubmit((values) => {
  emit('update:values', { ...props.values, ...values })
  emit('next')
})
</script>

<style scoped>
/* Country searchable dropdown */
.country-search-wrapper {
  position: relative;
}

.country-search-input--hidden {
  color: transparent;
  caret-color: var(--color-text);
}

.country-search-selected {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  padding: 0.375rem 0.75rem;
  font-size: 1rem;
  color: var(--color-text);
  pointer-events: none;
}

.country-search-wrapper:has(.country-search-selected) .country-search-selected {
  pointer-events: auto;
  cursor: text;
}

.country-search-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 10;
  max-height: 14rem;
  overflow-y: auto;
  margin: 0;
  padding: 0.25rem 0;
  list-style: none;
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  border-top: none;
  border-radius: 0 0 var(--radius-md) var(--radius-md);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.country-search-option {
  padding: 0.5rem 0.75rem;
  cursor: pointer;
  font-size: 0.95rem;
  transition: background 0.15s ease;
}

.country-search-option:hover,
.country-search-option--active {
  background: rgba(30, 58, 95, 0.08);
}

.country-search-option--empty {
  color: var(--color-text-muted);
  cursor: default;
}

.country-search-wrapper--invalid .country-search-input,
.country-search-wrapper--invalid .country-search-dropdown {
  border-color: var(--color-invalid);
}
</style>
