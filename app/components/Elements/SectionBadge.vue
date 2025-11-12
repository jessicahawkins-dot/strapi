<script setup>
defineProps({
  text: {
    type: String,
    required: true
  },
  animation: {
    type: String,
    default: 'fade-up'
  },
  variant: {
    type: String,
    default: 'primary', // 'red' or 'light'
    validator: (value) => ['primary', 'light'].includes(value)
  }
})

const variantClasses = {
  primary: 'bg-gradient-to-br from-pink-200 via-primary-100/60 to-white  text-primary border-primary-200 ',
  light: 'bg-gradient-to-br from-sky-400/10 to-primary/30  text-primary-500 border-primary-400 '
}
</script>

<template>
  <span 
    :data-aos="animation"
    :class="[
      'inline-block px-4 py-2 rounded-full text-sm font-medium mb-6 border border-2',
      variantClasses[variant]
    ]"
  >
    {{ text }}
  </span>
</template>