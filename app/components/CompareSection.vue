<script setup>
import { ref } from 'vue'
import SectionBadge from './Elements/SectionBadge.vue'
import TerritoryButton from './Modal/TerritoryButton.vue'
import { CheckCircleIcon, XCircleIcon } from '@heroicons/vue/24/solid'

const featureLabels = ref([
  'Monthly Fees',
  'Lead Quality',
  'Payment Timing',
  'Management Needed'
])

const traditionalFeatures = ref([
  '$300–$1200/mo',
  'Varies',
  'Upfront',
  'High'
])

const payPerCloseFeatures = ref([
  'None',
  'Qualified Referrals',
  'At Closing',
  'We Handle It For You'
])
</script>

<template>
  <!-- Features -->
  <div class="overflow-hidden">
    <div class="max-w-[85rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
        <div class="mx-auto max-w-2xl sm:pt-28 lg:pt-18 mb-12">
					<div class="text-center">
						<SectionBadge 
						text="Automated Conversion Programming" 
						animation="fade-right" 
						variant="primary"

						/>
							<h2 data-aos="fade-up" class="text-balance text-4xl font-bold tracking-tighter sm:text-6xl">Why Agents Are Making <span class="gradient-text">The Switch</span></h2>
					</div>
        </div>

        <div class="relative xl:w-10/12 xl:mx-auto">
        <!-- Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <div>
            <!-- Traditional Lead Gen Card -->
            <div data-aos="fade-left" class="p-4 relative z-10 bg-white border border-gray-200 rounded-3xl md:p-10 dark:bg-neutral-900 dark:border-neutral-800">
              <h3 class="text-3xl font-bold text-gray-800 dark:text-neutral-200">Traditional Lead Gen</h3>
              <div class="text-sm text-gray-300">The old way of doing things</div>

              <div class="mt-5">
                <!-- List -->
                <ul class="space-y-4 text-sm sm:text-base">
                  <li v-for="(feature, index) in featureLabels" :key="index" class="flex flex-col gap-y-2">
                    <div class="flex gap-x-3">
                       <span class="mt-1 size-6 flex justify-center items-center rounded-full text-primary ">
												<XCircleIcon />
                      </span>
                      <div class="grow">
                        <span class="text-xs font-semibold text-gray-500 uppercase dark:text-neutral-500">
                          {{ feature }}
                        </span>
                        <p class="text-gray-800 text-lg font-bold dark:text-neutral-200">
                          {{ traditionalFeatures[index] }}
                        </p>
                      </div>
                    </div>
                  </li>
                </ul>
                <!-- End List -->
              </div>

            </div>
            <!-- End Card -->
          </div>

          <div>
            <!-- ReferralChime Card -->
            <div data-aos="fade-right" data-aos-delay="200" class="shadow-xl shadow-gray-200 p-5 relative z-10 bg-gradient-to-br via-primary-400 from-primary-600 to-pink-400 border border-gray-200 rounded-3xl md:p-10 dark:bg-neutral-900 dark:shadow-gray-900/20">
              <h3 class="text-3xl font-bold text-white dark:text-neutral-200">Referral Chime</h3>
              <div class="text-sm text-gray-300">Only pay when you close</div>
              <span class="absolute top-0 end-0 rounded-se-xl rounded-es-xl text-xs font-medium bg-gray-800 text-white py-1.5 px-3 dark:bg-white dark:text-neutral-800">Recommended</span>

              <div class="mt-5">
                <!-- List -->
                <ul class="space-y-4 text-sm sm:text-base">
                  <li v-for="(feature, index) in featureLabels" :key="index" class="flex flex-col gap-y-2">
                    <div class="flex gap-x-3">
                      <span class="mt-1 size-6 flex justify-center items-center rounded-full text-white ">
												<CheckCircleIcon />
                      </span>
                      <div class="grow">
                        <span class="text-xs font-bold text-gray-400 uppercase">
                          {{ feature }}
                        </span>
                        <p class="text-white text-lg font-bold dark:text-neutral-200">
                          {{ payPerCloseFeatures[index] }}
                        </p>
                      </div>
                    </div>
                  </li>
                </ul>
                <!-- End List -->
              </div>

							<div class="pt-5 mt-6 flex items-center justify-center gap-x-6 border-t border-gray-200">
                <TerritoryButton :full-width="true" variant="white" text="Check Territory" />

            </div>
            </div>
            <!-- End Card -->
          </div>
        </div>
        <!-- End Grid -->

        <!-- SVG Element -->
        <div class="hidden md:block absolute top-0 end-0 translate-y-16 translate-x-16">
          <svg class="w-16 h-auto text-primary-500" width="121" height="135" viewBox="0 0 121 135" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 16.4754C11.7688 27.4499 21.2452 57.3224 5 89.0164" stroke="currentColor" stroke-width="10" stroke-linecap="round"/>
            <path d="M33.6761 112.104C44.6984 98.1239 74.2618 57.6776 83.4821 5" stroke="currentColor" stroke-width="10" stroke-linecap="round"/>
            <path d="M50.5525 130C68.2064 127.495 110.731 117.541 116 78.0874" stroke="currentColor" stroke-width="10" stroke-linecap="round"/>
          </svg>
        </div>
        <!-- End SVG Element -->

      </div>
    </div>
  </div>
  <!-- End Features -->
</template>