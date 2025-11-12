<template>
  <div :class="fullWidth ? 'w-full' : ''">
    <!-- Button that opens modal -->
    <button
      @click="openModal"
      :data-aos="animation"
      :class="[
        'territory-button inline-flex justify-center items-center gap-x-3 text-center text-base font-medium rounded-full focus:outline-none py-3 px-6 transition-all delay-150 duration-300 ease-in-out',
        fullWidth ? 'w-full' : '',
        variantClasses[variant]
      ]"
    >
      {{ text }}
      <ChevronRightIcon v-if="showArrow" class="shrink-0 size-4 transition-transform duration-300 group-hover:translate-x-1" />
    </button>

    <!-- Territory Modal -->
    <TerritoryModalForm 
      v-model="isModalOpen"
      @application-submit="handleApplicationSubmit"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ChevronRightIcon } from '@heroicons/vue/24/outline'
import TerritoryModalForm from './TerritoryModalForm.vue'

const props = defineProps({
  text: {
    type: String,
    default: 'Check Territory'
  },
  animation: {
    type: String,
    default: 'fade-up'
  },
  variant: {
    type: String,
    default: 'primary', // 'primary', 'light', or 'white'
    validator: (value) => ['primary', 'light', 'white'].includes(value)
  },
  showArrow: {
    type: Boolean,
    default: true
  },
  fullWidth: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['application-submit'])

const isModalOpen = ref(false)

const variantClasses = {
  primary: 'text-white dark:text-primary-800 bg-gradient-to-r via-primary-400 from-primary-300 to-primary-600 dark:from-primary-200 dark:to-primary-100 dark:hover:bg-primary-100 shadow focus:outline-none focus:ring focus:ring-primary-500/50 focus-visible:outline-none focus-visible:ring focus-visible:ring-primary-500/50 relative before:absolute before:inset-0 before:rounded-[inherit] before:bg-[linear-gradient(45deg,transparent_25%,theme(colors.white/.5)_50%,transparent_75%,transparent_100%)] dark:before:bg-[linear-gradient(45deg,transparent_25%,theme(colors.white)_50%,transparent_75%,transparent_100%)] before:bg-[length:250%_250%,100%_100%] before:bg-[position:200%_0,0_0] before:bg-no-repeat before:[transition:background-position_0s_ease] hover:before:bg-[position:-100%_0,0_0] hover:before:duration-[1500ms]',
  light: 'bg-gradient-to-br from-primary-50 via-rose-50 to-white text-primary-700 shadow-sm hover:shadow-md hover:shadow-primary-200/50 border border-primary-100/50',
  white: 'text-primary dark:text-primary-800 bg-gradient-to-tl via-white from-pink-200 to-primary-50 dark:from-primary-200 dark:to-primary-100 dark:hover:bg-primary-100 shadow focus:outline-none focus:ring focus:ring-primary-500/50 focus-visible:outline-none focus-visible:ring focus-visible:ring-primary-500/50 relative before:absolute before:inset-0 before:rounded-[inherit] before:bg-[linear-gradient(45deg,transparent_25%,theme(colors.white/.5)_50%,transparent_75%,transparent_100%)] dark:before:bg-[linear-gradient(45deg,transparent_25%,theme(colors.white)_50%,transparent_75%,transparent_100%)] before:bg-[length:250%_250%,100%_100%] before:bg-[position:200%_0,0_0] before:bg-no-repeat before:[transition:background-position_0s_ease] hover:before:bg-[position:-100%_0,0_0] hover:before:duration-[1500ms]'
}

const openModal = () => {
  isModalOpen.value = true
}

const handleApplicationSubmit = async (applicationData) => {
  // Emit to parent if they want to handle it
  emit('application-submit', applicationData)
  
  // You can also handle it here if you want centralized logic
  // try {
  //   await $fetch('/api/territory-applications', {
  //     method: 'POST',
  //     body: applicationData
  //   })
  //   console.log('Application saved successfully!')
  // } catch (error) {
  //   console.error('Failed to save application:', error)
  // }
}
</script>

<style scoped>
.territory-button {
  transform-style: preserve-3d;
}

.territory-button:hover {
  transform: perspective(500px) rotateX(5deg) scale(1.05);
}

.territory-button:active {
  transform: scale(0.95);
}
</style>