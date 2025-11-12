<template>
  <div class="max-w-4xl mx-auto px-4 -mb-12">
    <div class="bg-primary rounded-2xl p-8 shadow-2xl">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
        <!-- Active User Stat -->
        <div class="bg-gray-900 rounded-xl p-6 text-left relative">
          <div class="absolute top-4 right-4 w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
            <currencyDollarIcon class="text-white p-1"/>
          </div>
          <div class="text-4xl font-bold text-white mb-2">ZERO</div>
          <div class="text-blue-100 text-sm">Sum Your Fees, <br />Pay At Closing!</div>
        </div>

        <!-- Years Experience -->
        <div class="bg-white rounded-xl p-6 text-left relative">
            <div class="absolute top-4 right-4 w-8 h-8 bg-primary bg-opacity-60 rounded-full flex items-center justify-center">
                <userIcon class="text-white p-2"/>
            </div>
          <div class="text-4xl font-bold text-gray-900 mb-2">One</div>
          <div class="text-gray-600 text-sm">Agent Per <br />Territory</div>
        </div>

        <!-- Professional Designer -->
        <div class="bg-white rounded-xl p-6 text-left relative">
            <div class="absolute top-4 right-4 w-8 h-8 bg-primary bg-opacity-60 rounded-full flex items-center justify-center">
                <rocketLaunchIcon class="text-white p-1.5"/>
            </div>
          <div class="text-4xl font-bold text-gray-900 mb-2">8-12</div>
          <div class="text-gray-600 text-sm">Referrals Every Month</div>
        </div>

        <!-- Organizations -->
        <div class="bg-white rounded-xl p-6 text-left relative">
            <div class="absolute top-4 right-4 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <checkBadgeIcon class="text-white p-1"/>
            </div>
          <div class="text-4xl font-extrabold text-primary mb-2">ZERO</div>
          <div class="text-gray-600 font-bold text-sm">Sweat Guarantee</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { CurrencyDollarIcon } from '@heroicons/vue/24/outline';
import { UserIcon } from '@heroicons/vue/24/solid';
import { RocketLaunchIcon } from '@heroicons/vue/24/outline';
import { CheckBadgeIcon } from '@heroicons/vue/24/outline';
</script>

<style scoped>
/* Add any additional custom styles here if needed */
</style>