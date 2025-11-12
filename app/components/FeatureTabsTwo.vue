<template>
 <div class="bg-secondary">
  <div class="max-w-[85rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
    <div class="mx-auto max-w-2xl sm:pt-28 lg:pt-18">
      <div class="text-center">
        <SectionBadge 
          text="The Unfair Advantage" 
          animation="fade-right" 
          variant="light"

        />
        <h2 data-aos="fade-up" class="text-balance text-4xl font-bold tracking-tighter text-white sm:text-6xl">Prospect <span class="bg-gradient-to-br via-primary-300 from-rose-300 to-primary bg-clip-text text-transparent">Programming</span></h2>
        <p data-aos="fade-up" class="mt-8 text-pretty text-lg font-medium text-gray-300 sm:text-xl/8">
We put your brand front and center, ensuring clients remember you, not the company behind the scenes.        </p>
        <div data-aos="fade-down" class="mt-10 flex items-center justify-center gap-x-6">
            <TerritoryButton text="Check Territory" />
        </div>
      </div>
    </div>

    <!-- Vertical Tab Layout -->
    <div  class="mt-16 flex flex-col lg:flex-row gap-8">
      <!-- Vertical Tab Navigation - Left Side -->
      <div data-aos="fade-left" class="lg:w-80 flex-shrink-0">
        <div class="flex flex-col gap-4">
          <button 
            v-for="(tab, index) in tabs"
            :key="index"
            type="button" 
            :class="[
              'flex items-center gap-2 p-4 rounded-xl transition-all border shadow-xl',
              activeTab === index ? 'bg-gray-0 border-primary border-2' : 'bg-transparent border-gray-600 hover:bg-gray-50/10'
            ]"
            @click="activeTab = index"
          >
            <div :class="['flex-shrink-0', activeTab === index ? 'text-primary-200' : 'text-primary/50']">
              <svg class="size-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path v-for="(path, pathIndex) in tab.iconPaths" :key="pathIndex" :d="path"/>
              </svg>
            </div>
            <h3 :class="['text-lg font-bold tracking-tighter ', activeTab === index ? 'text-primary-200' : 'text-gray-300']">
              {{ tab.title }}
            </h3>
          </button>
        </div>
      </div>

      <!-- Tab Content - Right Side -->
      <div data-aos="flip-up" data-aos-delay="300" class="flex-1 min-w-0">
        <div v-for="(tab, index) in tabs" :key="index" v-show="activeTab === index">
          <div class="max-w-[1140px] lg:pb-32 relative mx-auto">
            
            <!-- Info Card (replaces mobile image) -->
            <figure class="hidden absolute bottom-0 end-0 z-20 max-w-full w-72 mb-20 ms-5 lg:block">
              <div :class="[
                'p-6 rounded-2xl shadow-[0_2.75rem_5.5rem_-3.5rem_rgb(45_55_75_/_20%),_0_2rem_4rem_-2rem_rgb(45_55_75_/_30%)]',
                tab.theme === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
              ]">
                <div :class="['mb-4 inline-flex p-3 rounded-lg', tab.theme === 'dark' ? 'bg-primary/10' : 'bg-primary/10']">
                  <svg class="size-6 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path v-for="(path, pathIndex) in tab.iconPaths" :key="pathIndex" :d="path"/>
                  </svg>
                </div>
                
                <h3 :class="['text-xl tracking-tighter font-bold mb-3', tab.theme === 'dark' ? 'text-white' : 'text-gray-900']">
                  {{ tab.title }}
                </h3>
                
                <p :class="['text-sm leading-relaxed mb-4', tab.theme === 'dark' ? 'text-gray-300' : 'text-gray-600']">
                  {{ tab.cardContent }}
                </p>
                
                <ul class="space-y-2">
                  <li v-for="(feature, featureIndex) in tab.features" :key="featureIndex" class="flex items-start gap-2">
                    <svg class="size-5 text-primary mt-0.5 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    <span :class="['text-sm', tab.theme === 'dark' ? 'text-gray-300' : 'text-gray-600']">
                      {{ feature }}
                    </span>
                  </li>
                </ul>
              </div>
            </figure>

            <!-- Desktop Screenshot -->
            <figure class="ms-auto me-0 lg:me-20 relative z-10 max-w-full w-full lg:w-[900px] h-auto rounded-b-lg shadow-[0_2.75rem_3.5rem_-2rem_rgb(45_55_75_/_20%),_0_0_5rem_-2rem_rgb(45_55_75_/_15%)]">
              <div :class="[
                'relative flex items-center max-w-full rounded-t-lg py-2 px-4 lg:px-24',
                tab.theme === 'dark' ? 'bg-gray-800 border-b border-gray-700' : 'bg-white border-b border-gray-100'
              ]">
                <div class="flex gap-x-1 absolute top-2/4 start-4 -translate-y-1">
                  <span :class="['size-2 rounded-full', tab.theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200']"></span>
                  <span :class="['size-2 rounded-full', tab.theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200']"></span>
                  <span :class="['size-2 rounded-full', tab.theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200']"></span>
                </div>
                <div :class="[
                  'flex justify-center items-center size-full rounded-sm text-[.25rem] sm:text-[.5rem] px-2 py-1',
                  tab.theme === 'dark' ? 'bg-gray-700 text-gray-200' : 'bg-gray-200 text-gray-800'
                ]">www.payperclosing.com</div>
              </div>
              <div class="rounded-b-lg">
                <img class="max-w-full h-auto rounded-b-lg" :src="tab.desktopImage" alt="Desktop mockup">
              </div>
            </figure>
          </div>
        </div>
      </div>
    </div>
  </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import SectionBadge from './Elements/SectionBadge.vue'
