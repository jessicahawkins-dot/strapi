<script setup>
import { StarIcon } from '@heroicons/vue/24/solid'

defineProps({
  testimonial: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <div class="w-full flex-shrink-0 px-4">
    <div class="h-full bg-white rounded-3xl p-8 md:p-10 shadow-2xl relative max-w-2xl mx-auto">
      <!-- Large Quote Icon -->
      <svg class="w-16 h-16 text-primary mb-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/>
      </svg>
      
      <!-- Testimonial Text -->
      <blockquote class="text-lg md:text-xl text-gray-700 leading-relaxed mb-8">
        {{ testimonial.quote }}
      </blockquote>
      
      <!-- Author Info -->
      <div class="flex items-center gap-4">
        <img 
          :src="testimonial.avatar"
          :alt="testimonial.name"
          class="w-16 h-16 rounded-full object-cover ring-4 ring-red-100"
        />
        <div>
          <div class="font-bold text-xl text-gray-900">{{ testimonial.name }}</div>
          <div class="text-gray-500">{{ testimonial.role }}</div>
        </div>
      </div>

      <!-- Star Rating -->
      <div class="flex gap-1 mt-6">
        <StarIcon 
          v-for="i in testimonial.rating" 
          :key="i" 
          class="w-5 h-5 text-yellow-400"
        />
      </div>

      <!-- Decorative Pattern -->
      <div class="absolute top-0 right-0 w-32 h-32 opacity-5 pointer-events-none">
        <svg viewBox="0 0 100 100" class="w-full h-full">
          <circle cx="20" cy="20" r="2" fill="currentColor"/>
          <circle cx="40" cy="20" r="2" fill="currentColor"/>
          <circle cx="60" cy="20" r="2" fill="currentColor"/>
          <circle cx="80" cy="20" r="2" fill="currentColor"/>
          <circle cx="20" cy="40" r="2" fill="currentColor"/>
          <circle cx="40" cy="40" r="2" fill="currentColor"/>
          <circle cx="60" cy="40" r="2" fill="currentColor"/>
          <circle cx="80" cy="40" r="2" fill="currentColor"/>
        </svg>
      </div>
    </div>
  </div>
</template>