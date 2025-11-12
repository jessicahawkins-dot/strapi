<template>
  <!-- Hero -->
  <div class="bg-gradient-to-b from-violet-600/10 via-transparent to-transparent">
    <!-- Dark background wrapper -->
    <div class="bg-gray-900">
      <div class="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-8">
        <!-- Title -->
        <div class="max-w-3xl text-center mx-auto">
          <SectionBadge 
            text="Act Fast" 
            animation="fade-up" 
          />
          <h1 class="block font-semibold text-gray-200 text-4xl tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Now it's easier than ever to build products
          </h1>
        </div>
        <!-- End Title -->
        
        <div class="max-w-3xl text-center mx-auto">
          <p class="text-lg text-white/70">
            Preline is a large open-source project, crafted with Tailwind CSS framework by Hmlstream.
          </p>
        </div>
        
        <!-- Buttons -->
        <div class="mt-6 flex items-center justify-center gap-x-6">
            <CtaButton 
              text="Learn More" 
              to="/about"
              variant="light" 
            />
        </div>
        <!-- End Buttons -->
      </div>
    </div>
  </div>
  <!-- End Hero -->
</template>

<script setup lang="ts">
import SectionBadge from '../Elements/SectionBadge.vue';
import CtaButton from '../Elements/CtaButton.vue';
// Component is ready to use
// You can add any props or reactive data here if needed
</script>