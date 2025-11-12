<script setup>
import { ref } from 'vue'
import ProcessCard from '../Elements/ProcessCard.vue'
import SectionBadge from '../Elements/SectionBadge.vue'
import { SparklesIcon, CpuChipIcon, CubeIcon } from '@heroicons/vue/24/outline'
import TerritoryButton from '../Modal/TerritoryButton.vue'

const processes = ref([
  {
    id: 1,
    icon: SparklesIcon,
    title: 'Check Availability',
    description: 'All territories are exclusive and available on a first-come, first-served basis.'
  },
  {
    id: 2,
    icon: CpuChipIcon,
    title: 'Secure Territory',
    description: 'Your territory request will be reviewed, and send final approval.'
  },
  {
    id: 3,
    icon: CubeIcon,
    title: 'Rock and Roll',
    description: 'Instant sign-up. Fast onboarding. Referrals in as little as 48 hours.'
  }
])

const sectionData = ref({
  badge: 'Our process',
  title: 'How It Works',
  description: 'Once approved, setup is instant, onboarding takes under 30 minutes, and referrals start rolling in within 48 hours.'
})
</script>

<template>
  <section class="pb-12 pt-20 lg:pb-[90px] lg:pt-[120px] dark:bg-dark ">
    <div class="container mx-auto max-w-7xl ">
      <div class="-mx-4 flex flex-wrap">
        <div class="w-full px-4">
          <div class="mx-auto mb-12 max-w-[700px] text-center lg:mb-20">
            <SectionBadge 
              text="Getting Started" 
              animation="fade-right" 
            />
            <h2 data-aos="fade-up" class="text-balance text-4xl font-bold tracking-tighter sm:text-6xl">
              {{ sectionData.title }}
            </h2>
            <p data-aos="fade-up" class="mt-6 text-xl/8 text-gray-800">
              {{ sectionData.description }}
            </p>
            <div class="mt-6 flex items-center justify-center gap-x-6">
                <TerritoryButton text="Check Territory" />
            </div>
          </div>
        </div>
      </div>
      
      <div class="-mx-4 flex flex-wrap">
        <ProcessCard
          v-for="(process, index) in processes"
          :key="process.id"
          :icon="process.icon"
          :title="process.title"
          :description="process.description"
          data-aos="zoom-in"
          :data-aos-delay="index * 400"
        />
      </div>
    </div>
  </section>
</template>