<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 py-12 px-4">
    <div class="max-w-6xl mx-auto">
      <!-- Header -->
      <div class="text-center mb-12">
        <h1 class="text-4xl md:text-5xl font-bold text-white mb-3">
          Claim Your <span class="bg-gradient-to-r from-rose-400 via-primary-400 to-primary-600 bg-clip-text text-transparent">Territory</span>
        </h1>
        <p class="text-gray-400 text-lg">
          You're one step away from growing your business
        </p>
      </div>

      <div class="grid lg:grid-cols-3 gap-8">
        <!-- Left Column - Territory Summary & What's Included -->
        <div class="lg:col-span-1 space-y-6">
          <!-- Territory Summary -->
          <CheckoutSummary :territory-data="territoryData" />
          
          <!-- What's Included -->
          <CheckoutIncludes />

          <!-- Payment Logos moved to payment step -->
        </div>

        <!-- Right Column - Payment Form -->
        <div class="lg:col-span-2">
          <div class="bg-slate-800/50 backdrop-blur rounded-2xl p-8 border border-slate-700">
            <CheckoutPayment
              :territory-data="territoryData"
              :pricing="pricing"
              @payment-success="handlePaymentSuccess"
              @payment-error="handlePaymentError"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Success Modal -->
    <Transition name="modal">
      <div
        v-if="showSuccessModal"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        @click="closeSuccessModal"
      >
        <div
          class="relative w-full max-w-md bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl shadow-2xl p-8 text-center"
          @click.stop
        >
          <div class="mb-6 flex justify-center">
            <div class="relative">
              <div class="w-20 h-20 bg-green-500/20 rounded-full absolute animate-ping"></div>
              <div class="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/50 relative">
                <svg class="w-10 h-10 text-white animate-scale-in" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

          <h2 class="text-3xl font-bold text-white mb-3">
            Welcome Aboard! 🎉
          </h2>
          <p class="text-gray-400 mb-6">
            Your territory has been claimed successfully. We'll send you an email with next steps.
          </p>

          <NuxtLink
            to="/dashboard"
            class="inline-block w-full px-6 py-4 bg-gradient-to-r from-rose-400 via-primary-400 to-primary-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-primary-500/50 transition-all"
          >
            Go to Dashboard
          </NuxtLink>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import CheckoutSummary from '../components/Checkout/CheckoutSummary.vue'
import CheckoutPayment from '../components/Checkout/CheckoutPayment.vue'
import CheckoutIncludes from '../components/Checkout/CheckoutIncludes.vue'

const route = useRoute()
const router = useRouter()

// Get territory data from route params or state
const territoryData = computed(() => ({
  zipCode: route.query.zipCode || '90210',
  estimatedLeads: Number(route.query.estimatedLeads) || 300,
  population: Number(route.query.population) || 35,
  avgIncome: Number(route.query.avgIncome) || 85
}))

// Pricing configuration
const pricing = ref({
  setupFee: 99,
  monthlyFee: 199,
  total: 298
})

const showSuccessModal = ref(false)

const handlePaymentSuccess = async (paymentData) => {
  console.log('Payment successful:', paymentData)
  
  // Send to your backend
  try {
    // await $fetch('/api/territories/finalize', {
    //   method: 'POST',
    //   body: {
    //     ...territoryData.value,
    //     ...paymentData
    //   }
    // })
    
    showSuccessModal.value = true
  } catch (error) {
    console.error('Error finalizing territory:', error)
  }
}

const handlePaymentError = (error) => {
  console.error('Payment error:', error)
  // Show error toast or message
}

const closeSuccessModal = () => {
  showSuccessModal.value = false
  router.push('/dashboard')
}
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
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