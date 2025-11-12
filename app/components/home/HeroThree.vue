<template>
  <div class="relative flex flex-col items-center justify-center min-h-screen px-4 md:px-16 lg:px-24 xl:px-32 bg-gray-900 text-white overflow-hidden">
    
    <!-- Gradient blurs -->
    <div class="absolute top-28 -z-1 left-1/4 w-72 h-72 bg-[#2B7A9F] opacity-30 blur-[300px]"></div>
    <div class="absolute bottom-0 right-1/4 w-96 h-96 bg-[#164866] opacity-20 blur-[300px]"></div>
    
    <!-- Subtle grid pattern -->
    <div class="absolute inset-0 opacity-5" style="background-image: radial-gradient(circle at 2px 2px, #2B7A9F 1px, transparent 0); background-size: 40px 40px;"></div>

    <div class="relative z-10 flex flex-col items-center pt-32 pb-20">
      
      <!-- Social Proof Badge -->
      <div data-aos="fade-down" class="flex items-center mb-8">
        <div class="flex -space-x-2 pr-3">
          <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop" alt="agent" class="w-7 h-7 rounded-full border-2 border-white hover:-translate-y-0.5 transition z-[1]">
          <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop" alt="agent" class="w-7 h-7 rounded-full border-2 border-white hover:-translate-y-0.5 transition z-[2]">
          <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop" alt="agent" class="w-7 h-7 rounded-full border-2 border-white hover:-translate-y-0.5 transition z-[3]">
          <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop" alt="agent" class="w-7 h-7 rounded-full border-2 border-white hover:-translate-y-0.5 transition z-[4]">
        </div>
        <div>
          <div class="flex items-center gap-1 mb-1">
            <svg v-for="i in 5" :key="i" class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
          </div>
          <p class="text-sm text-gray-300">Trusted by <span class="font-semibold text-white">1,200+</span> agents</p>
        </div>
      </div>

      <!-- Main Headline -->
      <h1 
        data-aos="fade-up" 
        data-aos-delay="100"
        class="text-5xl leading-tight md:text-6xl md:leading-tight lg:text-7xl lg:leading-tight font-extrabold max-w-4xl text-center mb-6"
      >
        {{ heroData.heroTitle }}
        <span class="block text-transparent bg-clip-text gradient-text mt-2">
          Close More Deals
        </span>
      </h1>

      <!-- Subheading -->
      <p 
        data-aos="fade-up" 
        data-aos-delay="200"
        class="text-lg md:text-xl text-center text-gray-300 max-w-2xl mb-10 leading-relaxed"
      >
        No complexity. No busywork. Just a clean, powerful platform that helps real estate agents manage their pipeline and close deals faster.
      </p>

      <!-- CTA Buttons -->
      <div 
        data-aos="fade-up" 
        data-aos-delay="300"
        class="flex flex-col sm:flex-row items-center gap-4 mb-16"
      >
        <button 
          @click="showModal = true"
          class="group bg-gradient-to-r from-[#2B7A9F] to-[#164866] hover:from-[#5FAFCF] hover:to-[#2B7A9F] text-white rounded-full px-8 h-12 font-bold transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#2B7A9F]/50 flex items-center gap-2"
        >
          Start Free Trial
          <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
          </svg>
        </button>
        
        <button 
          @click="playDemo"
          class="flex items-center gap-2 border-2 border-gray-700 hover:border-[#2B7A9F] hover:bg-[#2B7A9F]/10 transition-all rounded-full px-7 h-12 font-semibold group"
        >
          <svg class="w-5 h-5 text-[#5FAFCF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/>
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          <span>Watch Demo</span>
        </button>
      </div>

      <!-- Dashboard Showcase Image -->
      <div 
        data-aos="zoom-in" 
        data-aos-delay="400"
        class="w-full max-w-6xl relative"
      >
        <!-- Glow effect behind image -->
        <div class="absolute inset-0 bg-gradient-to-t from-[#2B7A9F]/20 to-transparent blur-3xl"></div>
        
        <!-- Main showcase -->
        <div class="relative rounded-2xl overflow-hidden border-4 border-gray-800 shadow-2xl bg-gradient-to-br from-gray-800 to-gray-900">
          
          <!-- Browser chrome -->
          <div class="bg-gray-800 border-b border-gray-700 px-4 py-3 flex items-center gap-2">
            <div class="flex gap-2">
              <div class="w-3 h-3 rounded-full bg-red-500"></div>
              <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div class="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div class="flex-1 mx-4">
              <div class="bg-gray-900 rounded-lg px-4 py-1.5 text-gray-400 text-sm max-w-md mx-auto text-center">
                app.territorytitan.com/dashboard
              </div>
            </div>
          </div>

          <!-- Dashboard Content -->
          <div class="p-8 space-y-6">
            
            <!-- Header -->
            <div class="flex items-center justify-between">
              <div>
                <h2 class="text-2xl font-bold text-white mb-1">Your Pipeline</h2>
                <p class="text-gray-400">{{ activeDealCount }} active deals worth ${{ totalPipelineValue }}</p>
              </div>
              <div class="flex gap-3">
                <button class="px-4 py-2 bg-[#2B7A9F] text-white rounded-lg hover:bg-[#236586] transition">
                  Add Deal
                </button>
                <button class="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition">
                  Filter
                </button>
              </div>
            </div>

            <!-- Stats Cards -->
            <div class="grid grid-cols-4 gap-4">
              <div class="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
                <div class="text-gray-400 text-sm mb-2">Close Rate</div>
                <div class="text-3xl font-bold text-white">87%</div>
                <div class="text-emerald-400 text-xs mt-1">↑ 12% this month</div>
              </div>
              <div class="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
                <div class="text-gray-400 text-sm mb-2">Pipeline Value</div>
                <div class="text-3xl font-bold text-white">$2.4M</div>
                <div class="text-emerald-400 text-xs mt-1">↑ 18% this month</div>
              </div>
              <div class="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
                <div class="text-gray-400 text-sm mb-2">Active Deals</div>
                <div class="text-3xl font-bold text-white">23</div>
                <div class="text-gray-400 text-xs mt-1">8 closing soon</div>
              </div>
              <div class="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
                <div class="text-gray-400 text-sm mb-2">This Month</div>
                <div class="text-3xl font-bold text-white">12</div>
                <div class="text-emerald-400 text-xs mt-1">Best month yet</div>
              </div>
            </div>

            <!-- Deals List -->
            <div class="space-y-3">
              <div class="flex items-center justify-between bg-gray-800/30 rounded-xl p-4 border border-gray-700 hover:border-[#2B7A9F]/50 transition-colors">
                <div class="flex items-center gap-4">
                  <div class="w-12 h-12 rounded-lg bg-gradient-to-br from-[#2B7A9F] to-[#5FAFCF] flex items-center justify-center">
                    <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
                    </svg>
                  </div>
                  <div>
                    <div class="text-white font-semibold">4521 Oak Street</div>
                    <div class="text-gray-400 text-sm">Springfield, MO</div>
                  </div>
                </div>
                <div class="text-right">
                  <div class="text-white font-bold">$625K</div>
                  <div class="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-xs font-semibold inline-block mt-1">
                    Under Contract
                  </div>
                </div>
              </div>

              <div class="flex items-center justify-between bg-gray-800/30 rounded-xl p-4 border border-gray-700 hover:border-[#2B7A9F]/50 transition-colors">
                <div class="flex items-center gap-4">
                  <div class="w-12 h-12 rounded-lg bg-gradient-to-br from-[#2B7A9F] to-[#5FAFCF] flex items-center justify-center">
                    <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
                    </svg>
                  </div>
                  <div>
                    <div class="text-white font-semibold">1847 Pine Avenue</div>
                    <div class="text-gray-400 text-sm">Springfield, MO</div>
                  </div>
                </div>
                <div class="text-right">
                  <div class="text-white font-bold">$890K</div>
                  <div class="px-3 py-1 bg-orange-500/20 text-orange-400 rounded-full text-xs font-semibold inline-block mt-1">
                    Showing Today
                  </div>
                </div>
              </div>

              <div class="flex items-center justify-between bg-gray-800/30 rounded-xl p-4 border border-gray-700 hover:border-[#2B7A9F]/50 transition-colors">
                <div class="flex items-center gap-4">
                  <div class="w-12 h-12 rounded-lg bg-gradient-to-br from-[#2B7A9F] to-[#5FAFCF] flex items-center justify-center">
                    <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
                    </svg>
                  </div>
                  <div>
                    <div class="text-white font-semibold">923 Maple Drive</div>
                    <div class="text-gray-400 text-sm">Springfield, MO</div>
                  </div>
                </div>
                <div class="text-right">
                  <div class="text-white font-bold">$425K</div>
                  <div class="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-semibold inline-block mt-1">
                    New Lead
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        <!-- Floating badge -->
        <div class="absolute -bottom-6 -right-6 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-6 shadow-2xl border-2 border-emerald-400/30 backdrop-blur-sm">
          <div class="text-center">
            <div class="text-3xl font-bold text-white mb-1">$2.4M</div>
            <div class="text-emerald-50 font-semibold text-sm">In Your Pipeline</div>
          </div>
        </div>
      </div>

      <!-- Trust Badges -->
      <div 
        data-aos="fade-up" 
        data-aos-delay="500"
        class="mt-24 text-center"
      >
        <p class="text-gray-500 text-sm mb-6 font-medium">TRUSTED BY AGENTS AT</p>
        <div class="flex flex-wrap items-center justify-center gap-8 lg:gap-12 opacity-40">
          <div class="text-gray-400 font-bold text-xl">Keller Williams</div>
          <div class="text-gray-400 font-bold text-xl">RE/MAX</div>
          <div class="text-gray-400 font-bold text-xl">Century 21</div>
          <div class="text-gray-400 font-bold text-xl">Coldwell Banker</div>
        </div>
      </div>

    </div>

    <!-- Modal -->
    <TerritoryModalForm 
      v-model="showModal"
      @application-submit="handleApplication"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import TerritoryModalForm from '../Modal/TerritoryModalForm.vue'

const showModal = ref(false)

const { find } = useStrapi()

const { data: homePageData, pending, error } = useLazyAsyncData(
  'home-page',
  () => find('home-page', {
    populate: {
      hero: true,
    }
  })
)

// FIXED: Removed .attributes
const heroData = computed(() => {
  const hero = homePageData.value?.data?.hero  // Changed from data.attributes.hero
  
  return hero || {
    heroTitle: 'The CRM That Helps You Close More Deals',
    heroSubtitle: 'No complexity. No busywork. Just a clean, powerful platform...'
  }
})

const activeDealCount = computed(() => 23)
const totalPipelineValue = computed(() => '2.4M')

const playDemo = () => {
  console.log('Playing demo...')
}

const handleApplication = async (applicationData) => {
  console.log('New trial signup:', applicationData)
  
  try {
    await $fetch('/api/trial-signups', {
      method: 'POST',
      body: applicationData
    })
    
    console.log('Trial signup saved successfully!')
  } catch (error) {
    console.error('Failed to save signup:', error)
  }
}
</script>

<style scoped>
.gradient-text {
  background: linear-gradient(to right, #87C3DB, #2B7A9F, #164866);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
</style>

<style scoped>
/* Any additional custom styles if needed */
</style>