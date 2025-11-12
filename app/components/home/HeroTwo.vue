<template>
  <div>
    <div class="bg-gray-900 min-h-[90vh] flex items-center relative overflow-hidden">
      <!-- Animated grid background -->
      <div class="absolute inset-0 bg-[linear-gradient(to_right,#2B7A9F15_1px,transparent_1px),linear-gradient(to_bottom,#2B7A9F15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>
      
      <!-- Enhanced gradient blur with TT colors -->
      <div
        class="absolute inset-0 m-auto max-w-xs h-[357px] blur-[118px] sm:max-w-md md:max-w-lg animate-pulse-slow"
        style="
          background: linear-gradient(
            106.89deg,
            rgba(43, 122, 159, 0.15) 15.73%,
            rgba(22, 72, 102, 0.25) 15.74%,
            rgba(135, 195, 219, 0.12) 56.49%,
            rgba(27, 80, 109, 0.3) 115.91%
          );
        "
      ></div>

      <section class="container mx-auto px-6 pt-16 pb-42 lg:py-24 lg:px-8 relative z-10">
        <div class="max-w-screen-xl mx-auto px-4 md:px-8">
          <div class="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            
            <!-- Left: Content -->
            <div class="space-y-6 text-center lg:text-left">
              <!-- Animated stats bar -->
              <div data-aos="fade-down" data-aos-duration="300" class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-[#2B7A9F]/30 backdrop-blur-sm">
                <span class="relative flex h-2 w-2">
                  <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5FAFCF] opacity-75"></span>
                  <span class="relative inline-flex rounded-full h-2 w-2 bg-[#2B7A9F]"></span>
                </span>
                <span class="text-gray-300 text-sm">
                  <span class="text-[#5FAFCF] font-semibold">{{ Math.floor(animatedDeals) }}</span> deals closed this week by Territory Titan users
                </span>
              </div>

              <h1
                data-aos="fade-down" 
                data-aos-duration="300" 
                data-aos-delay="100"
                class="text-5xl text-white font-extrabold lg:text-6xl xl:text-7xl leading-[1.1]"
              >
                The CRM Built For 
                <span class="gradient-text">Closers, Not Clicks.</span>
              </h1>
              
              <p data-aos="fade-down" data-aos-delay="200" class="text-lg lg:text-xl text-gray-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Stop wrestling with bloated software. Territory Titan gives you powerful pipeline management, intelligent automation, and deal tracking that actually helps you close—without the complexity.
              </p>

              <!-- Key Benefits Pills -->
          <div data-aos="fade-right" data-aos-delay="300" class="flex flex-wrap gap-3">
            <div class="flex items-center gap-2 px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-full backdrop-blur-sm">
              <svg class="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
              <span class="text-gray-200 font-medium">Set up in 5 minutes</span>
            </div>
            <div class="flex items-center gap-2 px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-full backdrop-blur-sm">
              <svg class="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
              <span class="text-gray-200 font-medium">No credit card needed</span>
            </div>
          </div>


              <!-- Stats Grid -->
              <div data-aos="fade-up" data-aos-delay="300" class="grid grid-cols-3 gap-6 lg:gap-8 pt-4 pb-4">
                <div class="text-center lg:text-left">
                  <div class="text-3xl lg:text-4xl font-bold text-white mb-1">{{ Math.floor(animatedTime) }}%</div>
                  <div class="text-xs lg:text-sm text-gray-400">Less Admin Work</div>
                </div>
                <div class="text-center lg:text-left">
                  <div class="text-3xl lg:text-4xl font-bold text-white mb-1">{{ Math.floor(animatedFollowUp) }}%</div>
                  <div class="text-xs lg:text-sm text-gray-400">Better Follow-Up</div>
                </div>
                <div class="text-center lg:text-left">
                  <div class="text-3xl lg:text-4xl font-bold text-white mb-1">{{ Math.floor(animatedSetup) }}min</div>
                  <div class="text-xs lg:text-sm text-gray-400">Setup Time</div>
                </div>
              </div>

              <!-- CTAs -->
              <div data-aos="fade-up" data-aos-delay="400" class="pb-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <CtaButton 
                  text="Start For Free"
                  as-button
                  @click="showModal = true"
                />
                
                <button
                  @click="scrollToDemo"
                  class="group inline-flex items-center gap-2 px-6 py-3 text-white hover:text-[#5FAFCF] transition-all"
                >
                  <span class="text-base font-medium">Watch Demo</span>
                  <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </button>
              </div>

              <!-- Trust badges -->
              <div data-aos="fade-up" data-aos-delay="500" class="flex items-center justify-center lg:justify-start gap-6 pt-4 flex-wrap pb-12">
                <div class="flex items-center gap-2 text-gray-400 text-sm">
                  <svg class="w-5 h-5 text-[#2B7A9F]" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                  </svg>
                  <span>No credit card required</span>
                </div>
                <div class="flex items-center gap-2 text-gray-400 text-sm">
                  <svg class="w-5 h-5 text-[#2B7A9F]" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clip-rule="evenodd" />
                  </svg>
                  <span>Cancel anytime</span>
                </div>
              </div>
            </div>

            <!-- Right: Floating Dashboard Mockup -->
            <div 
              data-aos="fade-left" 
              data-aos-delay="200"
              class="hidden lg:block relative"
              @mousemove="handleMouseMove"
              @mouseleave="tiltX = 0; tiltY = 0"
            >
              <div 
                class="relative transition-transform duration-300 ease-out"
                :style="{ transform: `perspective(1000px) rotateY(${tiltX}deg) rotateX(${tiltY}deg)` }"
              >
                <!-- Glow effect -->
                <div class="absolute -inset-4 bg-gradient-to-r from-[#2B7A9F]/20 to-[#164866]/20 rounded-3xl blur-2xl"></div>
                
                <!-- Dashboard mockup -->
                <div class="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700 shadow-2xl overflow-hidden">
                  <!-- Header -->
                  <div class="bg-gradient-to-br from-[#2B7A9F] via-[#236586] to-[#164866] px-6 py-4 flex items-center justify-between">
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                      </div>
                      <div>
                        <div class="text-white font-semibold">Your Pipeline</div>
                        <div class="text-white/80 text-sm">{{ mockDeals.length }} Active Deals</div>
                      </div>
                    </div>
                    <div class="px-3 py-1.5 bg-emerald-500 rounded-full text-white text-xs font-semibold flex items-center gap-1.5">
                      <span class="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                      Live
                    </div>
                  </div>

                  <!-- Stats -->
                  <div class="p-6 space-y-5">
                    <div class="grid grid-cols-2 gap-4">
                      <div class="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
                        <div class="text-gray-400 text-xs font-medium mb-2">Pipeline Value</div>
                        <div class="text-3xl font-bold text-white mb-1">${{ Math.floor(animatedPipeline) }}K</div>
                        <div class="text-xs text-[#5FAFCF] font-medium">↑ 18% this month</div>
                      </div>
                      <div class="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
                        <div class="text-gray-400 text-xs font-medium mb-2">Close Rate</div>
                        <div class="text-3xl font-bold text-white mb-1">{{ Math.floor(animatedCloseRate) }}%</div>
                        <div class="text-xs text-[#5FAFCF] font-medium">Above average</div>
                      </div>
                    </div>

                    <!-- Recent deals -->
                    <div class="space-y-3">
                      <div class="flex items-center justify-between">
                        <div class="text-xs text-gray-400 font-semibold uppercase tracking-wider">Hot Deals</div>
                        <div class="text-xs text-[#2B7A9F] font-medium">View all →</div>
                      </div>
                      <div 
                        v-for="(deal, index) in mockDeals" 
                        :key="index"
                        class="flex items-center justify-between p-3.5 bg-gray-800/30 rounded-xl border border-gray-700/50 hover:border-[#2B7A9F]/50 transition-all group cursor-pointer"
                      >
                        <div class="flex items-center gap-3">
                          <div class="w-10 h-10 rounded-full bg-gradient-to-br from-[#2B7A9F] to-[#5FAFCF] flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
                            {{ deal.initials }}
                          </div>
                          <div>
                            <div class="text-white text-sm font-medium group-hover:text-[#5FAFCF] transition-colors">{{ deal.name }}</div>
                            <div class="text-gray-400 text-xs mt-0.5 flex items-center gap-1.5">
                              <span :class="deal.statusColor" class="w-1.5 h-1.5 rounded-full"></span>
                              {{ deal.status }}
                            </div>
                          </div>
                        </div>
                        <div class="text-right flex-shrink-0 ml-4">
                          <div class="text-white text-sm font-semibold">{{ deal.value }}</div>
                          <div class="text-gray-400 text-xs mt-0.5">{{ deal.time }}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Floating badges -->
                <div class="absolute -top-6 -right-6 bg-gradient-to-br from-[#2B7A9F] to-[#164866] rounded-xl px-4 py-2.5 shadow-xl border border-[#2B7A9F]/30 backdrop-blur-sm rotate-3 hover:rotate-0 transition-transform">
                  <div class="text-white text-xs font-bold">⚡ Real-Time Sync</div>
                  <div class="text-white/80 text-xs">Instant updates</div>
                </div>

                <div class="absolute bottom-0 -left-6 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl px-4 py-2.5 shadow-xl border border-emerald-400/30 backdrop-blur-sm -rotate-3 hover:rotate-0 transition-transform">
                  <div class="text-white text-xs font-bold">🎯 Smart Automation</div>
                  <div class="text-emerald-50 text-xs">Never miss a follow-up</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <!-- Activity ticker at bottom -->
      <div class="absolute bottom-0 left-0 right-0 bg-gray-800/90 backdrop-blur-md border-t border-[#2B7A9F]/20 py-4 z-20">
        <div class="ticker-wrapper">
          <div class="ticker-content">
            <span v-for="(activity, index) in duplicatedActivities" :key="index" class="ticker-item">
              <span class="inline-flex items-center gap-2 text-gray-300 text-sm">
                <span class="w-1.5 h-1.5 rounded-full bg-[#5FAFCF]"></span>
                {{ activity }}
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>

    <TerritoryModalForm 
      v-model="showModal"
      @application-submit="handleApplication"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import CtaButton from '../Elements/CtaButton.vue'
