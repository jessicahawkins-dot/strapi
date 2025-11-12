<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="isOpen"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        @click.self="closeModal"
      >
        <div
          class="relative w-full max-w-2xl bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl shadow-2xl overflow-hidden"
          @click.stop
        >
          <!-- Close Button -->
          <button
            @click="closeModal"
            class="absolute top-4 right-4 z-10 text-gray-400 hover:text-white transition-colors"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <!-- Step Components -->
          <TerritoryStepOne
            v-if="currentStep === 1"
            v-model:zip-code="zipCode"
            @next="handleStepOneNext"
          />

          <TerritoryStepTwo
            v-if="currentStep === 2"
            :zip-code="zipCode"
            @complete="handleStepTwoComplete"
          />

          <TerritoryStepThree
            v-if="currentStep === 3"
            :zip-code="zipCode"
            :territory-data="territoryData"
            @checkout="handleCheckout"
          />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import TerritoryStepOne from './TerritoryStepOne.vue'
import TerritoryStepTwo from './TerritoryStepTwo.vue'
import TerritoryStepThree from './TerritoryStepThree.vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue', 'claim'])

const router = useRouter()

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const currentStep = ref(1)
const zipCode = ref('')
const territoryData = ref({
  estimatedLeads: 0,
  population: 0,
  avgIncome: 0
})

const handleStepOneNext = () => {
  currentStep.value = 2
}

const handleStepTwoComplete = (data) => {
  territoryData.value = data
  currentStep.value = 3
}

const handleCheckout = () => {
  // Close modal first
  closeModal()
  
  // Navigate to checkout page with territory data
  router.push({
    path: '/checkout',
    query: {
      zipCode: zipCode.value,
      estimatedLeads: territoryData.value.estimatedLeads,
      population: territoryData.value.population,
      avgIncome: territoryData.value.avgIncome
    }
  })
}

const closeModal = () => {
  isOpen.value = false
  setTimeout(resetModal, 300)
}

const resetModal = () => {
  currentStep.value = 1
  zipCode.value = ''
  territoryData.value = {
    estimatedLeads: 0,
    population: 0,
    avgIncome: 0
  }
}

// Reset on close
watch(isOpen, (value) => {
  if (!value) {
    setTimeout(resetModal, 300)
  }
})
</script>

<style scoped>
/* Modal Transitions */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active > div,
.modal-leave-active > div {
  transition: transform 0.3s ease;
}

.modal-enter-from > div,
.modal-leave-to > div {
  transform: scale(0.9);
}
</style>