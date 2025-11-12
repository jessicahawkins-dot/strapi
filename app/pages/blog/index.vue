<template>
  <!-- Card Blog Slider -->
  <div class="max-w-[85rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
    <div class="relative">
      <!-- Slider Container -->
      <div class="overflow-hidden">
        <div 
          class="flex transition-transform duration-500 ease-out"
          :style="{ transform: `translateX(-${currentSlide * (100 / slidesPerView)}%)` }"
        >
          <!-- Blog Post Slide -->
          <div 
            v-for="(post, index) in posts" 
            :key="index"
            :class="[
              'flex-shrink-0 px-4',
              slidesPerView === 2 ? 'w-1/2' : 'w-full'
            ]"
          >
            <BlogCard :post="post" />
          </div>
          <!-- End Blog Post Slide -->
        </div>
      </div>

      <!-- Navigation Buttons -->
      <button 
        @click="prevSlide"
        :disabled="currentSlide === 0"
        class="absolute -left-4 top-1/2 -translate-y-1/2 z-10 bg-white dark:bg-neutral-800 p-3 rounded-full shadow-lg hover:bg-gray-50 dark:hover:bg-neutral-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        aria-label="Previous slide"
      >
        <svg class="w-6 h-6 text-primary dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button 
        @click="nextSlide"
        :disabled="currentSlide >= maxSlide"
        class="absolute -right-4 top-1/2 -translate-y-1/2 z-10 bg-white dark:bg-neutral-800 p-3 rounded-full shadow-lg hover:bg-gray-50 dark:hover:bg-neutral-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        aria-label="Next slide"
      >
        <svg class="w-6 h-6 text-primary dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <!-- Pagination Dots -->
      <div class="flex justify-center gap-2 mt-8">
        <button
          v-for="index in totalPages"
          :key="index"
          @click="goToSlide(index - 1)"
          :class="[
            'w-3 h-3 rounded-full transition-all',
            currentSlide === index - 1
              ? 'bg-primary dark:bg-blue-400 w-8' 
              : 'bg-primary-300 dark:bg-neutral-600'
          ]"
          :aria-label="`Go to page ${index}`"
        />
      </div>
    </div>
  </div>
  <!-- End Card Blog Slider -->
</template>

<script setup>
import { ref, computed } from 'vue'
import BlogCard from '~/components/Elements/BlogCard.vue'

// Accept posts as props (optional)
const props = defineProps({
  posts: {
    type: Array,
    default: () => []
  }
})

const posts = ref([
  {
    slug: 'how-to-get-buy-in-budget', // Add slug
    category: 'Business insight',
    title: 'How to get buy-in and budget for direct hiring',
    image: 'https://images.unsplash.com/photo-1606868306217-dbf5046868d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=560&q=80',
    link: '#', // This is now optional since we're using slug
    author: {
      name: 'Louise Donadieu',
      role: 'Strategic Marketing Consultant',
      avatar: 'https://images.unsplash.com/photo-1669837401587-f9a4cfe3126e?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=320&h=320&q=80'
    }
  },
  {
    slug: 'future-of-remote-work', // Add slug
    category: 'Technology',
    title: 'The future of remote work and digital collaboration',
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=560&q=80',
    link: '#',
    author: {
      name: 'Marcus Chen',
      role: 'Tech Industry Analyst',
      avatar: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=320&h=320&q=80'
    }
  },
  // ... more posts
])

// Slider state
const currentSlide = ref(0)
const slidesPerView = 2 // Shows 2 posts at a time

// Computed values
const totalPages = computed(() => Math.ceil(posts.value.length / slidesPerView))
const maxSlide = computed(() => posts.value.length - slidesPerView)

// Slider methods
const nextSlide = () => {
  if (currentSlide.value < maxSlide.value) {
    currentSlide.value += slidesPerView
  }
}

const prevSlide = () => {
  if (currentSlide.value > 0) {
    currentSlide.value -= slidesPerView
  }
}

const goToSlide = (pageIndex) => {
  currentSlide.value = pageIndex * slidesPerView
}
</script>

<style scoped>
/* Additional custom styles if needed */
</style>