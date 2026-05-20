<template>
  <section id="cta_section" class="cta_section py-5">
    <div class="container">
      <div class="cta-banner p-4 p-md-5 text-center position-relative overflow-hidden">
        <!-- Content -->
        <div class="position-relative z-1">
          <h2 class="display-6 text-white fw-bold mb-3">
            Start Your Real Estate Career Today
          </h2>
          <p class="text-white-50 mb-5 mx-auto opacity-100 cta-subtext">
            Join over 100,000 students who have launched their careers with Train Agents.
          </p>
          
          <div class="d-flex flex-column flex-sm-row justify-content-center gap-3">
            <!-- Primary Action -->
            <NuxtLink 
              to="/get-started" 
              class="btn btn-white rounded-pill px-5 py-3 fw-bold shadow-sm"
            >
              Get Started Today
            </NuxtLink>
            
            <!-- Secondary Action -->
            <a 
              href="tel:866-948-7247" 
              class="btn btn-outline-white rounded-pill px-5 py-3 fw-bold"
            >
              Call 866-948-7247
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>

.cta_section{
  background: var(--bg-secondary);
}

.cta-banner {
  background: linear-gradient(90deg, #4A90D9 0%, #34C759 100%);
  border-radius: 24px;
}



.cta-subtext {
  max-width: 600px;
  font-size: var(--font-size-md);
  color: white;
}

/* Button Styling */
.btn-white {
  background-color: white;
  color: black;
  border: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.btn-white:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.1);
  background-color: #f8f9fa;
}

.btn-outline-white {
  background-color: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  backdrop-filter: blur(4px);
  transition: background-color 0.2s ease;
}

.btn-outline-white:hover {
  background-color: rgba(255, 255, 255, 0.2);
  color: white;
  border-color: rgba(255, 255, 255, 0.5);
}

/* Accessibility: Focus states */
.btn:focus-visible {
  outline: 3px solid rgba(255, 255, 255, 0.5);
  outline-offset: 2px;
}

@media (max-width: 576px) {
  .cta-banner {
    border-radius: 20px;
  }
}
</style>