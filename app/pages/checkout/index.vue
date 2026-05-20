<template>
  <div class="checkout-page min-vh-100">
    <div class="container custom-checkout-padding">
      <div class="row">
        <div class="col-12 text-start custom-header-margin">
          <h1 class="checkout-main-title">Checkout</h1>
          <p class="checkout-sub-title">
            Review your order and complete payment
          </p>
        </div>
      </div>

      <div class="row g-4">
        <div class="col-lg-7">
          <div class="d-flex flex-column gap-3 gap-sm-4">
            <template v-if="!isAuthenticated">
              <div class="checkout-modular-card">
                <div class="auth-gate-header">
                  <div class="auth-gate-icon">
                    <i class="bi bi-lock"></i>
                  </div>
                  <div>
                    <h5 class="auth-gate-title">Sign in to continue</h5>
                    <p class="auth-gate-desc">
                      You need an account to complete your purchase. This
                      ensures your exam access is properly linked to your
                      profile.
                    </p>
                  </div>
                </div>
              </div>

              <div class="checkout-modular-card auth-tab-card">
                <button
                  class="auth-tab-btn"
                  :class="{ 'auth-tab-active': authTab === 'login' }"
                  @click="
                    authTab = 'login';
                    authError = '';
                  "
                >
                  Login
                </button>
                <button
                  class="auth-tab-btn"
                  :class="{ 'auth-tab-active': authTab === 'signup' }"
                  @click="
                    authTab = 'signup';
                    authError = '';
                  "
                >
                  Signup
                </button>
              </div>

              <div class="checkout-modular-card">
                <div v-if="authTab === 'login'" class="auth-form-body">
                  <div class="auth-field">
                    <label class="form-label-title">EMAIL ADDRESS</label>
                    <input
                      type="email"
                      v-model="loginEmail"
                      placeholder="name@company.com"
                      class="form-input-field auth-input-field"
                    />
                  </div>
                  <div class="auth-field">
                    <label class="form-label-title">PASSWORD</label>
                    <input
                      type="password"
                      v-model="loginPassword"
                      placeholder="••••••••"
                      class="form-input-field auth-input-field"
                    />
                    <div class="text-end mt-1">
                      <a href="#" class="auth-link-forgot">Forgot password?</a>
                    </div>
                  </div>
                  <div class="auth-field">
                    <label class="auth-checkbox-label">
                      <input
                        type="checkbox"
                        v-model="keepSignedIn"
                        class="auth-native-checkbox"
                      />
                      Keep me signed in
                    </label>
                  </div>

                  <p v-if="authError" class="promo-error-message mb-0">
                    {{ authError }}
                  </p>
                  <button
                    @click="handleLogin"
                    class="btn-execute-checkout"
                    :disabled="authLoading"
                  >
                    {{ authLoading ? "SIGNING IN..." : "Sign In" }}
                  </button>
                </div>

                <div v-if="authTab === 'signup'" class="auth-form-body">
                  <div class="auth-field">
                    <label class="form-label-title">USERNAME</label>
                    <input
                      type="text"
                      v-model="signupName"
                      placeholder="Enter your name"
                      class="form-input-field auth-input-field"
                    />
                  </div>
                  <div class="auth-field">
                    <label class="form-label-title">EMAIL ADDRESS</label>
                    <input
                      type="email"
                      v-model="signupEmail"
                      placeholder="name@company.com"
                      class="form-input-field auth-input-field"
                    />
                  </div>
                  <div class="auth-field">
                    <label class="form-label-title"
                      >CONFIRM EMAIL ADDRESS</label
                    >
                    <input
                      type="email"
                      v-model="signupEmailConfirm"
                      placeholder="name@company.com"
                      class="form-input-field auth-input-field"
                    />
                  </div>
                  <div class="auth-field">
                    <label class="form-label-title">PASSWORD</label>
                    <input
                      type="password"
                      v-model="signupPassword"
                      placeholder="••••••••"
                      class="form-input-field auth-input-field"
                    />
                  </div>
                  <div class="auth-field">
                    <label class="form-label-title">CONFIRM PASSWORD</label>
                    <input
                      type="password"
                      v-model="signupPasswordConfirm"
                      placeholder="••••••••"
                      class="form-input-field auth-input-field"
                    />
                  </div>
                  <div class="auth-field">
                    <label class="auth-checkbox-label">
                      <input
                        type="checkbox"
                        v-model="acceptTerms"
                        class="auth-native-checkbox"
                      />
                      I accept the
                      <a href="/terms" class="auth-link-forgot ms-1"
                        >Terms of Service</a
                      >
                    </label>
                  </div>
                  <p v-if="authError" class="promo-error-message mb-0">
                    {{ authError }}
                  </p>
                  <button
                    @click="handleSignup"
                    class="btn-execute-checkout"
                    :disabled="authLoading"
                  >
                    {{ authLoading ? "REGISTERING..." : "Register" }}
                  </button>
                </div>
              </div>
            </template>
            <template v-if="isAuthenticated">
              <div v-if="cartItem" class="checkout-modular-card">
                <div class="cart-item-flex-container">
                  <div class="cart-item-details-group">
                    <div class="product-thumbnail-container">
                      <img
                        :src="cartItem.image"
                        :alt="cartItem.name"
                        class="product-internal-img"
                      />
                    </div>
                    <div class="product-info-text-block">
                      <h4 class="product-core-title">{{ cartItem.name }}</h4>
                      <p
                        class="product-sub-category text-uppercase tracking-wider"
                      >
                        {{ cartItem.state }} • {{ cartItem.category }}
                      </p>
                    </div>
                  </div>
                  <div class="cart-item-pricing-action-group">
                    <span class="product-raw-price"
                      >${{ parseFloat(cartItem.price).toFixed(2) }}</span
                    >
                    <button @click="clearCartItem" class="btn-remove-manifest">
                      <i class="bi bi-trash3 me-1"></i> Remove
                    </button>
                  </div>
                </div>
              </div>

              <div v-else class="checkout-modular-card text-center py-5">
                <i class="bi bi-cart-x empty-icon-state d-block mb-3"></i>
                <h4 class="product-core-title mb-2">
                  Your checkout cart is empty
                </h4>
                <p class="product-sub-category mb-0">
                  Select an education bundle pathway execution context to
                  process payment details.
                </p>
              </div>

              <div class="checkout-modular-card">
                <label class="form-label-title mb-2">DISCOUNT CODE</label>
                <div class="promo-input-action-wrapper">
                  <div class="position-relative flex-grow-1 w-100">
                    <input
                      type="text"
                      v-model="promoInputCode"
                      placeholder="Enter code"
                      class="form-input-field text-uppercase"
                      :disabled="promoAppliedState || !cartItem"
                    />
                    <i
                      v-if="promoAppliedState"
                      class="bi bi-check-circle-fill promo-success-indicator"
                    ></i>
                  </div>
                  <button
                    @click="evaluatePromoTrigger"
                    class="btn-apply-action"
                    :class="{ 'btn-state-applied': promoAppliedState }"
                    :disabled="!promoInputCode.trim() || !cartItem"
                  >
                    {{ promoAppliedState ? "APPLIED" : "APPLY" }}
                  </button>
                </div>
                <div v-if="promoAppliedState" class="mt-2 text-success small d-flex align-items-center gap-1">
                  <i class="bi bi-tags-fill"></i> 10% coupon applied successfully!
                </div>
                <p
                  v-if="promoErrorFeedback"
                  class="promo-error-message mt-2 mb-0"
                >
                  {{ promoErrorFeedback }}
                </p>
              </div>
            </template>
          </div>
        </div>

        <div class="col-lg-5">
          <div class="checkout-modular-card target-sticky-ledger">
            <h3 class="order-summary-header mb-4">ORDER SUMMARY</h3>

            <div class="ledger-row d-flex justify-content-between mb-3">
              <span class="ledger-label">Subtotal</span>
              <span class="ledger-value"
                >${{ calculatedSubtotal.toFixed(2) }}</span
              >
            </div>

            <div
              v-if="aggregatedDiscountSum > 0"
              class="ledger-row d-flex justify-content-between mb-3 promo-green-highlight"
            >
              <span class="ledger-label text-success">Discount (10%)</span>
              <span class="ledger-value"
                >-${{ aggregatedDiscountSum.toFixed(2) }}</span
              >
            </div>

            <hr class="ledger-separator-line my-4" />

            <div
              class="total-aggregate-row d-flex justify-content-between align-items-center mb-4"
            >
              <span class="total-aggregate-label">Total</span>
              <span class="total-aggregate-value"
                >${{ calculatedFinalTotal.toFixed(2) }}</span
              >
            </div>

            <template v-if="isAuthenticated">
              <button
                @click="executePaymentGateway"
                class="btn-execute-checkout"
                :disabled="calculatedSubtotal === 0 || processingState"
              >
                <i class="bi bi-credit-card-2-front me-2"></i>
                {{
                  processingState
                    ? "PROCESSING TRANSACTION..."
                    : "PAY NOW WITH CARD"
                }}
              </button>
              <div class="secure-ssl-badge text-center mt-3">
                <i class="bi bi-lock-fill me-1"></i> Secure 256-bit SSL
                encryption
              </div>
            </template>

            <div v-else class="auth-pay-notice text-center">
              <i class="bi bi-lock-fill me-1"></i>
              Sign in to complete your purchase
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import { websiteData } from "~/data/states";

