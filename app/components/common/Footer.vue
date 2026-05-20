<template>
  <footer id="footer-section" class="footer-section pt-5 pb-4">
    <div class="container">
      <div class="row g-4 justify-content-between">
        
        <!-- Brand Column -->
        <div class="col-12 col-lg-3">
          <img src="/logo.png" alt="Train Agents Logo" class="mb-3 footer-logo" height="40" />
          <p class="text-secondary  mb-4 pe-lg-4 line-height-relaxed">
            Empowering the next generation of real estate professionals through elite education and technology.
          </p>
          <div class="d-flex gap-3">
            <a href="#" class="social-link" aria-label="Facebook"><i class="bi bi-facebook"></i></a>
            <a href="#" class="social-link" aria-label="Instagram"><i class="bi bi-instagram"></i></a>
            <a href="#" class="social-link" aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a>
          </div>
        </div>

        <!-- Get Licensed Column -->
        <div class="col-6 col-md-3 col-lg-2">
          <h6 class=" fw-bold mb-3 footer-list-heading text-uppercase letter-spacing">Get Licensed</h6>
          <ul class="list-unstyled footer-list">
            <li><NuxtLink to="/states/texas">Texas Courses</NuxtLink></li>
            <li><NuxtLink to="/states/washington">Washington Courses</NuxtLink></li>
            <li><NuxtLink to="/states/oregon">Oregon Courses</NuxtLink></li>
          </ul>
        </div>

        <!-- Resources Column -->
        <div class="col-6 col-md-3 col-lg-2">
          <h6 class=" fw-bold mb-3 footer-list-heading text-uppercase letter-spacing">Resources</h6>
          <ul class="list-unstyled footer-list">
            <li><NuxtLink to="/support">Support Center</NuxtLink></li>
            <li><NuxtLink to="/blog">Career Blog</NuxtLink></li>
            <li><NuxtLink to="/tools">Agent Tools</NuxtLink></li>
            <li><NuxtLink to="/demo">Course Demo</NuxtLink></li>
          </ul>
        </div>

        <!-- Legal Column -->
        <div class="col-6 col-md-3 col-lg-2">
          <h6 class=" fw-bold mb-3 footer-list-heading text-uppercase letter-spacing">Legal</h6>
          <ul class="list-unstyled footer-list">
            <li><NuxtLink to="/privacy">Privacy Policy</NuxtLink></li>
            <li><NuxtLink to="/terms">Terms of Service</NuxtLink></li>
            <li><NuxtLink to="/accessibility">Accessibility</NuxtLink></li>
            <li><NuxtLink to="/approvals">State Approvals</NuxtLink></li>
          </ul>
        </div>

      </div>

      <!-- Bottom Bar -->
      <hr class="mt-5 mb-4 border-secondary opacity-10" />
      <div class="text-center">
        <p class="text-secondary smaller-text mb-0">
          © {{ new Date().getFullYear() }} Train Agents. Professional Real Estate Education.
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer-section{
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-primary);
}
.footer-logo {
  filter: brightness(1); 
}

.letter-spacing {
  letter-spacing: 0.05rem;
}

.footer-list li {
  margin-bottom: 0.75rem;
}

.footer-list a {
  color: var(--new-text-primary);
  text-decoration: none;
  font-size: var(--font-size-bas);
  transition: color 0.2s ease;
}

.footer-list a:hover {
  color: var(--new-color-primary, #4A90D9);
}

.social-link {
  color: var(--new-text-primary);
  opacity: 0.8;
  transition: all 0.2s ease;
}

.social-link i{
  font-size: var(--font-size-xl) !important;

}

.social-link:hover {
  opacity: 1;
  color: var(--new-color-primary, #4A90D9);
  transform: translateY(-2px);
}

.footer-list-heading{
    font-size: var(--font-size-bas);

}
.line-height-relaxed {
    font-size: var(--font-size-bas);

}

@media (max-width: 767px) {
  .footer-list {
    margin-bottom: 1.5rem;
  }
}
</style>