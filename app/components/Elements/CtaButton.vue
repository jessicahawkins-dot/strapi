<script setup>
import { ChevronRightIcon } from '@heroicons/vue/24/outline'

defineProps({
  text: {
    type: String,
    required: true
  },
  animation: {
    type: String,
    default: 'fade-up'
  },
  to: {
    type: String,
    default: '#'
  },
  variant: {
    type: String,
    default: 'primary', // 'primary', 'light', or 'white'
    validator: (value) => ['primary', 'light', 'white'].includes(value)
  },
  showArrow: {
    type: Boolean,
    default: true
  }
})

const variantClasses = {
  primary: 'text-white dark:text-primary-800 bg-gradient-to-r via-primary-500 from-primary-300 to-primary-600 dark:from-primary-200 dark:to-primary-100 dark:hover:bg-primary-100 shadow focus:outline-none focus:ring focus:ring-primary-500/50 focus-visible:outline-none focus-visible:ring focus-visible:ring-primary-500/50 relative before:absolute before:inset-0 before:rounded-[inherit] before:bg-[linear-gradient(45deg,transparent_25%,theme(colors.white/.5)_50%,transparent_75%,transparent_100%)] dark:before:bg-[linear-gradient(45deg,transparent_25%,theme(colors.white)_50%,transparent_75%,transparent_100%)] before:bg-[length:250%_250%,100%_100%] before:bg-[position:200%_0,0_0] before:bg-no-repeat before:[transition:background-position_0s_ease] hover:before:bg-[position:-100%_0,0_0] hover:before:duration-[1500ms]',
  light: 'bg-gradient-to-br via-primary-100 from-rose-300 to-white text-primary border-none hover:shadow-lg hover:shadow-primary-700 hover:scale-105 active:scale-95',
  white: 'text-primary dark:text-primary-800 bg-gradient-to-tl via-white from-pink-200 to-primary-50 dark:from-primary-200 dark:to-primary-100 dark:hover:bg-primary-100 shadow focus:outline-none focus:ring focus:ring-primary-500/50 focus-visible:outline-none focus-visible:ring focus-visible:ring-primary-500/50 relative before:absolute before:inset-0 before:rounded-[inherit] before:bg-[linear-gradient(45deg,transparent_25%,theme(colors.white/.5)_50%,transparent_75%,transparent_100%)] dark:before:bg-[linear-gradient(45deg,transparent_25%,theme(colors.white)_50%,transparent_75%,transparent_100%)] before:bg-[length:250%_250%,100%_100%] before:bg-[position:200%_0,0_0] before:bg-no-repeat before:[transition:background-position_0s_ease] hover:before:bg-[position:-100%_0,0_0] hover:before:duration-[1500ms]'
}

</script>

<template>
  <NuxtLink 
    :to="to"
    :data-aos="animation"
    :class="[
      'inline-flex justify-center items-center gap-x-3 text-center text-base font-medium rounded-full focus:outline-none py-3 px-6 transition delay-150 duration-300 ease-in-out',
      variantClasses[variant]
    ]"
  >
    {{ text }}
    <ChevronRightIcon v-if="showArrow" class="shrink-0 size-4 transition-transform duration-300 group-hover:translate-x-1" />
  </NuxtLink>
</template>