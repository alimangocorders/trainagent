<template>
  <section id="contact" class="py-5 contact-section">
    <div class="container py-lg-5">
      <!-- Top Badge -->
      <div class=" d-flex justify-content-center">
        <TopBadge text="Contact us" icon="bi-telephone" />
      </div>

      <h2 class="heading-lg  fw-bold text-center mb-5">
        Contact Train Agents Support
      </h2>

      <div class="row g-4 g-lg-5">
        <!-- Left Column: Info Cards & Image -->
        <div class="col-12 col-lg-5">
          <div class="contact-info-wrapper d-flex flex-column gap-3 mb-4">
            <!-- Call Us -->
            <div class="info-card p-3 d-flex align-items-center gap-3">
              <div class="icon-box"><i class="bi bi-telephone text-primary"></i></div>
              <div>
                <div class="fw-bold">Call Us</div>
                <a href="tel:866-948-7246" class="text-link text-decoration-none text-small-link">866-948-7246</a>
              </div>
            </div>

            <!-- Email Us -->
            <div class="info-card p-3 d-flex align-items-center gap-3">
              <div class="icon-box"><i class="bi bi-envelope text-primary"></i></div>
              <div>
                <div class="fw-bold">Email Us</div>
                <a href="mailto:customerservice@trainagents.com" class="text-link text-decoration-none text-small-link">customerservice@trainagents.com</a>
              </div>
            </div>

            <!-- Support Hours -->
            <div class="info-card p-3 d-flex align-items-center gap-3">
              <div class="icon-box"><i class="bi bi-clock text-primary"></i></div>
              <div>
                <div class="fw-bold">Support Hours</div>
                <div class="">Mon-Fri: 8AM - 6PM CST</div>
              </div>
            </div>
          </div>

          <!-- Team Image -->
          <div class="team-image-container">
            <img 
              src="/images/support-team.jpg" 
              alt="Train Agents Support Team" 
              class="img-fluid rounded-4 w-100 object-fit-cover"
              style="height: 385px;"
              loading="lazy"
            />
          </div>
        </div>

        <!-- Right Column: Contact Form -->
        <div class="col-12 col-lg-7">
          <div class="contact-form-card p-4 p-lg-5 h-100">
            <form @submit.prevent="handleSubmit" class="row g-3">
              <div class="col-12">
                <label class="form-label text-white small">Full Name *</label>
                <input type="text" class="form-control custom-input" placeholder="Jane" required>
              </div>

              <div class="col-12">
                <label class="form-label text-white small">Email*</label>
                <input type="email" class="form-control custom-input" placeholder="jane@example.com" required>
              </div>

              <div class="col-12">
                <label class="form-label text-white small">Phone*</label>
                <input type="tel" class="form-control custom-input" placeholder="Enter phone no" required>
              </div>

              <div class="col-12">
                <label class="form-label text-white small">State</label>
                <select class="form-select custom-input">
                  <option selected disabled>Select State</option>
                  <option v-for="state in states" :key="state" :value="state">{{ state }}</option>
                </select>
              </div>

              <div class="col-12">
                <label class="form-label text-white small">Message *</label>
                <textarea class="form-control custom-input" rows="4" placeholder="How can we help you today?" required></textarea>
              </div>

              <div class="col-12 mt-4">
                <button type="submit" class="btn btn-submit w-100 rounded-pill py-3 fw-bold">
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import TopBadge from '~/components/ui/TopBadge.vue';

const states = ['Texas', 'Washington', 'Oregon', 'Florida', 'California']; // Expand as needed

const handleSubmit = () => {
  alert('Message sent! Our support team will contact you shortly.');
};
</script>

<style scoped>
.contact-section{
  background: var(--bg-primary);
}
.info-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--border-primary);
  border-radius: var(--border-radius-xl);
}

.icon-box {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(74, 144, 217, 0.1);
  border-radius: 8px;
}

.icon-box i {
  color: var(--new-color-primary);
  font-size: 1.25rem;
}
.contact-form-card {
  background: var(--card-bg);
  border: 1px solid var(--border-primary);
  border-radius: var(--border-radius-xl);
}

.custom-input {
  background: var(--bg-secondary) !important;
  border: 1px solid var(--border-primary) !important;
  color: var(--new-text-secondary) !important;
  padding: 12px 16px;
  font-size: var(--font-size-sm);
    border-radius: var(--border-radius-md);

}

.custom-input::placeholder {
  color: #444;
}

.custom-input:focus {
  border-color: var(--new-color-primary) !important;
  box-shadow: none;
}

.btn-submit {
  background: var(--primary-gradient);
  color: white;
  border: none;
  transition: opacity 0.2s ease;
}

.btn-submit:hover {
  opacity: 0.9;
  color: white;
}

.team-image-container {
  overflow: hidden;
  border: 1px solid var(--border-primary);
  border-radius: var(--border-radius-xl);
}
</style>