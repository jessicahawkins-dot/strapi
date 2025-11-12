<script setup>

import SectionBadge from './Elements/SectionBadge.vue';
import ctaImage from '@/assets/images/cta.png'
import TerritoryButton from './Modal/TerritoryButton.vue';
// All data is contained within the component
const ctaData = {
  image: ctaImage,
  title: "Join sssthousands of agents",
  subtitle: "Join thousands of agents who've already made the switch to Pay Per Closing. Zero risk, maximum reward.",  buttonText: 'Get Started Today',
  buttonLink: '/signup'
}
</script>

<template>
  <div class="px-4 sm:px-6 lg:px-8 py-10 bg-gray-900">
    <div class="relative w-full h-96 md:h-[500px] bg-gradient-to-br from-black/70 via-red-900/50 to-black/80 rounded-2xl overflow-hidden dark:bg-neutral-800 shadow-lg" style="height: 500px;">
      <!-- Background Image -->
      <div 
        class="absolute inset-0 bg-cover bg-center bg-no-repeat"
        :style="{ backgroundImage: `url('${ctaData.image}')` }"
      ></div>
      
      <!-- Overlay -->
      <div class="absolute inset-0 bg-gradient-to-br from-red-900/70 via-black/60 to-red-900/80"></div>
      
      <!-- Content -->
      <div class="relative h-full flex flex-col justify-center items-center text-center px-6 sm:py-12 py-6">
        <div class="max-w-3xl py-12 ">
          <SectionBadge 
          text="Ready to Get Started?" 
          animation="fade-right" 
          variant="light"
        />
          <h2 data-aos="fade-up" class="block font-semibold text-white text-4xl tracking-tight sm:text-5xl md:text-6xl lg:text-7xl. mb-6">
            {{ ctaData.title }}
          </h2>
          <p data-aos="fade-down" class="max-w-2xl text-xl text-gray-200 mb-8 leading-relaxed">
            {{ctaData.subtitle}}        
          </p>
          <div class="mt-6">
            <TerritoryButton data-aos="fade-up" text="Check Territory" />
                
          </div>
        </div>
      </div>
    </div>
  </div>
</template>