const route = useRoute();

// ─── ORIGINAL REFS ─────────────────────────────────────────────────────────────
const cartItem = ref(null);
const promoInputCode = ref("");
const promoAppliedState = ref(false);
const promoErrorFeedback = ref("");
const calculatedDiscountRate = ref(0.0);
const processingState = ref(false);

// ─── AUTH STATE ────────────────────────────────────────────────────────────────
const isAuthenticated = ref(false); // false = auth gate | true = checkout

const authTab = ref("login");
const authError = ref("");
const authLoading = ref(false);

// Login fields
const loginEmail = ref("");
const loginPassword = ref("");
const keepSignedIn = ref(false);

// Signup fields
const signupName = ref("");
const signupEmail = ref("");
const signupEmailConfirm = ref("");
const signupPassword = ref("");
const signupPasswordConfirm = ref("");
const acceptTerms = ref(false);

const handleLogin = async () => {
  authError.value = "";
  if (!loginEmail.value || !loginPassword.value) {
    authError.value = "Please enter your email and password.";
    return;
  }
  authLoading.value = true;
  try {
    await new Promise((r) => setTimeout(r, 1000)); // DEMO
    isAuthenticated.value = true;
  } catch (e) {
    authError.value = e?.message || "Login failed. Please check your credentials.";
  } finally {
    authLoading.value = false;
  }
};