import TerritoryModalForm from '../Modal/TerritoryModalForm.vue'

const showModal = ref(false)
const tiltX = ref(0)
const tiltY = ref(0)

// Animated counters
const animatedDeals = ref(0)
const animatedTime = ref(0)
const animatedFollowUp = ref(0)
const animatedSetup = ref(0)
const animatedPipeline = ref(0)
const animatedCloseRate = ref(0)

// Mock data for dashboard
const mockDeals = ref([
  { 
    name: '4521 Oak Street', 
    initials: 'OS', 
    status: 'Under Contract', 
    statusColor: 'bg-emerald-400',
    value: '$625K', 
    time: 'Closes in 12d' 
  },
  { 
    name: '1847 Pine Avenue', 
    initials: 'PA', 
    status: 'Hot Lead', 
    statusColor: 'bg-orange-400',
    value: '$890K', 
    time: 'Follow up today' 
  },
  { 
    name: '923 Maple Drive', 
    initials: 'MD', 
    status: 'Showing Scheduled', 
    statusColor: 'bg-[#5FAFCF]',
    value: '$425K', 
    time: 'Tomorrow 2pm' 
  }
])

const activities = ref([
  'Sarah M. closed $625K deal in Austin',
  'Mike R. automated 47 follow-ups this week',
  'Jennifer P. added 8 new properties to pipeline',
  'Tom S. achieved 94% contact rate with auto-dialers',
  'Lisa K. saved 12 hours with smart templates',
  'David M. closed 3 deals using Territory Titan',
  'Rachel B. integrated her entire contact list in 5 minutes',
  'Chris W. never missed a follow-up with reminders'
])

