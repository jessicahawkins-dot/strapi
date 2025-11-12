<template>
  <div class="relative bg-white flex items-center justify-center pt-24 z-30">
    <div class="max-w-5xl w-full text-center">
      <div data-aos="fade-up">
				<SectionBadge 
          text="Introducing Pay Per Closing" 
          animation="fade-up" 
        />
				
				<h1 class="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tighter">
					Transform Your Real Estate Business With <span class="bg-gradient-to-br via-primary-300 from-rose-300 to-primary bg-clip-text text-transparen">Pay-Per-Close</span>
				</h1>
				
				<p class="text-lg md:text-xl mb-8 text-gray-800 max-w-2xl mx-auto">
					Close more deals without upfront costs. Our platform streamlines your operations, boosts productivity, and helps you succeed <br><span class="font-bold">with zero financial risk.</span>
				</p>
			</div>
      <!-- Overlapping Team Photos -->
      <div class="flex justify-center items-end">
        <div class="h-36 md:h-64 rounded-lg overflow-hidden -mr-16 z-20">
          <img 
            src="assets/images/agent4.png" 
            alt="Team member 1" 
            class="w-full h-full object-contain rounded grayscale"
						data-aos="fade-up"
     				data-aos-delay="500"
          />
        </div>
        <div class="h-36 md:h-72 rounded-lg overflow-hidden ml-4 z-30">
          <img 
            src="assets/images/agent2.png" 
            alt="Team member 2" 
            class="w-full h-full object-contain rounded grayscale"
						data-aos="fade-up"
     				data-aos-delay="100"
          />
        </div>
        <div class="h-36 md:h-64 rounded-lg overflow-hidden -ml-10 z-10">
          <img 
            src="assets/images/agent1.png" 
            alt="Team member 3" 
            class="w-full h-full object-contain rounded grayscale"
						data-aos="fade-up"
     				data-aos-delay="300"
          />
        </div>
      </div>
			<StatsCards />
    </div>
  </div>
</template>

<script setup>
import StatsCards from '../Elements/StatsCards.vue';
import SectionBadge from '../Elements/SectionBadge.vue';

// You can add any reactive data or methods here if needed
</script>

<style scoped>
/* Add any additional custom styles here if needed */
</style>