<template>
  <section class="relative py-24 lg:py-32 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
    <!-- Decorative elements -->
    <div class="absolute top-0 left-0 w-96 h-96 bg-[#2B7A9F]/5 rounded-full blur-3xl"></div>
    <div class="absolute bottom-0 right-0 w-96 h-96 bg-[#87C3DB]/5 rounded-full blur-3xl"></div>
    
    <!-- Subtle pattern -->
    <div class="absolute inset-0 opacity-5" style="background-image: radial-gradient(circle at 2px 2px, #2B7A9F 1px, transparent 0); background-size: 32px 32px;"></div>

    <div class="container mx-auto px-6 lg:px-8 relative z-10">
      
      <!-- Section Header -->
      <div class="text-center max-w-3xl mx-auto mb-16">
        <div 
          data-aos="fade-up"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2B7A9F]/10 border border-[#2B7A9F]/20 mb-6"
        >
          <svg class="w-4 h-4 text-[#2B7A9F]" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clip-rule="evenodd"/>
          </svg>
          <span class="text-[#2B7A9F] text-sm font-semibold">What Agents Say</span>
        </div>
        
        <h2 
          data-aos="fade-up" 
          data-aos-delay="100"
          class="text-4xl lg:text-5xl xl:text-6xl font-extrabold text-gray-900 mb-6"
        >
          Loved by Top Performers
          <span class="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-[#2B7A9F] to-[#164866]">
            Across the Country
          </span>
        </h2>
        
        <p 
          data-aos="fade-up" 
          data-aos-delay="200"
          class="text-lg lg:text-xl text-gray-600 leading-relaxed"
        >
          Don't just take our word for it. Here's what real estate professionals are saying about Territory Titan.
        </p>
      </div>

      <!-- Testimonial Slider -->
      <div data-aos="fade-up" data-aos-delay="300" class="max-w-6xl mx-auto">
        
        <!-- Main Testimonial Card -->
        <div class="relative bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
          
          <!-- Quote icon -->
          <div class="absolute top-8 left-8 text-[#2B7A9F]/10">
            <svg class="w-20 h-20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
            </svg>
          </div>

          <div class="grid md:grid-cols-5 gap-8 p-8 lg:p-12">
            
            <!-- Left: Testimonial Content -->
            <div class="md:col-span-3 space-y-6 relative z-10">
              
              <!-- Stars -->
              <div class="flex items-center gap-1">
                <svg v-for="i in 5" :key="i" class="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              </div>

              <!-- Testimonial Text -->
              <transition name="fade" mode="out-in">
                <blockquote :key="currentIndex" class="text-xl lg:text-2xl text-gray-800 leading-relaxed font-medium">
                  "{{ testimonials[currentIndex].quote }}"
                </blockquote>
              </transition>

              <!-- Author Info -->
              <transition name="fade" mode="out-in">
                <div :key="currentIndex" class="flex items-center gap-4 pt-4">
                  <div class="w-16 h-16 rounded-full bg-gradient-to-br from-[#2B7A9F] to-[#5FAFCF] flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                    {{ testimonials[currentIndex].initials }}
                  </div>
                  <div>
                    <div class="text-gray-900 font-bold text-lg">{{ testimonials[currentIndex].name }}</div>
                    <div class="text-gray-600">{{ testimonials[currentIndex].title }}</div>
                    <div class="text-[#2B7A9F] text-sm font-medium">{{ testimonials[currentIndex].location }}</div>
                  </div>
                </div>
              </transition>

              <!-- Stats -->
              <transition name="fade" mode="out-in">
                <div :key="currentIndex" class="flex gap-8 pt-6 border-t border-gray-200">
                  <div>
                    <div class="text-3xl font-bold text-[#2B7A9F]">{{ testimonials[currentIndex].stat1 }}</div>
                    <div class="text-gray-600 text-sm">{{ testimonials[currentIndex].stat1Label }}</div>
                  </div>
                  <div>
                    <div class="text-3xl font-bold text-[#2B7A9F]">{{ testimonials[currentIndex].stat2 }}</div>
                    <div class="text-gray-600 text-sm">{{ testimonials[currentIndex].stat2Label }}</div>
                  </div>
                </div>
              </transition>

            </div>

            <!-- Right: Image/Video -->
            <div class="md:col-span-2 flex items-center justify-center">
              <transition name="slide" mode="out-in">
                <div 
                  :key="currentIndex"
                  class="relative w-full max-w-sm"
                >
                  <!-- Screenshot/mockup placeholder -->
                  <div class="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl border-4 border-white shadow-xl overflow-hidden aspect-[3/4]">
                    <div class="absolute inset-0 flex items-center justify-center">
                      <div class="text-center p-8">
                        <div class="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#2B7A9F] to-[#5FAFCF] flex items-center justify-center text-white text-3xl font-bold">
                          {{ testimonials[currentIndex].initials }}
                        </div>
                        <div class="text-gray-700 font-bold text-lg mb-2">{{ testimonials[currentIndex].name }}</div>
                        <div class="text-gray-500 text-sm mb-4">Using Territory Titan</div>
                        
                        <!-- Mini dashboard mockup -->
                        <div class="bg-white rounded-lg p-4 shadow-md space-y-2">
                          <div class="flex justify-between items-center">
                            <span class="text-gray-600 text-xs">Active Deals</span>
                            <span class="text-[#2B7A9F] font-bold">{{ testimonials[currentIndex].deals }}</span>
                          </div>
                          <div class="flex justify-between items-center">
                            <span class="text-gray-600 text-xs">This Month</span>
                            <span class="text-[#2B7A9F] font-bold">{{ testimonials[currentIndex].closings }}</span>
                          </div>
                          <div class="w-full bg-gray-200 rounded-full h-2 mt-2">
                            <div class="bg-gradient-to-r from-[#2B7A9F] to-[#5FAFCF] h-2 rounded-full" :style="{ width: testimonials[currentIndex].progress + '%' }"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Video play button overlay (optional) -->
                  <button 
                    v-if="testimonials[currentIndex].hasVideo"
                    class="absolute inset-0 flex items-center justify-center group"
                  >
                    <div class="w-20 h-20 bg-white rounded-full shadow-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <svg class="w-8 h-8 text-[#2B7A9F] ml-1" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"/>
                      </svg>
                    </div>
                  </button>
                </div>
              </transition>
            </div>

          </div>

        </div>

        <!-- Navigation -->
        <div class="flex items-center justify-between mt-8">
          
          <!-- Navigation Arrows -->
          <div class="flex items-center gap-3">
            <button 
              @click="prevTestimonial"
              class="w-12 h-12 rounded-full bg-white border-2 border-gray-300 hover:border-[#2B7A9F] hover:bg-[#2B7A9F] hover:text-white text-gray-700 transition-all duration-300 flex items-center justify-center group"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
              </svg>
            </button>
            
            <button 
              @click="nextTestimonial"
              class="w-12 h-12 rounded-full bg-white border-2 border-gray-300 hover:border-[#2B7A9F] hover:bg-[#2B7A9F] hover:text-white text-gray-700 transition-all duration-300 flex items-center justify-center group"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </button>
          </div>

          <!-- Dots -->
          <div class="flex items-center gap-2">
            <button
              v-for="(testimonial, index) in testimonials"
              :key="index"
              @click="currentIndex = index"
              class="transition-all duration-300"
              :class="index === currentIndex 
                ? 'w-12 h-3 bg-gradient-to-r from-[#2B7A9F] to-[#164866] rounded-full' 
                : 'w-3 h-3 bg-gray-300 hover:bg-[#2B7A9F]/50 rounded-full'"
            ></button>
          </div>

          <!-- Counter -->
          <div class="text-gray-600 font-medium">
            {{ currentIndex + 1 }} / {{ testimonials.length }}
          </div>

        </div>

      </div>

      <!-- Trust Badges -->
      <div data-aos="fade-up" data-aos-delay="400" class="mt-20">
        <p class="text-center text-gray-500 text-sm mb-8 font-medium">TRUSTED BY AGENTS AT</p>
        <div class="flex flex-wrap items-center justify-center gap-12 lg:gap-16 opacity-60">
          <!-- Logo placeholders -->
          <div class="text-gray-400 font-bold text-2xl">Keller Williams</div>
          <div class="text-gray-400 font-bold text-2xl">RE/MAX</div>
          <div class="text-gray-400 font-bold text-2xl">Century 21</div>
          <div class="text-gray-400 font-bold text-2xl">Coldwell Banker</div>
          <div class="text-gray-400 font-bold text-2xl">eXp Realty</div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const currentIndex = ref(0)
let autoPlayInterval = null

const testimonials = ref([
  {
    quote: "Territory Titan completely transformed how I manage my pipeline. I went from drowning in spreadsheets to closing 40% more deals. The automation alone saves me 10 hours every week.",
    name: "Sarah Mitchell",
    initials: "SM",
    title: "Top Producer",
    location: "Austin, TX • Keller Williams",
    stat1: "40%",
    stat1Label: "More Closings",
    stat2: "10hrs",
    stat2Label: "Saved Weekly",
    deals: "23",
    closings: "8",
    progress: 85,
    hasVideo: true
  },
  {
    quote: "I've tried every CRM out there. Territory Titan is the first one that actually makes sense for real estate. The interface is clean, the automations work, and my follow-up rate went from 60% to 98%.",
    name: "Marcus Rodriguez",
    initials: "MR",
    title: "Luxury Specialist",
    location: "Miami, FL • RE/MAX",
    stat1: "98%",
    stat1Label: "Follow-up Rate",
    stat2: "$4.2M",
    stat2Label: "In Pipeline",
    deals: "18",
    closings: "6",
    progress: 92,
    hasVideo: false
  },
  {
    quote: "The mobile app is a game-changer. I can update deals from showings, respond to leads on the road, and my entire team stays synced. We've never been more organized or productive.",
    name: "Jennifer Chen",
    initials: "JC",
    title: "Team Leader",
    location: "Seattle, WA • Coldwell Banker",
    stat1: "15",
    stat1Label: "Team Members",
    stat2: "247",
    stat2Label: "Deals This Year",
    deals: "42",
    closings: "12",
    progress: 78,
    hasVideo: true
  },
  {
    quote: "I was skeptical about switching CRMs, but Territory Titan made it painless. Setup took 5 minutes, all my contacts imported perfectly, and the support team was incredible. Best decision I made this year.",
    name: "David Thompson",
    initials: "DT",
    title: "Investment Specialist",
    location: "Denver, CO • eXp Realty",
    stat1: "5min",
    stat1Label: "Setup Time",
    stat2: "100%",
    stat2Label: "Data Migrated",
    deals: "31",
    closings: "9",
    progress: 88,
    hasVideo: false
  },
  {
    quote: "As a new agent, Territory Titan gave me systems that typically take years to develop. The templates, automations, and pipeline views make me look like a seasoned pro. My broker is impressed!",
    name: "Emily Santos",
    initials: "ES",
    title: "Rising Star Agent",
    location: "Phoenix, AZ • Century 21",
    stat1: "6mo",
    stat1Label: "Using TT",
    stat2: "14",
    stat2Label: "Deals Closed",
    deals: "19",
    closings: "5",
    progress: 72,
    hasVideo: true
  }
])

const nextTestimonial = () => {
  currentIndex.value = (currentIndex.value + 1) % testimonials.value.length
}

const prevTestimonial = () => {
  currentIndex.value = currentIndex.value === 0 
    ? testimonials.value.length - 1 
    : currentIndex.value - 1
}

// Auto-play functionality
const startAutoPlay = () => {
  autoPlayInterval = setInterval(() => {
    nextTestimonial()
  }, 7000) // Change every 7 seconds
}

const stopAutoPlay = () => {
  if (autoPlayInterval) {
    clearInterval(autoPlayInterval)
  }
}

onMounted(() => {
  startAutoPlay()
})

onUnmounted(() => {
  stopAutoPlay()
})
</script>

<style scoped>
/* Fade transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Slide transition for image */
.slide-enter-active,
.slide-leave-active {
  transition: all 0.5s ease;
}

.slide-enter-from {
  opacity: 0;
  transform: translateX(30px);
}

.slide-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}
</style>