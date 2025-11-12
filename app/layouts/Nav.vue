<template>
  <nav class="bg-white shadow-sm sticky top-0 z-50 py-2">
    <div class="container mx-auto px-4">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center space-x-3">
          <img 
            src="/assets/images/referral-chime.png" 
            alt="PayPerClosing Logo" 
            class="h-14 w-auto"
          />
        </NuxtLink>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center space-x-8">
          <NuxtLink 
            v-for="link in props.navLinks" 
            :key="link.path"
            :to="link.path" 
            class="text-gray-700 hover:text-primary transition-colors font-medium"
          >
            {{ link.name }}
          </NuxtLink>
        </div>

        <!-- Desktop CTA Buttons -->
        <div class="hidden md:flex items-center space-x-4">
          <TerritoryButton text="Check Territory" />
        </div>

        <!-- Mobile Menu Button -->
        <button 
          @click="isOpen = !isOpen"
          class="md:hidden text-gray-700 hover:text-primary focus:outline-none"
          aria-label="Toggle menu"
        >
          <Bars3Icon v-if="!isOpen" class="w-6 h-6" />
          <XMarkIcon v-else class="w-6 h-6" />
        </button>
      </div>

      <!-- Mobile Menu -->
      <div 
        v-if="isOpen"
        class="md:hidden border-t border-gray-200"
      >
        <div class="py-4 space-y-3">
          <!-- Mobile Navigation Links -->
          <NuxtLink 
            v-for="link in props.navLinks" 
            :key="link.path"
            :to="link.path"
            class="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors font-medium"
            @click="isOpen = false"
          >
            {{ link.name }}
          </NuxtLink>
          
          <!-- Mobile CTA Button -->
          <div class="px-4 pt-4 space-y-3 border-t border-gray-200">
            <TerritoryButton   :full-width="true" text="Check Territory" />
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { Bars3Icon, XMarkIcon } from '@heroicons/vue/24/outline'
import TerritoryButton from '../components/Modal/TerritoryButton.vue'
// Props for dynamic content
const props = defineProps({
  navLinks: {
    type: Array,
    default: () => [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
      { name: 'FAQ', path: '/faq' },
    ]
  },
  ctaButtons: {
    type: Object,
    default: () => ({
      signIn: {
        text: 'Sign In',
        path: '/signin'
      },
      primary: {
        text: 'Get Started',
        path: '/signup'
      }
    })
  }
})

const isOpen = ref(false)
</script>