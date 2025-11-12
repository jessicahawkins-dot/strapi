<template>
  <footer class="mt-auto bg-gray-900 w-full dark:bg-neutral-950">
    <div class="mt-auto w-full max-w-[85rem] py-10 px-4 sm:px-6 lg:px-8 lg:pt-20 mx-auto">
      <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        <!-- Logo -->
        <div class="col-span-full lg:col-span-1">
          <NuxtLink :to="logoLink" class="flex items-center space-x-3">
            <img 
              src="/assets/images/referral-chime.png"
              :alt="logoAlt" 
              class="h-8 w-auto"
            />
          </NuxtLink>
        </div>

        <!-- Navigation Columns -->
        <div 
          v-for="(column, index) in columns" 
          :key="index"
          class="col-span-1"
        >
          <h4 class="font-semibold text-gray-100">{{ column.title }}</h4>
          <div class="mt-3 grid space-y-3">
            <p v-for="link in column.links" :key="link.to">
              <NuxtLink 
                :to="link.to"
                class="inline-flex gap-x-2 text-gray-400 hover:text-gray-200 focus:outline-hidden focus:text-gray-200 dark:text-neutral-400 dark:hover:text-neutral-200 dark:focus:text-neutral-200"
              >
                {{ link.text }}
              </NuxtLink>
            </p>
          </div>
        </div>

        <!-- Newsletter -->
        <div v-if="showNewsletter" class="col-span-2">
          <h4 class="font-semibold text-gray-100">{{ newsletterTitle }}</h4>
          <form @submit.prevent="handleSubmit">
            <div class="mt-4 flex flex-col items-center gap-2 sm:flex-row sm:gap-3 bg-white rounded-lg p-2 dark:bg-neutral-900">
              <div class="w-full">
                <label :for="inputId" class="sr-only">{{ newsletterPlaceholder }}</label>
                <input 
                  :id="inputId"
                  v-model="email"
                  type="email" 
                  :name="inputId"
                  class="py-2.5 sm:py-3 px-4 block w-full border-transparent rounded-lg sm:text-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-transparent dark:text-neutral-400 dark:placeholder-neutral-500 dark:focus:ring-neutral-600" 
                  :placeholder="newsletterPlaceholder"
                  required
                >
              </div>
              <button
                type="submit"
                class="w-full sm:w-auto whitespace-nowrap p-3 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-lg border border-transparent bg-primary text-white hover:bg-blue-700 focus:outline-hidden focus:bg-blue-700 disabled:opacity-50 disabled:pointer-events-none"
              >
                {{ newsletterButtonText }}
              </button>
            </div>
          </form>
        </div>
      </div>

      <div class="mt-5 sm:mt-12 grid gap-y-2 sm:gap-y-0 sm:flex sm:justify-between sm:items-center">
        <div class="flex flex-wrap justify-between items-center gap-2">
          <p class="text-sm text-gray-400 dark:text-neutral-400">
            <Copyright v-if="showCopyright" />
            <span v-else>© {{ currentYear }} {{ companyName }}. All rights reserved.</span>
          </p>
        </div>

        <div v-if="socialLinks.length > 0" class="flex gap-4">
          <a
            v-for="social in socialLinks"
            :key="social.name"
            :href="social.url"
            target="_blank"
            rel="noopener noreferrer"
            class="text-gray-400 hover:text-gray-200 transition-colors"
            :aria-label="social.name"
          >
            <component :is="social.icon" class="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref, computed } from 'vue'
import Copyright from '../components/Legal/Copyright.vue'

const props = defineProps({
  logoAlt: { type: String, default: 'Referral Chime' },
  logoLink: { type: String, default: '/' },
  columns: {
    type: Array,
    default: () => [
      { title: 'Product', links: [{ text: 'Home', to: '/' }] },
      { title: 'Company', links: [{ text: 'About us', to: '/about' }, { text: 'Faq', to: '/faq' }] }
    ]
  },
  showNewsletter: { type: Boolean, default: true },
  newsletterTitle: { type: String, default: 'Stay up to date' },
  newsletterPlaceholder: { type: String, default: 'Enter your email' },
  newsletterButtonText: { type: String, default: 'Subscribe' },
  inputId: { type: String, default: 'footer-email' },
  showCopyright: { type: Boolean, default: true },
  companyName: { type: String, default: 'PayPerClosing' },
  socialLinks: { type: Array, default: () => [] }
})

const emit = defineEmits(['newsletter-submit'])

const email = ref('')
const currentYear = computed(() => new Date().getFullYear())

const handleSubmit = () => {
  if (email.value) {
    emit('newsletter-submit', email.value)
    email.value = ''
  }
}
</script>