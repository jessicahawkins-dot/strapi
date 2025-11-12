<template>
  <div class="p-8 md:p-12">
    <div class="text-center mb-8">
      <h2 class="text-3xl md:text-4xl font-bold text-white mb-3 tracking-tight">
        Check Market <span class="gradient-text">Availability</span>
      </h2>
      <p class="text-gray-400 text-lg">
        Enter your zip code to see if your territory is available
      </p>
    </div>

    <div class="max-w-md mx-auto">
      <label class="block text-sm font-medium text-gray-300 mb-2">
        Zip Code
      </label>
      <input
        v-model="localZipCode"
        type="text"
        maxlength="5"
        placeholder="Enter 5-digit zip code"
        class="w-full px-4 py-4 bg-slate-800 border-2 border-slate-700 rounded-xl text-white text-lg focus:outline-none focus:border-purple-500 transition-colors"
        @input="validateZipCode"
        @keyup.enter="handleSubmit"
      />
      <p v-if="error" class="mt-2 text-sm text-red-400">
        {{ error }}
      </p>

      <button
        @click="handleSubmit"
        :disabled="!isValid"
        class="w-full mt-6 px-6 py-4 bg-gradient-to-r from-purple-600 to-purple-500 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-purple-600 disabled:from-gray-600 disabled:to-gray-500 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-purple-500/50"
      >
        <span v-if="!isValidating">Check Availability</span>
        <span v-else class="flex items-center justify-center gap-2">
          <svg class="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Validating...
        </span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  zipCode: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:zipCode', 'next'])

const localZipCode = ref(props.zipCode)
const error = ref('')
const isValidating = ref(false)

const isValid = computed(() => {
  return /^\d{5}$/.test(localZipCode.value) && !error.value && !isValidating.value
})

const validateZipCode = async () => {
  error.value = ''
  if (localZipCode.value.length > 0 && !/^\d+$/.test(localZipCode.value)) {
    error.value = 'Please enter numbers only'
    return
  } 
  
  if (localZipCode.value.length === 5 && !/^\d{5}$/.test(localZipCode.value)) {
    error.value = 'Please enter a valid 5-digit zip code'
    return
  }

  if (localZipCode.value.length === 5 && /^\d{5}$/.test(localZipCode.value)) {
    isValidating.value = true
    try {
      const config = useRuntimeConfig()
      const response = await $fetch(`${config.public.apiUrl}/ppc/register/check-territory`, {
        method: 'GET',
        query: {
          zipcode: localZipCode.value,
          product_key: 'diamond.2'
        }
      })
      
      error.value = ''
    } catch (err) {
      error.value = 'Invalid ZIP code. Please enter a valid US ZIP code.'
    } finally {
      isValidating.value = false
    }
  }
}

const handleSubmit = () => {
  if (!isValid.value) {
    error.value = 'Please enter a valid 5-digit zip code'
    return
  }
  
  emit('update:zipCode', localZipCode.value)
  emit('next')
}

// Sync with parent
watch(() => props.zipCode, (newValue) => {
  localZipCode.value = newValue
})

watch(localZipCode, (newValue) => {
  emit('update:zipCode', newValue)
  validateZipCode()
})
</script>