const handleSignup = async () => {
  authError.value = "";
  if (!signupName.value || !signupEmail.value || !signupPassword.value) {
    authError.value = "Please fill in all required fields.";
    return;
  }
  if (signupEmail.value !== signupEmailConfirm.value) {
    authError.value = "Email addresses do not match.";
    return;
  }
  if (signupPassword.value !== signupPasswordConfirm.value) {
    authError.value = "Passwords do not match.";
    return;
  }
  if (!acceptTerms.value) {
    authError.value = "You must accept the Terms of Service.";
    return;
  }
  authLoading.value = true;
  try {
    await new Promise((r) => setTimeout(r, 1000)); // DEMO
    isAuthenticated.value = true;
  } catch (e) {
    authError.value = e?.message || "Registration failed. Please try again.";
  } finally {
    authLoading.value = false;
  }
};

// ─── UPDATED ONMOUNTED TRACKING IDENTIFIER HIERARCHY ───────────────────────────
const { contentData, washingtonContentData, oregonContentData } = websiteData;

onMounted(() => {
  const targetId = route.query.id ? String(route.query.id).trim() : null;
  const targetType = route.query.type ? String(route.query.type).toLowerCase().trim() : "";
  const targetState = route.query.state ? String(route.query.state).toLowerCase().trim() : "";
  const targetModule = route.query.module ? String(route.query.module).toLowerCase().trim() : "";

  if (!targetId) {
    console.error("Checkout validation crash: Missing target asset tracking ID parameter query.");
    return;
  }

  const lookupPool = [];

  const processAndFlatten = (packagesArray, individualCoursesArray, stateName, moduleName) => {
    if (packagesArray && Array.isArray(packagesArray)) {
      packagesArray.forEach((p) => {
        if (!p || (!p.id && !p.link)) return; // Ensure there is a traceable identifier
        lookupPool.push({
          id: p.id ? String(p.id).trim() : "",
          type: "package",
          state: String(stateName).toLowerCase(),
          module: String(moduleName).toLowerCase(),
          name: p.name || p.title || "Course Package Bundle",
          price: parseFloat(p.price || 0),
          category: `${moduleName.toUpperCase()} Package • ${p.hours || 0} Hrs`,
          image: p.image || "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400",
          link: p.link ? String(p.link).toLowerCase().trim() : "",
        });
      });
    }
    if (individualCoursesArray && Array.isArray(individualCoursesArray)) {
      individualCoursesArray.forEach((c) => {
        if (!c || (!c.id && !c.link)) return;
        lookupPool.push({
          id: c.id ? String(c.id).trim() : "",
          type: "course",
          state: String(stateName).toLowerCase(),
          module: String(moduleName).toLowerCase(),
          name: c.title || c.name || "Single Course Module",
          price: parseFloat(c.price || 0),
          category: `${moduleName.toUpperCase()} Single Course • ${c.hours || 0} Hrs`,
          image: c.image || "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400",
          link: c.link ? String(c.link).toLowerCase().trim() : "",
        });
      });
    }
  };

  // --- 1. Flatten Data Pool ---
  // Texas Data Sets
  processAndFlatten(contentData?.license?.packages, contentData?.license?.individualCourses?.courses, "texas", "license");
  processAndFlatten(contentData?.renewal?.packages, contentData?.renewal?.individualCourses?.courses, "texas", "renewal");
  processAndFlatten(contentData?.ce?.packages, contentData?.ce?.individualCourses?.courses, "texas", "ce");
  processAndFlatten(contentData?.broker?.packages, contentData?.broker?.individualCourses?.courses, "texas", "broker");

  // Washington Data Sets
  processAndFlatten(washingtonContentData?.license?.packages, washingtonContentData?.license?.individualCourses?.courses, "washington", "license");
  processAndFlatten(washingtonContentData?.renewal?.packages, washingtonContentData?.renewal?.individualCourses?.courses, "washington", "renewal");
  processAndFlatten(washingtonContentData?.ce?.packages, washingtonContentData?.ce?.individualCourses?.courses, "washington", "ce");
  processAndFlatten(washingtonContentData?.broker?.packages, washingtonContentData?.broker?.individualCourses?.courses, "washington", "broker");
  
  if (targetModule && washingtonContentData?.[targetModule]) {
    processAndFlatten(washingtonContentData[targetModule]?.packages, washingtonContentData[targetModule]?.individualCourses?.courses, "washington", targetModule);
  }
  processAndFlatten(washingtonContentData?.packages, washingtonContentData?.individualCourses?.courses, "washington", targetModule || "license");

  // Oregon Data Sets
  processAndFlatten(oregonContentData?.license?.packages, oregonContentData?.license?.individualCourses?.courses, "oregon", "license");
  processAndFlatten(oregonContentData?.renewal?.packages, oregonContentData?.renewal?.individualCourses?.courses, "oregon", "renewal");
  processAndFlatten(oregonContentData?.ce?.packages, oregonContentData?.ce?.individualCourses?.courses, "oregon", "ce");
  processAndFlatten(oregonContentData?.broker?.packages, oregonContentData?.broker?.individualCourses?.courses, "oregon", "broker");

  if (targetModule && oregonContentData?.[targetModule]) {
    processAndFlatten(oregonContentData[targetModule]?.packages, oregonContentData[targetModule]?.individualCourses?.courses, "oregon", targetModule);
  }

  // --- 2. Multi-Stage Direct ID Lookup Matching Hierarchy ---
  
  // Step A: Strict full matching (ID + State + Type + Module)
  let match = lookupPool.find(
    (item) =>
      item.id === targetId &&
      item.state === targetState &&
      (targetType ? item.type === targetType : true) &&
      (targetModule ? item.module === targetModule : true)
  );

  // Step B: Structural ID matching within the specific target state context
  if (!match && targetState) {
    match = lookupPool.find((item) => item.id === targetId && item.state === targetState);
  }

  // Step C: Global strict ID match regardless of location variations
  if (!match) {
    match = lookupPool.find((item) => item.id === targetId);
  }

  // Step D: Clean URL fallback string verification ONLY if absolute target ID is missing 
  if (!match && targetState) {
    match = lookupPool.find((item) => {
      if (!item.link) return false;
      const urlSlug = item.link.split("/").pop();
      return item.state === targetState && urlSlug === targetId;
    });
  }

  // --- 3. Execute State Assignment ---
  if (match) {
    cartItem.value = match;
  } else {
    console.error(`Checkout mapping failed entirely for parameters -> ID: ${targetId}, State: ${targetState}`);
  }
});

