<template>
  <div>
    <!-- Step Indicator -->
    <div class="flex items-center justify-between mb-8">
      <div class="flex items-center gap-2">
        <div class="flex items-center">
          <div :class="[
            'w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold',
            currentStep >= 1 ? 'bg-gradient-to-r from-rose-400 to-primary-600 text-white' : 'bg-slate-700 text-gray-400'
          ]">
            1
          </div>
          <div class="ml-3">
            <p :class="currentStep >= 1 ? 'text-white' : 'text-gray-400'" class="text-sm font-medium">Contact</p>
          </div>
        </div>
      </div>
      <div class="flex-1 h-px bg-slate-700 mx-4"></div>
      <div class="flex items-center gap-2">
        <div class="flex items-center">
          <div :class="[
            'w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold',
            currentStep >= 2 ? 'bg-gradient-to-r from-rose-400 to-primary-600 text-white' : 'bg-slate-700 text-gray-400'
          ]">
            2
          </div>
          <div class="ml-3">
            <p :class="currentStep >= 2 ? 'text-white' : 'text-gray-400'" class="text-sm font-medium">Payment</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Contact Information -->
    <div v-if="currentStep === 1" class="space-y-6">
      <div>
        <h3 class="text-xl font-semibold text-white mb-4">Contact Information</h3>
        
        <div class="space-y-4">
          <div class="grid md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-2">
                First Name *
              </label>
              <input
                v-model="formData.firstName"
                type="text"
                required
                placeholder="John"
                class="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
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
                class="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">
              Email Address *
            </label>
            <input
              v-model="formData.email"
              type="email"
              required
              placeholder="john@example.com"
              class="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">
              Phone Number *
            </label>
            <input
              v-model="formData.phone"
              type="tel"
              required
              placeholder="(555) 123-4567"
              class="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">
              Company Name (Optional)
            </label>
            <input
              v-model="formData.company"
              type="text"
              placeholder="Your Real Estate Company"
              class="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
            />
          </div>
        </div>
      </div>

      <button
        @click="goToPayment"
        :disabled="!isContactInfoValid"
        class="w-full px-6 py-4 bg-gradient-to-r from-rose-400 via-primary-400 to-primary-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-primary-500/50 disabled:from-gray-600 disabled:to-gray-500 disabled:cursor-not-allowed transition-all relative before:absolute before:inset-0 before:rounded-[inherit] before:bg-[linear-gradient(45deg,transparent_25%,theme(colors.white/.3)_50%,transparent_75%,transparent_100%)] before:bg-[length:250%_250%,100%_100%] before:bg-[position:200%_0,0_0] before:bg-no-repeat before:[transition:background-position_0s_ease] hover:before:bg-[position:-100%_0,0_0] hover:before:duration-[1500ms]"
      >
        Continue to Payment
      </button>
    </div>

    <!-- Payment Information -->
    <div v-if="currentStep === 2" class="space-y-6">
      <div>
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-xl font-semibold text-white">Payment Method</h3>
          <button
            @click="currentStep = 1"
            class="text-sm text-primary-400 hover:text-primary-300 transition-colors"
          >
            ← Back
          </button>
        </div>

        <!-- Order Summary -->
        <div class="bg-slate-900/50 rounded-lg p-4 mb-6 border border-slate-700">
          <div class="space-y-3">
            <div class="flex justify-between items-center">
              <span class="text-gray-400">Setup Fee</span>
              <span class="text-white font-semibold">${{ pricing.setupFee }}</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-gray-400">First Month</span>
              <span class="text-white font-semibold">${{ pricing.monthlyFee }}</span>
            </div>
            <div class="h-px bg-slate-700"></div>
            <div class="flex justify-between items-center">
              <span class="text-white font-semibold">Total Due Today</span>
              <span class="text-2xl font-bold bg-gradient-to-r from-rose-400 to-primary-500 bg-clip-text text-transparent">
                ${{ pricing.total }}
              </span>
            </div>
            <p class="text-xs text-gray-400">
              Then ${{ pricing.monthlyFee }}/month. Cancel anytime.
            </p>
          </div>
        </div>

        <!-- Payment Form -->
        <div class="space-y-4">
          <!-- Stripe Card Element Placeholder -->
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">
              Card Information *
            </label>
            <div 
              id="card-element"
              class="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg"
            >
              <!-- Stripe Elements will mount here -->
              <div v-if="!stripeLoaded" class="text-gray-500 text-sm">
                Loading payment form...
              </div>
            </div>
            <p v-if="cardError" class="mt-2 text-sm text-red-400">
              {{ cardError }}
            </p>
          </div>

          <!-- Billing Address -->
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">
              Billing Zip Code *
            </label>
            <input
              v-model="formData.billingZip"
              type="text"
              maxlength="5"
              required
              placeholder="90210"
              class="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
            />
          </div>

          <!-- Terms -->
          <div class="flex items-start gap-3">
            <input
              v-model="formData.acceptedTerms"
              type="checkbox"
              id="terms"
              class="mt-1 w-4 h-4 text-primary-600 bg-slate-900 border-slate-700 rounded focus:ring-primary-500 focus:ring-offset-slate-800"
            />
            <label for="terms" class="text-sm text-gray-400">
              I agree to the <a href="/terms" class="text-primary-400 hover:text-primary-300" target="_blank">Terms of Service</a> and <a href="/privacy" class="text-primary-400 hover:text-primary-300" target="_blank">Privacy Policy</a>
            </label>
          </div>
        </div>
      </div>

      <!-- Submit Button -->
      <button
        @click="handleSubmit"
        :disabled="!isPaymentFormValid || isProcessing"
        class="w-full px-6 py-4 bg-gradient-to-r from-rose-400 via-primary-400 to-primary-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-primary-500/50 disabled:from-gray-600 disabled:to-gray-500 disabled:cursor-not-allowed transition-all relative before:absolute before:inset-0 before:rounded-[inherit] before:bg-[linear-gradient(45deg,transparent_25%,theme(colors.white/.3)_50%,transparent_75%,transparent_100%)] before:bg-[length:250%_250%,100%_100%] before:bg-[position:200%_0,0_0] before:bg-no-repeat before:[transition:background-position_0s_ease] hover:before:bg-[position:-100%_0,0_0] hover:before:duration-[1500ms]"
      >
        <span v-if="!isProcessing" class="flex items-center justify-center gap-2">
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd" />
          </svg>
          Complete Secure Payment • ${{ pricing.total }}
        </span>
        <span v-else class="flex items-center justify-center gap-2">
          <svg class="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Processing...
        </span>
      </button>

      <!-- Security Notice -->
      <div class="flex items-center justify-center gap-2 text-sm text-gray-400">
        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd" />
        </svg>
        <span>Secure 256-bit SSL encrypted payment</span>
      </div>

      <!-- Trust Badges (only show in payment step) -->
      <div class="bg-slate-900/50 backdrop-blur rounded-xl p-6 border border-slate-700 mt-6">
        <h3 class="text-white font-semibold mb-4 flex items-center gap-2">
          <svg class="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
          </svg>
          Secure & Protected
        </h3>
        <div class="space-y-3">
          <div class="flex items-start gap-3">
            <svg class="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
            </svg>
            <div>
              <p class="text-white text-sm font-medium">30-Day Money-Back Guarantee</p>
              <p class="text-gray-400 text-xs">Risk-free trial period</p>
            </div>
          </div>
          <div class="flex items-start gap-3">
            <svg class="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
            </svg>
            <div>
              <p class="text-white text-sm font-medium">Secure Payment Processing</p>
              <p class="text-gray-400 text-xs">Your data is encrypted & safe</p>
            </div>
          </div>
          <div class="flex items-start gap-3">
            <svg class="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
            </svg>
            <div>
              <p class="text-white text-sm font-medium">Cancel Anytime</p>
              <p class="text-gray-400 text-xs">No long-term commitment</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Payment Logos -->
      <div class="flex items-center justify-center gap-4 opacity-60 mt-6">
        <svg class="h-8" viewBox="0 0 38 24" fill="none">
          <rect width="38" height="24" rx="3" fill="#1434CB"/>
          <path d="M13.5 8.5h11v7h-11v-7z" fill="#FF5F00"/>
          <path d="M14.2 12a4.5 4.5 0 011.8-3.5 4.5 4.5 0 100 7 4.5 4.5 0 01-1.8-3.5z" fill="#EB001B"/>
          <path d="M23.3 12a4.5 4.5 0 01-7.3 3.5 4.5 4.5 0 000-7 4.5 4.5 0 017.3 3.5z" fill="#F79E1B"/>
        </svg>
        <svg class="h-8" viewBox="0 0 38 24" fill="none">
          <rect width="38" height="24" rx="3" fill="#0066B2"/>
          <path d="M15.5 16.5h7l1-8h-7l-1 8zm9-8l1 6 4-6h3l-5 8h-3l-1-6-2 6h-2l1-8h4z" fill="white"/>
        </svg>
        <svg class="h-8" viewBox="0 0 38 24" fill="none">
          <rect width="38" height="24" rx="3" fill="#00579F"/>
          <circle cx="12" cy="12" r="6" fill="#F7991C" fill-opacity=".8"/>
          <circle cx="26" cy="12" r="6" fill="#EB1C26" fill-opacity=".8"/>
        </svg>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const props = defineProps({
  territoryData: {
    type: Object,
    required: true
  },
  pricing: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['payment-success', 'payment-error'])

const currentStep = ref(1)
const isProcessing = ref(false)
const stripeLoaded = ref(false)
const cardError = ref('')

const formData = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  company: '',
  billingZip: '',
  acceptedTerms: false
})

