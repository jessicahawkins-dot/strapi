<script setup>
import { onMounted, ref } from 'vue'
import { SparklesIcon, ChartBarIcon, CpuChipIcon } from '@heroicons/vue/24/outline'

const title = ref('The Power of A.C.P.')

const tabs = ref([
  {
    id: 'tabs-with-card-1',
    icon: CpuChipIcon,
    title: 'Advanced tools',
    description: 'Use Preline thoroughly thought and automated libraries to manage your businesses.',
    image: 'https://images.unsplash.com/photo-1605629921711-2f6b00c6bbf4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=560&h=720&q=80',
    active: true
  },
  {
    id: 'tabs-with-card-2',
    icon: ChartBarIcon,
    title: 'Smart dashboards',
    description: 'Quickly Preline sample components, copy-paste codes, and start right off.',
    image: 'https://images.unsplash.com/photo-1665686306574-1ace09918530?ixlib=rb-4.0.3&ixid=MnwxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=560&h=720&q=80',
    active: false
  },
  {
    id: 'tabs-with-card-3',
    icon: SparklesIcon,
    title: 'Powerful features',
    description: 'Reduce time and effort on building modern look design with Preline only.',
    image: 'https://images.unsplash.com/photo-1598929213452-52d72f63e307?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=560&h=720&q=80',
    active: false
  }
])

onMounted(() => {
  // Initialize Preline components when the component mounts
  if (typeof window !== 'undefined' && window.HSStaticMethods) {
    window.HSStaticMethods.autoInit()
  }
})
</script>

<template>
  <!-- Features -->
  <div class="px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto bg-white">
    <div class="max-w-7xl mx-auto relative px-6 py-8 md:px-10 md:py-10">
      <!-- Grid -->
      <div class="relative z-10 lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center">
        <div class="mb-10 lg:mb-0 lg:order-2">
          <h2 class="text-balance text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            {{ title }}
          </h2>

          <!-- Tab Navs -->
          <nav class="grid gap-4 mt-5 md:mt-10" aria-label="Tabs" role="tablist" aria-orientation="vertical">
            <button 
              v-for="(tab, index) in tabs"
              :key="tab.id"
              type="button" 
              class="hs-tab-active:bg-white hs-tab-active:shadow-md hs-tab-active:hover:border-transparent text-start hover:bg-gray-200 focus:outline-hidden focus:bg-gray-200 p-4 md:p-5 rounded-xl dark:hs-tab-active:bg-neutral-700 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700"
              :class="{ 'active': tab.active }"
              :id="`${tab.id}-item`"
              :aria-selected="tab.active"
              :data-hs-tab="`#${tab.id}`"
              :aria-controls="tab.id"
              role="tab"
            >
              <span class="flex gap-x-6">
                <component 
                  :is="tab.icon" 
                  class="shrink-0 mt-2 size-6 md:size-7 hs-tab-active:text-primary text-gray-800 dark:hs-tab-active:text-red-500 dark:text-neutral-200"
                />
                <span class="grow">
                  <span class="block text-lg font-semibold hs-tab-active:text-primary text-gray-800 dark:hs-tab-active:text-red-500 dark:text-neutral-200">
                    {{ tab.title }}
                  </span>
                  <span class="block mt-1 text-gray-800 dark:hs-tab-active:text-gray-200 dark:text-neutral-200">
                    {{ tab.description }}
                  </span>
                </span>
              </span>
            </button>
          </nav>
          <!-- End Tab Navs -->
        </div>
        <!-- End Col -->

        <div class="lg:order-1">
          <div class="relative">
            <!-- Tab Content -->
            <div>
              <div 
                v-for="(tab, index) in tabs"
                :key="tab.id"
                :id="tab.id"
                :class="{ 'hidden': !tab.active }"
                role="tabpanel" 
                :aria-labelledby="`${tab.id}-item`"
              >
                <img 
                  class="shadow-xl rounded-xl" 
                  :src="tab.image" 
                  :alt="`${tab.title} Image`"
                >
              </div>
            </div>
            <!-- End Tab Content -->
          </div>
        </div>
        <!-- End Col -->
      </div>
      <!-- End Grid -->

      <!-- Background Color -->
      <div class="absolute inset-0 grid grid-cols-12 size-full">
        <div class="col-span-full lg:col-span-7 lg:col-start-6 bg-gray-100 w-full h-5/6 rounded-xl sm:h-3/4 lg:h-full"></div>
      </div>
      <!-- End Background Color -->
    </div>
  </div>
  <!-- End Features -->
</template>