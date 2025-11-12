<template>
  <div class="relative overflow-hidden bg-gradient-to-br from-gray-50 via-primary-50/30 to-gray-100 py-24 sm:py-32">
    <!-- Animated Background Elements -->
    <div class="absolute inset-0 overflow-hidden">
      <div class="absolute -top-40 -right-40 w-96 h-96 bg-primary-200/30 rounded-full blur-3xl animate-pulse"></div>
      <div class="absolute -bottom-40 -left-40 w-96 h-96 bg-rose-200/30 rounded-full blur-3xl animate-pulse delay-700"></div>
    </div>

    <div class="relative mx-auto max-w-7xl px-6 lg:px-8 pt-12">
      <div class="mx-auto grid max-w-2xl grid-cols-1 gap-x-12 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2 items-center">
        <div class="lg:pr-8">
          <div class="lg:max-w-lg">
            <SectionBadge 
              text="The Game Changer" 
              animation="fade-right" 
              variant="light"
            />
            <h3 data-aos="fade-down" class="mt-4 text-balance text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              National Portal <span class="gradient-text">Power</span>
            </h3>
            <p data-aos="fade-up" class="mt-6 text-lg leading-8 text-gray-700">
              The <span class="font-bold text-primary-700">first and only</span> referral program giving agents the power of a national search portal.
            </p>
            
            <dl class="mt-8 space-y-4 lg:max-w-none">
              <div 
                data-aos="fade-left" 
                :data-aos-delay="index * 100"
                v-for="(feature, index) in features" 
                :key="feature.name" 
                class="feature-item relative flex gap-x-3 items-center group"
              >
                <div class="relative flex-shrink-0">
                  <!-- Glow effect -->
                  <div class="absolute inset-0 bg-primary-400 rounded-lg blur-md opacity-0 group-hover:opacity-60 transition-opacity duration-500"></div>
                  <!-- Icon container -->
                  <div class="relative flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 group-hover:shadow-lg group-hover:shadow-primary-500/50 transition-all duration-300 group-hover:scale-110">
                    <component :is="feature.icon" class="size-5 text-white transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                </div>
                <dd class="text-base font-semibold text-gray-900 group-hover:text-primary-700 transition-colors duration-300">
                  {{ feature.description }}
                </dd>
              </div>
            </dl>

            <div class="mt-8" data-aos="fade-up" data-aos-delay="400">
              <TerritoryButton 
                text="Claim Your Territory" 
                variant="primary"
              />
            </div>
          </div>
        </div>

        <!-- Image with cool effects -->
        <div class="relative" data-aos="fade-left" data-aos-delay="200">
          <!-- Decorative gradient border -->
          <div class="absolute -inset-4 bg-gradient-to-r from-primary-400 via-rose-400 to-primary-600 rounded-2xl blur-2xl opacity-20"></div>
          
          <!-- Image container - no shadow since it's a PNG -->
          <div class="relative scale-125 overflow-hidden transition-all duration-500 group">
            <img 
              src="../../assets/images/rc-portal.png" 
              alt="Product screenshot" 
              class="w-full" 
              width="3000" 
              height="auto" 
            />
            <!-- Overlay gradient on hover -->
            <div class="absolute inset-0 bg-gradient-to-tr from-primary-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>

          <!-- Floating badge -->
          <div 
            class="absolute -bottom-8 -right-20 bg-white rounded-2xl shadow-xl p-4 border border-primary-100"
            data-aos="zoom-in"
            data-aos-delay="600"
          >
            <div class="flex items-center gap-3">
              <div class="flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-primary-700">
                <svg class="size-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
              </div>
              <div>
                <p class="text-sm font-bold text-gray-900">Instant Activation</p>
                <p class="text-xs text-gray-600">Start in 24 hours</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ArrowRightIcon } from '@heroicons/vue/24/outline';
import SectionBadge from '../Elements/SectionBadge.vue';
import TerritoryButton from '../Modal/TerritoryButton.vue';

const features = [
  {
    description: 'The Power of a National Portal',
    icon: ArrowRightIcon,
  },
  {
    description: 'Automated Follow-Up Campaigns',
    icon: ArrowRightIcon,
  },
  {
    description: 'Dedicated ISA Team',
    icon: ArrowRightIcon,
  }
]
</script>

<style scoped>
@keyframes pulse {
  0%, 100% {
    opacity: 0.3;
  }
  50% {
    opacity: 0.5;
  }
}

.delay-700 {
  animation-delay: 700ms;
}

.feature-item {
  transition: transform 0.3s ease;
}

.feature-item:hover {
  transform: translateX(8px);
}
</style>