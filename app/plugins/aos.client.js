import AOS from 'aos';
import 'aos/dist/aos.css';

export default defineNuxtPlugin(() => {
  if (process.client) {
    AOS.init({
      once: true,     // animation happens only once
      mirror: false,  // do not repeat animation on scroll up
      duration: 800,  // default animation duration
      easing: 'ease', // easing type
    });

    // Optional: expose AOS globally
    window.AOS = AOS;
  }
});