// ─── ORIGINAL COMPUTED + METHODS ──────────────────────────────────────────────
const calculatedSubtotal = computed(() =>
  cartItem.value ? cartItem.value.price : 0.0,
);
const aggregatedDiscountSum = computed(
  () => calculatedSubtotal.value * calculatedDiscountRate.value,
);
const calculatedFinalTotal = computed(
  () => calculatedSubtotal.value - aggregatedDiscountSum.value,
);

const evaluatePromoTrigger = () => {
  promoErrorFeedback.value = "";
  const sanitizedInput = promoInputCode.value.trim().toUpperCase();
  if (["TEXAS", "WASHINGTON", "OREGON"].includes(sanitizedInput)) {
    promoAppliedState.value = true;
    calculatedDiscountRate.value = 0.1;
  } else {
    promoErrorFeedback.value = "The coupon code entered is invalid or expired.";
  }
};

const clearCartItem = () => {
  cartItem.value = null;
};

const executePaymentGateway = () => {
  if (!cartItem.value) return;
  processingState.value = true;
  setTimeout(() => {
    processingState.value = false;
    alert("Transaction authorized and authenticated successfully!");
  }, 2500);
};
</script>

<style scoped>
/* ─── ORIGINAL STYLES ─────────────────────────────────────────────────────────── */
.checkout-page {
  background-color: var(--bg-secondary);
  font-family: var(--font-family);
  color: var(--new-text-primary);
}
.custom-checkout-padding {
  padding-top: clamp(24px, 5vw, 60px);
  padding-bottom: clamp(40px, 8vw, 80px);
}
.custom-header-margin {
  margin-bottom: clamp(20px, 4vw, 45px);
}
.checkout-main-title {
  font-size: clamp(var(--font-size-2xl), 6vw, var(--font-size-3xl));
  font-weight: 700;
  color: var(--new-text-primary);
  letter-spacing: -0.5px;
}
.checkout-sub-title {
  color: var(--new-text-secondary);
  font-size: var(--new-font-size-base);
  margin-top: 4px;
}
.checkout-modular-card {
  background-color: var(--card-bg);
  border: 1px solid var(--border-primary);
  border-radius: var(--border-radius-lg);
  padding: clamp(16px, 4vw, 24px);
}
.target-sticky-ledger {
  position: sticky;
  top: 30px;
  background: var(--bg-primary) !important;
}
.cart-item-flex-container {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--spacing-md);
}
.cart-item-details-group {
  display: flex;
  flex-direction: row;
  align-items: center;
  flex: 1;
  min-width: 200px;
  gap: var(--spacing-md);
}
.product-thumbnail-container {
  width: 56px;
  height: 56px;
  min-width: 56px;
  border-radius: var(--border-radius-md);
  overflow: hidden;
  border: 1px solid var(--border-primary);
}
.product-internal-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.product-info-text-block {
  flex: 1;
  min-width: 0;
}
.product-core-title {
  font-size: var(--font-size-md);
  font-weight: 600;
  color: var(--new-text-primary);
  margin-bottom: 2px;
  overflow-wrap: break-word;
  word-wrap: break-word;
}
.product-sub-category {
  color: var(--new-text-secondary);
  font-size: var(--font-size-sm);
  margin-bottom: 0;
}
.cart-item-pricing-action-group {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;
}
@media (max-width: 480px) {
  .cart-item-flex-container {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  .cart-item-details-group {
    min-width: 100%;
    align-items: flex-start;
  }
  .cart-item-pricing-action-group {
    flex-direction: row-reverse;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    border-top: 1px dashed var(--border-primary);
    padding-top: 12px;
  }
  .btn-remove-manifest {
    margin-top: 0 !important;
  }
}
.product-raw-price {
  font-size: var(--font-size-lg);
  font-weight: 700;
  color: var(--new-text-primary);
  display: block;
}
.btn-remove-manifest {
  background: none;
  border: none;
  color: var(--color-danger, #ef4444);
  font-size: var(--font-size-sm);
  font-weight: 500;
  padding: 0;
  margin-top: 4px;
  transition: opacity var(--transition-fast);
}
.btn-remove-manifest:hover {
  opacity: 0.8;
}
.empty-icon-state {
  font-size: var(--font-size-3xl);
  color: var(--new-text-muted);
}
.form-label-title {
  color: var(--new-text-secondary);
  font-size: var(--font-size-xs);
  font-weight: 600;
  letter-spacing: 0.8px;
  display: block;
}
.promo-input-action-wrapper {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 12px;
  width: 100%;
}
@media (max-width: 380px) {
  .promo-input-action-wrapper {
    flex-direction: column;
    align-items: stretch;
  }
  .btn-apply-action {
    width: 100%;
    padding: 12px 24px !important;
  }
}
.form-input-field {
  width: 100%;
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-primary);
  border-radius: 999px;
  padding: 12px 20px;
  color: var(--new-text-primary);
  font-size: var(--new-font-size-base);
  transition: border-color var(--transition-fast);
}
.form-input-field:focus {
  outline: none;
  border-color: var(--new-color-primary);
}
.promo-success-indicator {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--new-color-success);
  font-size: var(--font-size-md);
}
.btn-apply-action {
  background-color: var(--new-color-primary);
  color: var(--text-inverse);
  border: none;
  font-weight: 700;
  font-size: var(--font-size-sm);
  letter-spacing: 0.5px;
  border-radius: 999px;
  padding: 12px 28px;
  white-space: nowrap;
  transition:
    opacity var(--transition-fast),
    transform var(--transition-fast);
}
.btn-apply-action:hover:not(:disabled) {
  opacity: 0.95;
}
.btn-apply-action:disabled {
  background-color: var(--bg-secondary);
  color: var(--new-text-muted);
  cursor: not-allowed;
}
.btn-apply-action.btn-state-applied {
  background-color: rgba(46, 204, 113, 0.1);
  border: 1px solid var(--new-color-success);
  color: var(--new-color-success);
  transform: none;
  cursor: default;
}
.promo-error-message {
  color: var(--color-danger, #ef4444);
  font-size: var(--font-size-sm);
}
.order-summary-header {
  font-size: var(--font-size-sm);
  font-weight: 700;
  letter-spacing: 0.8px;
  color: var(--new-text-primary);
}
.ledger-row {
  font-size: var(--font-size-md);
}
.ledger-label {
  color: var(--new-text-secondary);
}
.ledger-value {
  color: var(--new-text-primary);
  font-weight: 500;
}
.promo-green-highlight .ledger-label,
.promo-green-highlight .ledger-value {
  color: var(--new-color-success) !important;
}
.ledger-separator-line {
  border-top: 1px solid var(--border-primary);
  opacity: 1;
}
.total-aggregate-label {
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--new-text-primary);
}
.total-aggregate-value {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  color: var(--new-text-primary);
}
.btn-execute-checkout {
  width: 100%;
  background: var(--primary-gradient);
  color: #ffffff;
  border: none;
  border-radius: 999px;
  padding: 12px 24px;
  font-size: var(--font-size-md);
  font-weight: 700;
  letter-spacing: 0.5px;
  transition:
    transform var(--transition-fast),
    box-shadow var(--transition-fast),
    opacity var(--transition-fast);
  box-shadow: 0 4px 20px rgba(46, 204, 113, 0.15);
}
.btn-execute-checkout:hover:not(:disabled) {
  transform: translateY(-1px);
  opacity: 0.95;
}
.btn-execute-checkout:disabled {
  background: var(--bg-secondary) !important;
  color: var(--new-text-muted);
  box-shadow: none;
  cursor: not-allowed;
  transform: none;
}
.secure-ssl-badge {
  font-size: var(--font-size-xs);
  color: var(--new-text-muted);
}

