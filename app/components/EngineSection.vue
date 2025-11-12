<template>
  <section class="bg-gradient-to-br via-primary-500 from-primary-800 to-purple-600 py-24 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto">
      <!-- Section Header -->
      <div class="text-center mb-12">
        <SectionBadge 
          text="Leads on Autopilot" 
          animation="fade-right" 
          variant="light"

        />
        <h2 data-aos="fade-up" class="text-balance text-4xl font-bold tracking-tighter text-white sm:text-6xl">
          Automated Lead <span class="text-gray-750">Engine</span>
        </h2>
        <p data-aos="fade-down" class="text-gray-400 text-lg max-w-2xl mx-auto">
          Watch your leads move seamlessly from capture to closing with our intelligent automation
        </p>
      </div>

      <!-- Lead Flow Diagram -->
      <div class="relative">
        <!-- Desktop View -->
        <div class="hidden md:flex items-center justify-between">
          <template v-for="(step, index) in steps" :key="step.id">
            <!-- Step -->
            <div 
              class="flex-1 flex flex-col items-center group"
              data-aos="fade-up"
              :data-aos-delay="index * 200"
            >
              <div class="bg-gradient-to-br from-white via-primary-100 to-purple-300 w-20 h-20 rounded-2xl flex items-center justify-center mb-4 transform transition-transform group-hover:scale-110 shadow-lg shadow-purple-500/50">
                <component :is="step.icon" class="w-10 h-10 text-primary" />
              </div>
              <h3 class="text-white font-bold text-2xl mb-2">{{ step.title }}</h3>
              <p class="text-gray-400 text-sm text-center max-w-[140px]">{{ step.description }}</p>
            </div>

            <!-- Arrow (show between steps, but not after last step) -->
            <div 
              v-if="index < steps.length - 1" 
              class="flex-shrink-0 flex items-center"
              data-aos="fade-left"
              :data-aos-delay="index * 200 + 100"
            >
              <ArrowRightIcon class="w-12 h-12 text-[#a855f7]" />
            </div>
          </template>
        </div>

        <!-- Mobile View -->
        <div class="md:hidden space-y-6">
          <template v-for="(step, index) in steps" :key="step.id">
            <!-- Step -->
            <div 
              class="flex items-start space-x-4"
              data-aos="fade-up"
              :data-aos-delay="index * 150"
            >
              <div class="bg-gradient-to-br from-[#a855f7] to-[#7c3aed] w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-purple-500/50">
                <component :is="step.icon" class="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 class="text-white font-bold text-lg mb-1">{{ step.title }}</h3>
                <p class="text-gray-400 text-sm">{{ step.description }}</p>
              </div>
            </div>

            <!-- Arrow (show between steps, but not after last step) -->
            <div 
              v-if="index < steps.length - 1" 
              class="flex justify-center"
              data-aos="fade-down"
              :data-aos-delay="index * 150 + 75"
            >
              <ArrowDownIcon class="w-8 h-8 text-[#a855f7]" />
            </div>
          </template>
        </div>
      </div>

      <!-- CTA -->
      <div 
        class="text-center mt-12"
        data-aos="fade-up"
        :data-aos-delay="steps.length * 200"
      >
        <TerritoryButton variant="white" text="Check Territory" />
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionBadge from './Elements/SectionBadge.vue';

import { 
  HomeIcon, 
  ChatBubbleBottomCenterTextIcon, 
  ClipboardDocumentListIcon, 
  CalendarIcon, 
  CheckCircleIcon,
  ArrowRightIcon,
  ArrowDownIcon
} from '@heroicons/vue/24/outline';
import TerritoryButton from './Modal/TerritoryButton.vue';

const steps = [
  {
    id: 'portal',
    title: 'Portal',
    description: 'Lead capture from national listings',
    icon: HomeIcon
  },
  {
    id: 'ai-isa',
    title: 'AI/ISA',
    description: 'Instant engagement & qualification',
    icon: ChatBubbleBottomCenterTextIcon
  },
  {
    id: 'crm',
    title: 'CRM',
    description: 'Organized pipeline management',
    icon: ClipboardDocumentListIcon
  },
  {
    id: 'appointment',
    title: 'Appointment',
    description: 'Scheduled meetings with qualified leads',
    icon: CalendarIcon
  },
  {
    id: 'closed-deal',
    title: 'Closed Deal',
    description: 'Commission earned automatically',
    icon: CheckCircleIcon
  }
];
</script>

<style scoped>
/* Additional custom styles if needed */
</style>