// Computed property for duplicated activities
const duplicatedActivities = computed(() => [...activities.value, ...activities.value])

// Mouse tilt effect
const handleMouseMove = (e) => {
  const rect = e.currentTarget.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  
  const centerX = rect.width / 2
  const centerY = rect.height / 2
  
  tiltX.value = ((x - centerX) / centerX) * 5
  tiltY.value = ((centerY - y) / centerY) * 5
}

// Animate counters on mount
const animateValue = (ref, target, duration = 2000) => {
  const start = 0
  const increment = target / (duration / 16)
  
  const timer = setInterval(() => {
    ref.value += increment
    if (ref.value >= target) {
      ref.value = target
      clearInterval(timer)
    }
  }, 16)
}

onMounted(() => {
  animateValue(animatedDeals, 127, 1500)
  animateValue(animatedTime, 65, 2000)
  animateValue(animatedFollowUp, 94, 2000)
  animateValue(animatedSetup, 5, 1800)
  animateValue(animatedPipeline, 3847, 2200)
  animateValue(animatedCloseRate, 87, 1900)
})

const scrollToDemo = () => {
  const demoSection = document.getElementById('demo-section')
  if (demoSection) {
    demoSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

const handleApplication = async (applicationData) => {
  console.log('New trial signup:', applicationData)
  
  try {
    await $fetch('/api/trial-signups', {
      method: 'POST',
      body: applicationData
    })
    
    await $fetch('/api/notifications/new-signup', {
      method: 'POST',
      body: {
        to: 'admin@territorytitan.com',
        signup: applicationData
      }
    })
    
    console.log('Trial signup saved successfully!')
  } catch (error) {
    console.error('Failed to save signup:', error)
  }
}
</script>

<style scoped>
.gradient-text {
  --tw-gradient-from: #87C3DB var(--tw-gradient-from-position);
  --tw-gradient-stops: var(--tw-gradient-from), #2B7A9F var(--tw-gradient-via-position), var(--tw-gradient-to);
  --tw-gradient-to: #164866 var(--tw-gradient-to-position);
  background-image: linear-gradient(to bottom right, var(--tw-gradient-stops));
  background-size: 200% 200%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: gradient-shift 3s ease infinite;
}

@keyframes gradient-shift {
  0%, 100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

@keyframes pulse-slow {
  0%, 100% {
    opacity: 0.5;
  }
  50% {
    opacity: 0.8;
  }
}

.animate-pulse-slow {
  animation: pulse-slow 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

/* Ticker animation */
.ticker-wrapper {
  width: 100%;
  overflow: hidden;
}

.ticker-content {
  display: flex;
  animation: ticker 40s linear infinite;
  width: fit-content;
}

.ticker-item {
  display: inline-flex;
  padding: 0 3rem;
  white-space: nowrap;
}

@keyframes ticker {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}
</style>