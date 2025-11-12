<template>
  <section class="relative py-24 lg:py-32 bg-gradient-to-b from-gray-900 to-gray-800 overflow-hidden">
    <!-- Background elements -->
    <div class="absolute inset-0 bg-[linear-gradient(to_right,#2B7A9F08_1px,transparent_1px),linear-gradient(to_bottom,#2B7A9F08_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
    
    <!-- Gradient orbs -->
    <div class="absolute top-1/4 right-0 w-96 h-96 bg-[#2B7A9F]/10 rounded-full blur-3xl"></div>
    <div class="absolute bottom-1/4 left-0 w-96 h-96 bg-[#164866]/10 rounded-full blur-3xl"></div>

    <div class="container mx-auto px-6 lg:px-8 relative z-10">
      <!-- Section Header -->
      <div class="text-center max-w-3xl mx-auto mb-16">
        <div 
          data-aos="fade-up"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2B7A9F]/10 border border-[#2B7A9F]/30 backdrop-blur-sm mb-6"
        >
          <svg class="w-4 h-4 text-[#5FAFCF]" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
            <path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
          </svg>
          <span class="text-gray-300 text-sm font-medium">Powerful Features</span>
        </div>
        
        <h2 
          data-aos="fade-up" 
          data-aos-delay="100"
          class="text-4xl lg:text-5xl xl:text-6xl font-extrabold text-white mb-6"
        >
          Built for Real Estate
          <span class="gradient-text block mt-2">Perfected for You</span>
        </h2>
        
        <p 
          data-aos="fade-up" 
          data-aos-delay="200"
          class="text-lg lg:text-xl text-gray-400 leading-relaxed"
        >
          Everything you need to manage deals, automate follow-ups, and close more—all in one beautiful platform.
        </p>
      </div>

      <!-- Tabs Navigation -->
      <div 
        data-aos="fade-up" 
        data-aos-delay="300"
        class="flex justify-center mb-12"
      >
        <div class="inline-flex flex-wrap justify-center gap-3 p-2 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl">
          <button
            v-for="(feature, index) in features"
            :key="index"
            @click="activeTab = index"
            class="relative px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300"
            :class="activeTab === index 
              ? 'bg-gradient-to-r from-[#2B7A9F] to-[#164866] text-white shadow-lg' 
              : 'text-gray-400 hover:text-white hover:bg-gray-700/50'"
          >
            <span class="relative z-10 flex items-center gap-2">
              <component :is="feature.icon" class="w-5 h-5" />
              {{ feature.tab }}
            </span>
          </button>
        </div>
      </div>

      <!-- Tab Content -->
      <div class="max-w-7xl mx-auto">
        <transition name="fade" mode="out-in">
          <div :key="activeTab" class="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            <!-- Left: Content -->
            <div class="space-y-6">
              <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2B7A9F]/10 border border-[#2B7A9F]/30">
                <component :is="features[activeTab].icon" class="w-5 h-5 text-[#5FAFCF]" />
                <span class="text-[#5FAFCF] text-sm font-semibold">{{ features[activeTab].badge }}</span>
              </div>

              <h3 class="text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                {{ features[activeTab].title }}
              </h3>

              <p class="text-xl text-gray-400 leading-relaxed">
                {{ features[activeTab].description }}
              </p>

              <!-- Feature Points -->
              <ul class="space-y-4 pt-4">
                <li 
                  v-for="(point, idx) in features[activeTab].points"
                  :key="idx"
                  class="flex items-start gap-3"
                >
                  <div class="mt-1 flex-shrink-0">
                    <svg class="w-6 h-6 text-[#5FAFCF]" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                    </svg>
                  </div>
                  <div>
                    <h4 class="text-white font-semibold mb-1">{{ point.title }}</h4>
                    <p class="text-gray-400 text-sm leading-relaxed">{{ point.desc }}</p>
                  </div>
                </li>
              </ul>

              <!-- CTA Buttons -->
              <div class="flex flex-wrap items-center gap-4 pt-4">
                <button class="group px-6 py-3 bg-gradient-to-r from-[#2B7A9F] to-[#164866] text-white rounded-xl font-semibold hover:shadow-xl hover:shadow-[#2B7A9F]/20 transition-all duration-300 hover:scale-105">
                  Try This Feature
                  <svg class="inline-block ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
                  </svg>
                </button>
                
                <button class="px-6 py-3 text-[#5FAFCF] font-semibold hover:text-white transition-colors duration-300 flex items-center gap-2">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  Watch Demo
                </button>
              </div>
            </div>

            <!-- Right: Feature Mockup/Image -->
            <div class="relative">
              <!-- Glow effect -->
              <div class="absolute -inset-8 bg-gradient-to-r from-[#2B7A9F]/20 to-[#164866]/20 rounded-3xl blur-3xl opacity-75"></div>
              
              <!-- Mockup Container -->
              <div class="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700 shadow-2xl overflow-hidden">
                
                <!-- Dashboard Header -->
                <div class="bg-gradient-to-r from-[#2B7A9F] to-[#164866] px-6 py-3 flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <div class="flex gap-1.5">
                      <div class="w-3 h-3 rounded-full bg-white/20"></div>
                      <div class="w-3 h-3 rounded-full bg-white/20"></div>
                      <div class="w-3 h-3 rounded-full bg-white/20"></div>
                    </div>
                  </div>
                  <div class="flex-1 mx-4">
                    <div class="bg-white/10 rounded-lg px-4 py-1.5 text-white/70 text-xs text-center max-w-xs mx-auto">
                      {{ features[activeTab].mockupUrl }}
                    </div>
                  </div>
                  <div class="w-16"></div>
                </div>

                <!-- Feature Visual -->
                <div class="p-8 min-h-[500px] flex items-center justify-center">
                  <component :is="features[activeTab].visual" />
                </div>

                <!-- Floating stats badge -->
                <div class="absolute top-20 -right-4 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl px-5 py-3 shadow-xl border border-emerald-400/30 backdrop-blur-sm rotate-6 hover:rotate-0 transition-transform">
                  <div class="text-white text-lg font-bold">{{ features[activeTab].stat }}</div>
                  <div class="text-emerald-50 text-sm">{{ features[activeTab].statLabel }}</div>
                </div>
              </div>
            </div>

          </div>
        </transition>
      </div>

      <!-- Bottom Stats Bar -->
      <div 
        data-aos="fade-up"
        class="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto"
      >
        <div class="text-center">
          <div class="text-3xl lg:text-4xl font-bold text-white mb-2">99.9%</div>
          <div class="text-sm text-gray-400">Uptime</div>
        </div>
        <div class="text-center">
          <div class="text-3xl lg:text-4xl font-bold text-white mb-2">24/7</div>
          <div class="text-sm text-gray-400">Support</div>
        </div>
        <div class="text-center">
          <div class="text-3xl lg:text-4xl font-bold text-white mb-2">5min</div>
          <div class="text-sm text-gray-400">Setup Time</div>
        </div>
        <div class="text-center">
          <div class="text-3xl lg:text-4xl font-bold text-white mb-2">1.2K+</div>
          <div class="text-sm text-gray-400">Active Agents</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const activeTab = ref(0)

// Icon components (inline SVGs)
const PipelineIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
    </svg>
  `
}

const AutomationIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
    </svg>
  `
}

const ContactIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
    </svg>
  `
}

const AnalyticsIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
    </svg>
  `
}

const MobileIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/>
    </svg>
  `
}

// Visual components for each feature
const PipelineVisual = {
  template: `
    <div class="w-full space-y-4">
      <div class="grid grid-cols-4 gap-4">
        <div class="space-y-3">
          <div class="bg-gray-700/50 rounded-lg p-3 text-center">
            <div class="text-gray-300 text-xs font-semibold mb-1">New</div>
            <div class="text-white text-xl font-bold">$420K</div>
          </div>
          <div class="bg-gray-700/30 rounded-lg p-3 border border-gray-600/50 hover:border-[#2B7A9F]/50 transition-colors cursor-move">
            <div class="text-white text-sm font-medium mb-1">Oak St</div>
            <div class="text-gray-400 text-xs">$450K</div>
          </div>
          <div class="bg-gray-700/30 rounded-lg p-3 border border-gray-600/50 hover:border-[#2B7A9F]/50 transition-colors cursor-move">
            <div class="text-white text-sm font-medium mb-1">Maple Dr</div>
            <div class="text-gray-400 text-xs">$380K</div>
          </div>
        </div>
        
        <div class="space-y-3">
          <div class="bg-gray-700/50 rounded-lg p-3 text-center">
            <div class="text-gray-300 text-xs font-semibold mb-1">Qualified</div>
            <div class="text-white text-xl font-bold">$890K</div>
          </div>
          <div class="bg-gray-700/30 rounded-lg p-3 border border-gray-600/50 hover:border-[#2B7A9F]/50 transition-colors cursor-move">
            <div class="text-white text-sm font-medium mb-1">Pine Ave</div>
            <div class="text-gray-400 text-xs">$625K</div>
          </div>
          <div class="bg-gray-700/30 rounded-lg p-3 border border-gray-600/50 hover:border-[#2B7A9F]/50 transition-colors cursor-move">
            <div class="text-white text-sm font-medium mb-1">Cedar Ln</div>
            <div class="text-gray-400 text-xs">$540K</div>
          </div>
        </div>
        
        <div class="space-y-3">
          <div class="bg-gray-700/50 rounded-lg p-3 text-center">
            <div class="text-gray-300 text-xs font-semibold mb-1">Contract</div>
            <div class="text-white text-xl font-bold">$625K</div>
          </div>
          <div class="bg-gray-700/30 rounded-lg p-3 border border-gray-600/50 hover:border-[#2B7A9F]/50 transition-colors cursor-move">
            <div class="text-white text-sm font-medium mb-1">Birch St</div>
            <div class="text-gray-400 text-xs">$425K</div>
          </div>
          <div class="bg-gray-700/30 rounded-lg p-3 border border-gray-600/50 hover:border-[#2B7A9F]/50 transition-colors cursor-move">
            <div class="text-white text-sm font-medium mb-1">Willow Way</div>
            <div class="text-gray-400 text-xs">$390K</div>
          </div>
        </div>
        
        <div class="space-y-3">
          <div class="bg-gray-700/50 rounded-lg p-3 text-center">
            <div class="text-gray-300 text-xs font-semibold mb-1">Closed</div>
            <div class="text-white text-xl font-bold">$340K</div>
          </div>
          <div class="bg-gray-700/30 rounded-lg p-3 border border-gray-600/50 hover:border-[#2B7A9F]/50 transition-colors cursor-move">
            <div class="text-white text-sm font-medium mb-1">Elm Rd</div>
            <div class="text-gray-400 text-xs">$520K</div>
          </div>
          <div class="bg-gray-700/30 rounded-lg p-3 border border-gray-600/50 hover:border-[#2B7A9F]/50 transition-colors cursor-move">
            <div class="text-white text-sm font-medium mb-1">Ash Blvd</div>
            <div class="text-gray-400 text-xs">$310K</div>
          </div>
        </div>
      </div>
    </div>
  `
}

const AutomationVisual = {
  template: `
    <div class="w-full space-y-6">
      <div class="flex items-center justify-between bg-gray-700/30 rounded-xl p-4 border border-gray-600/50">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-lg bg-[#2B7A9F]/20 flex items-center justify-center">
            <svg class="w-5 h-5 text-[#5FAFCF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
          </div>
          <div>
            <div class="text-white font-medium text-sm">New Lead Email</div>
            <div class="text-gray-400 text-xs">Sent 2 minutes ago</div>
          </div>
        </div>
        <div class="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-xs font-semibold">Sent</div>
      </div>
      
      <div class="flex items-center justify-between bg-gray-700/30 rounded-xl p-4 border border-gray-600/50">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-lg bg-[#2B7A9F]/20 flex items-center justify-center">
            <svg class="w-5 h-5 text-[#5FAFCF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
            </svg>
          </div>
          <div>
            <div class="text-white font-medium text-sm">Follow-up Reminder</div>
            <div class="text-gray-400 text-xs">Scheduled for tomorrow 9am</div>
          </div>
        </div>
        <div class="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-semibold">Scheduled</div>
      </div>

      <div class="flex items-center justify-between bg-gray-700/30 rounded-xl p-4 border border-gray-600/50">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-lg bg-[#2B7A9F]/20 flex items-center justify-center">
            <svg class="w-5 h-5 text-[#5FAFCF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>
            </svg>
          </div>
          <div>
            <div class="text-white font-medium text-sm">Update CRM Status</div>
            <div class="text-gray-400 text-xs">Triggered by email response</div>
          </div>
        </div>
        <div class="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-xs font-semibold">Active</div>
      </div>
    </div>
  `
}

const ContactVisual = {
  template: `
    <div class="w-full space-y-4">
      <div class="flex items-center justify-between bg-gray-700/30 rounded-xl p-4 border border-gray-600/50 hover:border-[#2B7A9F]/50 transition-all cursor-pointer">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 rounded-full bg-gradient-to-br from-[#2B7A9F] to-[#5FAFCF] flex items-center justify-center text-white font-bold">
            SM
          </div>
          <div>
            <div class="text-white font-medium">Sarah Martinez</div>
            <div class="text-gray-400 text-sm flex items-center gap-2 mt-1">
              <span class="px-2 py-0.5 bg-[#2B7A9F]/20 text-[#5FAFCF] rounded text-xs">Buyer</span>
              <span class="text-xs">Last contact: 2d ago</span>
            </div>
          </div>
        </div>
        <div class="text-right">
          <div class="text-white font-semibold">$450K</div>
          <div class="text-gray-400 text-xs mt-1">Hot Lead</div>
        </div>
      </div>

      <div class="flex items-center justify-between bg-gray-700/30 rounded-xl p-4 border border-gray-600/50 hover:border-[#2B7A9F]/50 transition-all cursor-pointer">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 rounded-full bg-gradient-to-br from-[#2B7A9F] to-[#5FAFCF] flex items-center justify-center text-white font-bold">
            JW
          </div>
          <div>
            <div class="text-white font-medium">James Wilson</div>
            <div class="text-gray-400 text-sm flex items-center gap-2 mt-1">
              <span class="px-2 py-0.5 bg-[#2B7A9F]/20 text-[#5FAFCF] rounded text-xs">Seller</span>
              <span class="text-xs">Last contact: 5d ago</span>
            </div>
          </div>
        </div>
        <div class="text-right">
          <div class="text-white font-semibold">$890K</div>
          <div class="text-gray-400 text-xs mt-1">Warm Lead</div>
        </div>
      </div>

      <div class="flex items-center justify-between bg-gray-700/30 rounded-xl p-4 border border-gray-600/50 hover:border-[#2B7A9F]/50 transition-all cursor-pointer">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 rounded-full bg-gradient-to-br from-[#2B7A9F] to-[#5FAFCF] flex items-center justify-center text-white font-bold">
            EC
          </div>
          <div>
            <div class="text-white font-medium">Emily Chen</div>
            <div class="text-gray-400 text-sm flex items-center gap-2 mt-1">
              <span class="px-2 py-0.5 bg-[#2B7A9F]/20 text-[#5FAFCF] rounded text-xs">Investor</span>
              <span class="text-xs">Last contact: 12d ago</span>
            </div>
          </div>
        </div>
        <div class="text-right">
          <div class="text-white font-semibold">$625K</div>
          <div class="text-gray-400 text-xs mt-1">Cold Lead</div>
        </div>
      </div>

      <div class="flex items-center justify-between bg-gray-700/30 rounded-xl p-4 border border-gray-600/50 hover:border-[#2B7A9F]/50 transition-all cursor-pointer">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 rounded-full bg-gradient-to-br from-[#2B7A9F] to-[#5FAFCF] flex items-center justify-center text-white font-bold">
            RL
          </div>
          <div>
            <div class="text-white font-medium">Robert Lee</div>
            <div class="text-gray-400 text-sm flex items-center gap-2 mt-1">
              <span class="px-2 py-0.5 bg-[#2B7A9F]/20 text-[#5FAFCF] rounded text-xs">Buyer</span>
              <span class="text-xs">Last contact: 3d ago</span>
            </div>
          </div>
        </div>
        <div class="text-right">
          <div class="text-white font-semibold">$340K</div>
          <div class="text-gray-400 text-xs mt-1">Hot Lead</div>
        </div>
      </div>

      <div class="flex items-center justify-between bg-gray-700/30 rounded-xl p-4 border border-gray-600/50 hover:border-[#2B7A9F]/50 transition-all cursor-pointer">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 rounded-full bg-gradient-to-br from-[#2B7A9F] to-[#5FAFCF] flex items-center justify-center text-white font-bold">
            TM
          </div>
          <div>
            <div class="text-white font-medium">Tom Martin</div>
            <div class="text-gray-400 text-sm flex items-center gap-2 mt-1">
              <span class="px-2 py-0.5 bg-[#2B7A9F]/20 text-[#5FAFCF] rounded text-xs">Seller</span>
              <span class="text-xs">Last contact: 7d ago</span>
            </div>
          </div>
        </div>
        <div class="text-right">
          <div class="text-white font-semibold">$720K</div>
          <div class="text-gray-400 text-xs mt-1">Warm Lead</div>
        </div>
      </div>
    </div>
  `
}

const AnalyticsVisual = {
  template: `
    <div class="w-full space-y-6">
      <div class="grid grid-cols-3 gap-4">
        <div class="bg-gray-700/30 rounded-xl p-4 border border-gray-600/50">
          <div class="text-gray-400 text-xs mb-2">Close Rate</div>
          <div class="text-white text-2xl font-bold mb-1">87%</div>
          <div class="text-emerald-400 text-xs">↑ 12% vs last month</div>
        </div>
        <div class="bg-gray-700/30 rounded-xl p-4 border border-gray-600/50">
          <div class="text-gray-400 text-xs mb-2">Avg Deal Size</div>
          <div class="text-white text-2xl font-bold mb-1">$524K</div>
          <div class="text-emerald-400 text-xs">↑ 8% vs last month</div>
        </div>
        <div class="bg-gray-700/30 rounded-xl p-4 border border-gray-600/50">
          <div class="text-gray-400 text-xs mb-2">Pipeline</div>
          <div class="text-white text-2xl font-bold mb-1">$2.4M</div>
          <div class="text-emerald-400 text-xs">↑ 24% vs last month</div>
        </div>
      </div>
      
      <div class="bg-gray-700/30 rounded-xl p-6 border border-gray-600/50">
        <div class="flex items-center justify-between mb-4">
          <div class="text-white font-semibold">Monthly Performance</div>
          <div class="text-gray-400 text-sm">Last 6 months</div>
        </div>
        <div class="flex items-end justify-between gap-2 h-40">
          <div class="flex-1 bg-gradient-to-t from-[#2B7A9F] to-[#5FAFCF] rounded-t-lg" style="height: 60%"></div>
          <div class="flex-1 bg-gradient-to-t from-[#2B7A9F] to-[#5FAFCF] rounded-t-lg" style="height: 75%"></div>
          <div class="flex-1 bg-gradient-to-t from-[#2B7A9F] to-[#5FAFCF] rounded-t-lg" style="height: 82%"></div>
          <div class="flex-1 bg-gradient-to-t from-[#2B7A9F] to-[#5FAFCF] rounded-t-lg" style="height: 78%"></div>
          <div class="flex-1 bg-gradient-to-t from-[#2B7A9F] to-[#5FAFCF] rounded-t-lg" style="height: 85%"></div>
          <div class="flex-1 bg-gradient-to-t from-[#2B7A9F] to-[#5FAFCF] rounded-t-lg" style="height: 95%"></div>
        </div>
        <div class="flex justify-between mt-2">
          <div class="text-gray-400 text-xs">Jul</div>
          <div class="text-gray-400 text-xs">Aug</div>
          <div class="text-gray-400 text-xs">Sep</div>
          <div class="text-gray-400 text-xs">Oct</div>
          <div class="text-gray-400 text-xs">Nov</div>
          <div class="text-gray-400 text-xs">Dec</div>
        </div>
      </div>
    </div>
  `
}

const MobileVisual = {
  template: `
    <div class="flex items-center justify-center gap-8">
      <div class="w-64 h-[500px] bg-gray-900 rounded-3xl border-8 border-gray-700 relative overflow-hidden shadow-2xl">
        <div class="absolute top-0 inset-x-0 h-6 bg-gray-800 flex items-center justify-center">
          <div class="w-20 h-3 bg-gray-900 rounded-full"></div>
        </div>
        
        <div class="mt-8 px-4 space-y-4">
          <div class="flex items-center justify-between">
            <div class="text-white font-bold text-lg">My Pipeline</div>
            <div class="w-8 h-8 rounded-full bg-[#2B7A9F]"></div>
          </div>
          
          <div class="grid grid-cols-2 gap-3">
            <div class="bg-gray-800 rounded-lg p-3">
              <div class="text-gray-400 text-xs mb-1">Active</div>
              <div class="text-white text-xl font-bold">12</div>
            </div>
            <div class="bg-gray-800 rounded-lg p-3">
              <div class="text-gray-400 text-xs mb-1">Value</div>
              <div class="text-white text-xl font-bold">$2M</div>
            </div>
          </div>
          
          <div class="space-y-2">
            <div class="bg-gray-800 rounded-lg p-3 border border-gray-700">
              <div class="text-white text-sm font-medium">Oak Street</div>
              <div class="text-gray-400 text-xs mt-1">$450K</div>
            </div>
            <div class="bg-gray-800 rounded-lg p-3 border border-gray-700">
              <div class="text-white text-sm font-medium">Pine Ave</div>
              <div class="text-gray-400 text-xs mt-1">$890K</div>
            </div>
            <div class="bg-gray-800 rounded-lg p-3 border border-gray-700">
              <div class="text-white text-sm font-medium">Maple Dr</div>
              <div class="text-gray-400 text-xs mt-1">$625K</div>
            </div>
            <div class="bg-gray-800 rounded-lg p-3 border border-gray-700">
              <div class="text-white text-sm font-medium">Elm Rd</div>
              <div class="text-gray-400 text-xs mt-1">$340K</div>
            </div>
          </div>
        </div>
        
        <div class="absolute bottom-0 inset-x-0 h-16 bg-gray-800 border-t border-gray-700 flex items-center justify-around">
          <svg class="w-6 h-6 text-[#5FAFCF]" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/></svg>
          <svg class="w-6 h-6 text-gray-500" fill="currentColor" viewBox="0 0 20 20"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/><path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clip-rule="evenodd"/></svg>
          <svg class="w-6 h-6 text-gray-500" fill="currentColor" viewBox="0 0 20 20"><path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"/></svg>
        </div>
      </div>
    </div>
  `
}

const features = ref([
  {
    tab: 'Pipeline',
    icon: PipelineIcon,
    badge: 'Deal Management',
    title: 'Visual Pipeline That Actually Makes Sense',
    description: 'See your entire sales pipeline at a glance. Drag deals between stages, track values in real-time, and never wonder where a deal stands again. Our intuitive Kanban board makes pipeline management feel effortless.',
    points: [
      {
        title: 'Drag & Drop Simplicity',
        desc: 'Move deals between stages with a single drag. No complex forms, no wasted time.'
      },
      {
        title: 'Real-Time Deal Values',
        desc: 'Watch your pipeline value update instantly as you move deals through stages.'
      },
      {
        title: 'Custom Stages',
        desc: 'Build a pipeline that matches your exact sales process, not someone else\'s template.'
      }
    ],
    visual: PipelineVisual,
    mockupUrl: 'territorytitan.com/pipeline',
    stat: '$2.4M',
    statLabel: 'In Pipeline'
  },
  {
    tab: 'Automation',
    icon: AutomationIcon,
    badge: 'Smart Workflows',
    title: 'Set It Once, Never Think About It Again',
    description: 'Stop manually sending follow-up emails. Territory Titan handles the repetitive tasks so you can focus on what matters—building relationships and closing deals. Smart automation that works while you sleep.',
    points: [
      {
        title: 'Email Sequences',
        desc: 'Create personalized drip campaigns that send automatically based on contact behavior.'
      },
      {
        title: 'Task Automation',
        desc: 'Generate follow-up tasks automatically when deals move stages or contacts respond.'
      },
      {
        title: 'Smart Triggers',
        desc: 'Set up "if this, then that" workflows that adapt to how your leads engage.'
      }
    ],
    visual: AutomationVisual,
    mockupUrl: 'territorytitan.com/automation',
    stat: '94%',
    statLabel: 'Follow-up Rate'
  },
  {
    tab: 'Contacts',
    icon: ContactIcon,
    badge: 'Relationship Management',
    title: 'Every Detail About Every Person',
    description: 'Build a complete picture of everyone in your network. Track every conversation, note, property preference, and interaction. When you call a contact, you\'ll know exactly where you left off—even if it was months ago.',
    points: [
      {
        title: 'Complete Contact Profiles',
        desc: 'Store property preferences, budgets, timelines, and personal notes all in one place.'
      },
      {
        title: 'Interaction History',
        desc: 'See every email, call, meeting, and note in a clear timeline. Never forget a detail.'
      },
      {
        title: 'Smart Segmentation',
        desc: 'Tag and filter contacts instantly to find exactly who you\'re looking for.'
      }
    ],
    visual: ContactVisual,
    mockupUrl: 'territorytitan.com/contacts',
    stat: '847',
    statLabel: 'Active Contacts'
  },
  {
    tab: 'Analytics',
    icon: AnalyticsIcon,
    badge: 'Data-Driven Insights',
    title: 'Know Your Numbers, Improve Your Game',
    description: 'Track what matters with beautiful, real-time analytics. See your close rates, average deal size, and conversion metrics at a glance. Make data-driven decisions that actually grow your business.',
    points: [
      {
        title: 'Performance Dashboards',
        desc: 'See your key metrics in real-time. No spreadsheets, no manual calculations.'
      },
      {
        title: 'Trend Analysis',
        desc: 'Spot patterns in your pipeline and identify what\'s working (and what\'s not).'
      },
      {
        title: 'Custom Reports',
        desc: 'Build reports that answer your specific questions. Export to share with your team.'
      }
    ],
    visual: AnalyticsVisual,
    mockupUrl: 'territorytitan.com/analytics',
    stat: '87%',
    statLabel: 'Close Rate'
  },
  {
    tab: 'Mobile',
    icon: MobileIcon,
    badge: 'Work Anywhere',
    title: 'Your Business In Your Pocket',
    description: 'Never miss a beat, even when you\'re away from your desk. Update deals from showings, respond to leads on the road, and access every contact detail from your phone. Territory Titan goes wherever you go.',
    points: [
      {
        title: 'Native Mobile Apps',
        desc: 'Fast, beautiful apps for iOS and Android. Not a clunky mobile website.'
      },
      {
        title: 'Offline Mode',
        desc: 'Work without WiFi. Your data syncs automatically when you\'re back online.'
      },
      {
        title: 'One-Tap Actions',
        desc: 'Call, text, or email contacts instantly. Update deal stages with a single tap.'
      }
    ],
    visual: MobileVisual,
    mockupUrl: 'territorytitan.com/mobile',
    stat: '100%',
    statLabel: 'Mobile Optimized'
  }
])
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

/* Transition animations */
.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>