import TerritoryButton from './Modal/TerritoryButton.vue'

// Import images at the top
import lisaImage from '@/assets/images/lisa.png'
import crmImage from '@/assets/images/crm.png'
import adsImage from '@/assets/images/ads.png'
import socialImage from '@/assets/images/social.png'
import automationsImage from '@/assets/images/automations.png'
import nestImage from '@/assets/images/nest.png'

const activeTab = ref(0)

const tabs = ref([
  {
    title: 'A.I. + ISA Team Scheduling',
    cardContent: 'Leverage AI-powered scheduling to optimize your ISA team\'s efficiency and maximize appointment conversions.',
    features: [
      'Smart lead distribution',
      'Automated follow-ups',
      'Real-time availability sync'
    ],
    iconPaths: [
      'M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z',
      'M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z',
      'M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z',
      'M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z',
      'M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z'
    ],
    theme: 'dark',
    desktopImage: lisaImage
  },
  {
    title: 'Smart CRM',
    cardContent: 'Transform your workflow with intelligent automation that handles repetitive tasks while you focus on closing deals.',
    features: [
      'Multi-channel campaigns',
      'Behavior-based triggers',
      'Performance analytics'
    ],
    iconPaths: [
      'm12 14 4-4',
      'M3.34 19a10 10 0 1 1 17.32 0'
    ],
    theme: 'dark',
    desktopImage: crmImage
  },
  {
    title: 'Automation Magic',
    cardContent: 'Transform your workflow with intelligent automation that handles repetitive tasks while you focus on closing deals.',
    features: [
      'Multi-channel campaigns',
      'Behavior-based triggers',
      'Performance analytics'
    ],
    iconPaths: [
      'm12 14 4-4',
      'M3.34 19a10 10 0 1 1 17.32 0'
    ],
    theme: 'dark',
    desktopImage: automationsImage
  },
  {
    title: 'N.E.S.T Technology',
    cardContent: 'Transform your workflow with intelligent automation that handles repetitive tasks while you focus on closing deals.',
    features: [
      'Multi-channel campaigns',
      'Behavior-based triggers',
      'Performance analytics'
    ],
    iconPaths: [
      'm12 14 4-4',
      'M3.34 19a10 10 0 1 1 17.32 0'
    ],
    theme: 'dark',
    desktopImage: nestImage
  },
  {
    title: 'Your Brand, Everywhere.',
    cardContent: 'Establish consistent brand presence across all touchpoints with unified messaging and design systems.',
    features: [
      'Branded landing pages',
      'Custom domain support',
      'Template library'
    ],
    iconPaths: [
      'm12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z',
      'M5 3v4',
      'M19 17v4',
      'M3 5h4',
      'M17 19h4'
    ],
    theme: 'dark',
    desktopImage: socialImage
  }
])
</script>

<style scoped>
/* Add any additional custom styles here if needed */
</style>