// Validation
const isContactInfoValid = computed(() => {
  return formData.value.firstName &&
    formData.value.lastName &&
    formData.value.email &&
    formData.value.phone
})

const isPaymentFormValid = computed(() => {
  return formData.value.billingZip &&
    formData.value.acceptedTerms &&
    stripeLoaded.value
})

const goToPayment = () => {
  if (isContactInfoValid.value) {
    currentStep.value = 2
    // Initialize Stripe in next tick
    setTimeout(initializeStripe, 100)
  }
}

// Stripe Integration
let stripe = null
let cardElement = null

const initializeStripe = async () => {
  try {
    // Load Stripe.js if not already loaded
    if (!window.Stripe) {
      const script = document.createElement('script')
      script.src = 'https://js.stripe.com/v3/'
      script.async = true
      document.head.appendChild(script)
      
      await new Promise((resolve) => {
        script.onload = resolve
      })
    }

    // Initialize Stripe (replace with your publishable key)
    stripe = window.Stripe('pk_test_YOUR_PUBLISHABLE_KEY')
    const elements = stripe.elements()

    // Create card element with custom styling
    cardElement = elements.create('card', {
      style: {
        base: {
          color: '#ffffff',
          fontFamily: 'system-ui, sans-serif',
          fontSize: '16px',
          '::placeholder': {
            color: '#6b7280'
          }
        },
        invalid: {
          color: '#ef4444'
        }
      }
    })

    // Mount to DOM
    cardElement.mount('#card-element')
    stripeLoaded.value = true

    // Listen for errors
    cardElement.on('change', (event) => {
      cardError.value = event.error ? event.error.message : ''
    })
  } catch (error) {
    console.error('Error initializing Stripe:', error)
    cardError.value = 'Failed to load payment form. Please refresh the page.'
  }
}

