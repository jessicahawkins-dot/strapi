<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="isOpen"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto"
        @click.self="closeModal"
      >
        <div
          class="relative w-full max-w-2xl bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl shadow-2xl overflow-y-auto my-8"
          :class="{ 'max-w-3xl': currentStep === 4 }"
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

          <!-- Form Version of Step 3 -->
          <TerritoryStepThreeForm
            v-if="currentStep === 3"
            :zip-code="zipCode"
            :territory-data="territoryData"
            @submit="handleApplicationSubmit"
          />

          <!-- Success Confirmation with Calendly (Step 4) -->
          <div v-if="currentStep === 4" class="p-6 md:p-8 pb-8">
            <!-- Success Header -->
            <div class="text-center mb-6">
              <div class="mb-2 flex justify-center">
                <div class="relative">
                  <div class="w-10 h-10 bg-primary-500/20 rounded-full absolute animate-ping"></div>
                  <div class="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/50 relative">
                    <svg class="w-6 h-6 text-white animate-scale-in" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                    </svg>
                  </div>
                </div>
              </div>

              <h2 class="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">
                Application <span class="gradient-text">Submitted!</span>
              </h2>
              <p class="text-gray-300 text-lg mb-0">
                Congratulations! Your application for the <span class="font-semibold text-white">{{ zipCode }}</span> territory has been received.
              </p>
              <p class="text-gray-400 mb-6">
                Schedule a call below to lock in your exclusive territory and discuss next steps.
              </p>
            </div>

            <!-- Calendly Embed - Compact Version -->
            <div class="bg-white rounded-xl overflow-hidden shadow-xl -mx-2">
              <iframe 
                src="https://calendly.com/sydney-forrest/consistent-referrals-monthly-exclusive-territory?hide_event_type_details=1&hide_gdpr_banner=1&primary_color=c80515&embed_domain=your-domain.com&embed_type=Inline"
                width="100%" 
                height="650" 
                frameborder="0"
                class="block"
                style="margin: 0; padding: 0;"
              ></iframe>
            </div>

            <!-- Close Button -->
            <div class="text-center mt-6">
              <button
                @click="closeModal"
                class="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-xl transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import TerritoryStepOne from './TerritoryStepOne.vue'
import TerritoryStepTwo from './TerritoryStepTwo.vue'
import TerritoryStepThreeForm from './TerritoryStepThreeForm.vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue', 'application-submit'])

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const currentStep = ref(1)
const zipCode = ref('')
const territoryData = ref({
  avgHomePrice: 0,
  population: 0,
  avgCommission: 0,
  status: 'available'
})

const handleStepOneNext = () => {
  currentStep.value = 2
}

const handleStepTwoComplete = (data) => {
  territoryData.value = data
  currentStep.value = 3
}

const handleApplicationSubmit = async (applicationData) => {
  try {
    const config = useRuntimeConfig()
    const leadData = {
      first_name: applicationData.applicant.firstName,
      last_name: applicationData.applicant.lastName,
      email: applicationData.applicant.email,
      phone: applicationData.applicant.phone,
      note: `Territory Application for ZIP Code: ${applicationData.zipCode}`,
      source: 'ReferralChime.com',
      text_optin: 1,
      type: 'mlm' // so they go in the commission share pipeline which is setup for referral chime
    }
    
    const response = await $fetch(`${config.public.crmUrl}/api/pub/client-leads/register`, {
      method: 'POST',
      body: leadData
    })
    
    emit('application-submit', { ...applicationData, crmResponse: response })
    currentStep.value = 4
  } catch (error) {
    console.error('Failed to submit application:', error)
    emit('application-submit', applicationData)
    currentStep.value = 4
  }
}

const closeModal = () => {
  isOpen.value = false
  setTimeout(resetModal, 300)
}

const resetModal = () => {
  currentStep.value = 1
  zipCode.value = ''
  territoryData.value = {
    avgHomePrice: 0,
    population: 0,
    avgCommission: 0,
    status: 'available'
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
  transition: transform 0.3s ease, max-width 0.3s ease;
}

.modal-enter-from > div,
.modal-leave-to > div {
  transform: scale(0.9);
}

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