/* ─── AUTH GATE STYLES ────────────────────────────────────────────────────────── */

/* Card 1 — Sign in header */
.auth-gate-header {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}
.auth-gate-icon {
  width: 44px;
  height: 44px;
  min-width: 44px;
  border-radius: 50%;
  background: rgba(180, 30, 30, 0.22);
  border: 1.5px solid rgba(239, 68, 68, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ef4444;
  font-size: 17px;
}
.auth-gate-title {
  font-size: 20px;
  font-weight: 700;
  color: var(--new-text-primary);
  margin: 0 0 6px;
  line-height: 1.3;
}
.auth-gate-desc {
  font-size: var(--font-size-sm);
  color: var(--new-text-secondary);
  margin: 0;
  line-height: 1.6;
}

/* Card 2 — Tab toggle */
.auth-tab-card {
  display: flex !important;
  align-items: stretch !important;
  padding: 14px !important;
  overflow: hidden;
  gap: 10px;
  background: var(--bg-primary);
  border-radius: 16px;
}
.auth-tab-btn {
  flex: 1;
  background: transparent;
  border: none;
  padding: 12px 16px;
  font-size: var(--font-size-md);
  font-weight: 700;
  color: var(--new-text-secondary);
  cursor: pointer;
  transition:
    background var(--transition-fast),
    color var(--transition-fast);
  letter-spacing: 0.1px;
  border-radius: 60px;
}
.auth-tab-btn:hover {
  color: var(--new-text-primary);
}
.auth-tab-active {
  color: var(--new-text-primary) !important;
  background: var(--bg-secondary);
}
.auth-tab-divider {
  width: 1px;
  background: var(--border-primary);
  align-self: stretch;
  flex-shrink: 0;
}

/* Card 3 — Form */
.auth-form-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.auth-field {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.auth-input-field {
  border-radius: 10px !important;
}
.auth-input-field:focus {
  outline: none;
  border-color: var(--new-color-primary);
}
.auth-link-forgot {
  color: #5b8dee;
  text-decoration: none;
  font-size: var(--font-size-sm);
  font-weight: 500;
}
.auth-link-forgot:hover {
  text-decoration: underline;
}
.auth-checkbox-label {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: var(--font-size-sm);
  color: var(--new-text-secondary);
  cursor: pointer;
  user-select: none;
}
.auth-native-checkbox {
  width: 16px;
  height: 16px;
  cursor: pointer;
  accent-color: var(--new-color-primary);
  flex-shrink: 0;
}



/* ─── PAY NOTICE (not logged in) ─────────────────────────────────────────────── */
.auth-pay-notice {
  font-size: var(--font-size-sm);
  color: var(--new-text-muted);
  padding: 14px 0 4px;
  border-top: 1px solid var(--border-primary);
}
</style>
