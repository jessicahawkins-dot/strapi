<template>
  <div class="p-8 md:p-12">
    <!-- Success Animation -->
    <div class="mb-6 flex justify-center">
      <div class="relative">
        <div class="w-20 h-20 bg-green-500/20 rounded-full absolute animate-ping"></div>
        <div class="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/50 relative">
          <svg class="w-10 h-10 text-white animate-scale-in" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
          </svg>
        </div>
      </div>
    </div>

    <div class="text-center mb-6">
      <h2 class="text-3xl md:text-4xl font-bold text-white mb-3">
        Territory <span class="text-green-500">Available!</span>
      </h2>
      <p class="text-gray-400 text-lg">
        Apply now to claim the {{ zipCode }} territory
      </p>
    </div>

    <!-- Territory Stats (Compact) -->
    <div class="grid grid-cols-3 gap-3 max-w-md mx-auto mb-8">
      <div class="bg-slate-800 rounded-lg p-3 text-center">
        <p class="text-purple-400 text-xl font-bold">${{ formatPrice(territoryData.avgHomePrice) }}</p>
        <p class="text-gray-400 text-xs mt-1">Avg Home Price</p>
      </div>
      <div class="bg-slate-800 rounded-lg p-3 text-center">
        <p class="text-purple-400 text-xl font-bold">{{ formatPopulation(territoryData.population) }}</p>
        <p class="text-gray-400 text-xs mt-1">Population</p>
      </div>
      <div class="bg-slate-800 rounded-lg p-3 text-center">
        <p class="text-purple-400 text-xl font-bold">${{ formatCommission(territoryData.avgCommission) }}</p>
        <p class="text-gray-400 text-xs mt-1">Avg Commission</p>
      </div>
    </div>

    <!-- Application Form -->
    <div class="max-w-md mx-auto">
      <h3 class="text-white font-semibold mb-4 text-center">Complete Your Application</h3>
      
      <form @submit.prevent="handleSubmit" class="space-y-4">
        <!-- Name Fields -->
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">
              First Name *
            </label>
            <input
              v-model="formData.firstName"
              type="text"
              required
              placeholder="John"
              class="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">
              Last Name *
            </label>
            <input
              v-model="formData.lastName"
              type="text"
              required
              placeholder="Doe"
              class="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
            />
          </div>
        </div>

        <!-- Email -->
        <div>
          <label class="block text-sm font-medium text-gray-300 mb-2">
            Email Address *
          </label>
          <input
            v-model="formData.email"
            type="email"
            required
            placeholder="john@example.com"
            class="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
          />
        </div>

        <!-- Phone -->
        <div>
          <label class="block text-sm font-medium text-gray-300 mb-2">
            Phone Number *
          </label>
          <input
            v-model="formData.phone"
            type="tel"
            required
            placeholder="(555) 123-4567"
            class="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
          />
        </div>

       
        <!-- Submit Button -->
        <button
          type="submit"
          :disabled="!isFormValid || isSubmitting"
          class="w-full px-6 py-4 bg-gradient-to-r from-purple-600 to-purple-500 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-purple-600 disabled:from-gray-600 disabled:to-gray-500 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-purple-500/50"
        >
          <span v-if="!isSubmitting">Submit Application</span>
          <span v-else class="flex items-center justify-center gap-2">
            <svg class="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Submitting...
          </span>
        </button>

        <!-- Terms -->
        <p class="text-gray-500 text-xs text-center">
          By submitting, you agree to our 
          <a href="/terms" class="text-purple-400 hover:text-purple-300" target="_blank">Terms of Service</a>
        </p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  zipCode: {
    type: String,
    required: true
  },
  territoryData: {
    type: Object,
    required: true,
    default: () => ({
      avgHomePrice: 0,
      population: 0,
      avgCommission: 0
    })
  }
})

const emit = defineEmits(['submit'])

const formatPrice = (price) => {
  if (price >= 1000000) {
    return (price / 1000000).toFixed(1) + 'M'
  } else if (price >= 1000) {
    return (price / 1000).toFixed(0) + 'K'
  }
  return price.toString()
}

const formatPopulation = (population) => {
  if (population >= 1000000) {
    return (population / 1000000).toFixed(1) + 'M'
  } else if (population >= 1000) {
    return (population / 1000).toFixed(1) + 'K'
  }
  return population.toString()
}

const formatCommission = (commission) => {
  if (commission >= 1000000) {
    return (commission / 1000000).toFixed(1) + 'M'
  } else if (commission >= 1000) {
    return (commission / 1000).toFixed(1) + 'K'
  }
  return commission.toString()
}

const formData = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  message: ''
})

const isSubmitting = ref(false)

const isFormValid = computed(() => {
  return formData.value.firstName &&
    formData.value.lastName &&
    formData.value.email &&
    formData.value.phone
})

const handleSubmit = async () => {
  if (!isFormValid.value || isSubmitting.value) return

  isSubmitting.value = true

  // Prepare application data
  const applicationData = {
    zipCode: props.zipCode,
    territoryData: props.territoryData,
    applicant: {
      firstName: formData.value.firstName,
      lastName: formData.value.lastName,
      email: formData.value.email,
      phone: formData.value.phone,
      message: formData.value.message || null
    },
    submittedAt: new Date().toISOString()
  }

  // Emit to parent for handling
  emit('submit', applicationData)

  // Reset form after submission
  setTimeout(() => {
    isSubmitting.value = false
  }, 500)
}
</script>

<style scoped>
@keyframes scale-in {
  0% {
    transform: scale(0);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
}

.animate-scale-in {
  animation: scale-in 0.5s ease-out;
}
</style>