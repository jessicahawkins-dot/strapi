<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/vue/24/outline'
import TestimonialCard from './Elements/TestimonialCard.vue'
import SectionBadge from './Elements/SectionBadge.vue'

const currentIndex = ref(0)
const isTransitioning = ref(true)

const testimonials = ref([
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'Real Estate Agent',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces',
    quote: 'PayPerClosing eliminated all my upfront risk. I closed 8 deals in my first quarter and only paid when I got paid. Game changer.',
    rating: 5
  },
  {
    id: 2,
    name: 'Michael Rodriguez',
    role: 'Managing Broker',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces',
    quote: 'The platform is incredibly intuitive. No complicated processes or hidden fees. Just straightforward tools that help me close deals faster.',
    rating: 5
  },
  {
    id: 3,
    name: 'Jennifer Thompson',
    role: 'Team Leader',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=faces',
    quote: 'I was skeptical about the pay-per-close model, but it\'s been the best investment decision I\'ve made. Tripled my revenue in 6 months.',
    rating: 5
  },
  {
    id: 4,
    name: 'David Kim',
    role: 'Independent Broker',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces',
    quote: 'The transparency is refreshing. I always know exactly what I\'m paying and when. No surprises, just results.',
    rating: 5
  },
  {
    id: 5,
    name: 'Amanda Foster',
    role: 'Real Estate Consultant',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=faces',
    quote: 'Support is incredible. They respond within minutes and actually understand the real estate business. Rare find.',
    rating: 5
  },
  {
    id: 6,
    name: 'James Peterson',
    role: 'Senior Agent',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=faces',
    quote: 'Finally, a platform that aligns with how I actually work. Pay-per-close makes so much more sense than monthly subscriptions.',
    rating: 5
  }
])

// Create infinite loop by tripling the array
const extendedTestimonials = computed(() => {
  return [...testimonials.value, ...testimonials.value, ...testimonials.value]
})

const originalLength = testimonials.value.length

// Start in the middle set
onMounted(() => {
  currentIndex.value = originalLength
})

const nextSlide = () => {
  isTransitioning.value = true
  currentIndex.value++
}

const previousSlide = () => {
  isTransitioning.value = true
  currentIndex.value--
}

const goToSlide = (index) => {
  isTransitioning.value = true
  currentIndex.value = originalLength + index
}

const getCurrentTestimonialIndex = () => {
  return ((currentIndex.value % originalLength) + originalLength) % originalLength
}

// Handle infinite loop reset
watch(currentIndex, (newIndex) => {
  if (newIndex === 0) {
    setTimeout(() => {
      isTransitioning.value = false
      currentIndex.value = originalLength
      setTimeout(() => {
        isTransitioning.value = true
      }, 50)
    }, 500)
  } else if (newIndex === extendedTestimonials.value.length - 1) {
    setTimeout(() => {
      isTransitioning.value = false
      currentIndex.value = originalLength - 1
      setTimeout(() => {
        isTransitioning.value = true
      }, 50)
    }, 500)
  }
})
</script>

<template>
  <section class="py-24 bg-gradient-to-br from-gray-50 via-gray-100 to-white overflow-hidden">
    <div class="container mx-auto px-4">
      <!-- Section Header -->
      <div class="max-w-2xl mx-auto text-center mb-16">
        <div><SectionBadge 
          text="Testimonials" 
          animation="fade-right" 
        /></div>
        <h2 data-aos="fade-up" class="text-balance text-4xl font-bold tracking-tighter sm:text-6xl">What Our Agents <span class="bg-gradient-to-br via-primary-300 from-rose-300 to-primary bg-clip-text text-transparent">Think</span></h2>
        <p data-aos="fade-up" class="mt-6 text-xl/8 text-gray-800">
          Real stories from a small group of people going ahead. But, truly stories, real success stories from different parts of this entire planet. Where our team manages their promises.
        </p>
      </div>

      <!-- Testimonial Slider -->
      <div class="max-w-3xl mx-auto relative">
        <div class="overflow-visible px-4">
          <div 
            class="flex"
            :class="{ 'transition-transform duration-500 ease-out': isTransitioning }"
            :style="{ transform: `translateX(calc(-${currentIndex * 100}% - ${currentIndex * 2}rem))` }"
          >
            <TestimonialCard
              v-for="(testimonial, idx) in extendedTestimonials"
              :key="`${testimonial.id}-${idx}`"
              :testimonial="testimonial"
              data-aos="flip-up"
            />
          </div>
        </div>

        <!-- Navigation Buttons -->
        <div class="flex gap-3 mt-8 justify-center">
          <button
            @click="previousSlide"
            class="bg-white rounded-full p-3 shadow-lg transition-all duration-300 border border-gray-200 hover:shadow-xl hover:scale-110"
            aria-label="Previous testimonial"
          >
            <ChevronLeftIcon class="w-5 h-5 text-gray-700" />
          </button>

          <button
            @click="nextSlide"
            class="bg-white rounded-full p-3 shadow-lg transition-all duration-300 border border-gray-200 hover:shadow-xl hover:scale-110"
            aria-label="Next testimonial"
          >
            <ChevronRightIcon class="w-5 h-5 text-gray-700" />
          </button>
        </div>

        <!-- Slide Indicators -->
        <div class="flex gap-2 mt-8 justify-center">
          <button
            v-for="(_, index) in testimonials"
            :key="index"
            @click="goToSlide(index)"
            :class="[
              'h-2 rounded-full transition-all duration-300',
              getCurrentTestimonialIndex() === index 
                ? 'w-8 bg-primary' 
                : 'w-2 bg-gray-300 hover:bg-gray-400'
            ]"
            :aria-label="`Go to slide ${index + 1}`"
          />
        </div>
      </div>
    </div>
  </section>
</template>