const handleSubmit = async () => {
  if (!isPaymentFormValid.value || isProcessing.value) return

  isProcessing.value = true
  cardError.value = ''

  try {
    // Create payment method
    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement,
      billing_details: {
        name: `${formData.value.firstName} ${formData.value.lastName}`,
        email: formData.value.email,
        phone: formData.value.phone,
        address: {
          postal_code: formData.value.billingZip
        }
      }
    })

    if (error) {
      cardError.value = error.message
      isProcessing.value = false
      return
    }

    // Send to your backend to process payment
    // const response = await $fetch('/api/payments/process', {
    //   method: 'POST',
    //   body: {
    //     paymentMethodId: paymentMethod.id,
    //     amount: props.pricing.total * 100, // Stripe uses cents
    //     territoryData: props.territoryData,
    //     customerInfo: formData.value
    //   }
    // })

    // Simulate successful payment for demo
    setTimeout(() => {
      emit('payment-success', {
        paymentMethodId: paymentMethod.id,
        customerInfo: formData.value,
        territoryData: props.territoryData
      })
      isProcessing.value = false
    }, 2000)

  } catch (error) {
    console.error('Payment error:', error)
    emit('payment-error', error)
    cardError.value = 'Payment failed. Please try again.'
    isProcessing.value = false
  }
}

onMounted(() => {
  // Stripe will be initialized when user goes to payment step
})
</script>