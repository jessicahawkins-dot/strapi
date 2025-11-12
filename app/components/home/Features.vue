<template>
  <section class="relative py-24 lg:py-32 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
    <!-- Background elements -->
    <div class="absolute inset-0 bg-[linear-gradient(to_right,#2B7A9F08_1px,transparent_1px),linear-gradient(to_bottom,#2B7A9F08_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
    
    <!-- Gradient orbs -->
    <div class="absolute top-0 left-1/4 w-96 h-96 bg-[#2B7A9F]/10 rounded-full blur-3xl"></div>
    <div class="absolute bottom-0 right-1/4 w-96 h-96 bg-[#164866]/10 rounded-full blur-3xl"></div>

    <div class="container mx-auto px-6 lg:px-8 relative z-10">
      <!-- Section Header -->
      <div class="text-center max-w-3xl mx-auto mb-20">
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
          Everything You Need to
          <span class="gradient-text block mt-2">Dominate Your Market</span>
        </h2>
        
        <p 
          data-aos="fade-up" 
          data-aos-delay="200"
          class="text-lg lg:text-xl text-gray-400 leading-relaxed"
        >
          Territory Titan isn't just another CRM. It's your complete real estate command center, designed to help you close more deals with less effort.
        </p>
      </div>

      <!-- Features Grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
        <!-- Feature Card 1: Pipeline Management -->
        <div 
          data-aos="fade-up" 
          data-aos-delay="100"
          class="group relative"
        >
          <div class="absolute inset-0 bg-gradient-to-br from-[#2B7A9F]/20 to-[#164866]/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <div class="relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 hover:border-[#2B7A9F]/50 transition-all duration-300 h-full">
            <!-- Icon -->
            <div class="w-14 h-14 bg-gradient-to-br from-[#2B7A9F] to-[#164866] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
              </svg>
            </div>
            
            <h3 class="text-xl font-bold text-white mb-3 group-hover:text-[#5FAFCF] transition-colors">
              Visual Pipeline Management
            </h3>
            
            <p class="text-gray-400 leading-relaxed mb-4">
              See every deal at a glance. Drag-and-drop simplicity meets powerful insights. Know exactly where each property stands and what action to take next.
            </p>
            
            <ul class="space-y-2">
              <li class="flex items-center gap-2 text-sm text-gray-300">
                <svg class="w-4 h-4 text-[#5FAFCF] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                Customizable stages
              </li>
              <li class="flex items-center gap-2 text-sm text-gray-300">
                <svg class="w-4 h-4 text-[#5FAFCF] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                Deal value tracking
              </li>
              <li class="flex items-center gap-2 text-sm text-gray-300">
                <svg class="w-4 h-4 text-[#5FAFCF] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                Win/loss analysis
              </li>
            </ul>
          </div>
        </div>

        <!-- Feature Card 2: Smart Automation -->
        <div 
          data-aos="fade-up" 
          data-aos-delay="200"
          class="group relative"
        >
          <div class="absolute inset-0 bg-gradient-to-br from-[#2B7A9F]/20 to-[#164866]/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <div class="relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 hover:border-[#2B7A9F]/50 transition-all duration-300 h-full">
            <div class="w-14 h-14 bg-gradient-to-br from-[#2B7A9F] to-[#164866] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
              </svg>
            </div>
            
            <h3 class="text-xl font-bold text-white mb-3 group-hover:text-[#5FAFCF] transition-colors">
              Smart Automation
            </h3>
            
            <p class="text-gray-400 leading-relaxed mb-4">
              Let Territory Titan handle the busy work. Automatic follow-ups, smart reminders, and workflow triggers mean you never drop a ball again.
            </p>
            
            <ul class="space-y-2">
              <li class="flex items-center gap-2 text-sm text-gray-300">
                <svg class="w-4 h-4 text-[#5FAFCF] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                Automated email sequences
              </li>
              <li class="flex items-center gap-2 text-sm text-gray-300">
                <svg class="w-4 h-4 text-[#5FAFCF] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                Task generation
              </li>
              <li class="flex items-center gap-2 text-sm text-gray-300">
                <svg class="w-4 h-4 text-[#5FAFCF] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                Smart notifications
              </li>
            </ul>
          </div>
        </div>

        <!-- Feature Card 3: Contact Management -->
        <div 
          data-aos="fade-up" 
          data-aos-delay="300"
          class="group relative"
        >
          <div class="absolute inset-0 bg-gradient-to-br from-[#2B7A9F]/20 to-[#164866]/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <div class="relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 hover:border-[#2B7A9F]/50 transition-all duration-300 h-full">
            <div class="w-14 h-14 bg-gradient-to-br from-[#2B7A9F] to-[#164866] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
            </div>
            
            <h3 class="text-xl font-bold text-white mb-3 group-hover:text-[#5FAFCF] transition-colors">
              Powerful Contact Management
            </h3>
            
            <p class="text-gray-400 leading-relaxed mb-4">
              Every conversation, every detail, every touchpoint in one place. Build stronger relationships with complete contact histories and intelligent segmentation.
            </p>
            
            <ul class="space-y-2">
              <li class="flex items-center gap-2 text-sm text-gray-300">
                <svg class="w-4 h-4 text-[#5FAFCF] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                Complete interaction history
              </li>
              <li class="flex items-center gap-2 text-sm text-gray-300">
                <svg class="w-4 h-4 text-[#5FAFCF] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                Smart tagging & segmentation
              </li>
              <li class="flex items-center gap-2 text-sm text-gray-300">
                <svg class="w-4 h-4 text-[#5FAFCF] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                Import from anywhere
              </li>
            </ul>
          </div>
        </div>

      </div>

      <!-- Bottom CTA -->
      <div 
        data-aos="fade-up" 
        data-aos-delay="400"
        class="text-center mt-20"
      >
        <div class="inline-flex flex-col sm:flex-row items-center gap-4">
          <button class="group px-8 py-4 bg-gradient-to-r from-[#2B7A9F] to-[#164866] text-white rounded-xl font-semibold text-lg hover:shadow-xl hover:shadow-[#2B7A9F]/20 transition-all duration-300 hover:scale-105">
            Start Your Free Trial
            <svg class="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
            </svg>
          </button>
          
          <button class="px-8 py-4 bg-white/5 border border-[#2B7A9F]/30 text-white rounded-xl font-semibold text-lg hover:bg-white/10 transition-all duration-300">
            Schedule a Demo
          </button>
        </div>
        
        <p class="text-gray-400 text-sm mt-6">
          Join 1,200+ agents already crushing it with Territory Titan
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
// Add AOS initialization in your main app if not already present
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
</style>