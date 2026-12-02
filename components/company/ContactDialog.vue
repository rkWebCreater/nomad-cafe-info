<script setup lang="ts">
import type { CompanyTranslation } from '~/constants/companyTranslations'

defineProps<{
  dialogText: CompanyTranslation['dialog']
}>()

const contactDialog = ref<HTMLDialogElement | null>(null)
const emailInput = ref<HTMLInputElement | null>(null)
const submitted = ref(false)
const formName = ref('')
const formEmail = ref('')
const formPhone = ref('')
const formCountry = ref('')
const formMessage = ref('')
const hasEmailError = ref(false)

const emailDomainPattern = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/

const open = () => {
  submitted.value = false
  hasEmailError.value = false
  contactDialog.value?.showModal()
}

const close = () => {
  contactDialog.value?.close()
}

const handleBackdropClick = (event: MouseEvent) => {
  const dialogEl = contactDialog.value
  if (!dialogEl || event.target !== dialogEl) return

  // キーボード操作（clientX/Y = 0）やダイアログ内側padding領域のクリックで誤って閉じないよう座標判定
  if (event.clientX === 0 && event.clientY === 0) return
  const rect = dialogEl.getBoundingClientRect()
  const isInsideDialogBox =
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom

  if (!isInsideDialogBox) {
    close()
  }
}

const handleEmailInput = () => {
  if (hasEmailError.value && emailDomainPattern.test(formEmail.value.trim())) {
    hasEmailError.value = false
  }
}

const handleSubmit = () => {
  if (!emailDomainPattern.test(formEmail.value.trim())) {
    hasEmailError.value = true
    emailInput.value?.focus()
    return
  }

  hasEmailError.value = false
  submitted.value = true
  formName.value = ''
  formEmail.value = ''
  formPhone.value = ''
  formCountry.value = ''
  formMessage.value = ''
}

defineExpose({ open, close })
</script>

<template>
  <dialog
    ref="contactDialog"
    class="contact-dialog"
    closedby="any"
    aria-labelledby="contact-dialog-title"
    @click="handleBackdropClick"
  >
    <div class="dialog-header">
      <h2 id="contact-dialog-title" class="dialog-title">{{ dialogText.title }}</h2>
      <button
        type="button"
        class="dialog-close"
        :aria-label="dialogText.closeLabel"
        @click="close"
      >
        ×
      </button>
    </div>

    <div v-if="submitted" class="dialog-complete" role="status" aria-live="polite">
      <p>{{ dialogText.completeLine1 }}<br />{{ dialogText.completeLine2 }}</p>
      <p class="dialog-note">{{ dialogText.completeNote }}</p>
      <button type="button" class="dialog-submit" @click="close">
        {{ dialogText.closeButton }}
      </button>
    </div>

    <form v-else class="dialog-form" @submit.prevent="handleSubmit">
      <p class="dialog-note">{{ dialogText.demoNote }}</p>

      <div class="form-field">
        <label for="contact-name">
          {{ dialogText.nameLabel }}
          <span class="badge-required" aria-hidden="true">{{ dialogText.requiredBadge }}</span>
        </label>
        <input
          id="contact-name"
          v-model="formName"
          type="text"
          autocomplete="name"
          required
        />
      </div>

      <div class="form-field">
        <label for="contact-email">
          {{ dialogText.emailLabel }}
          <span class="badge-required" aria-hidden="true">{{ dialogText.requiredBadge }}</span>
        </label>
        <input
          id="contact-email"
          ref="emailInput"
          v-model="formEmail"
          type="email"
          inputmode="email"
          autocomplete="email"
          :aria-invalid="hasEmailError ? 'true' : undefined"
          :aria-describedby="hasEmailError ? 'contact-email-error' : undefined"
          required
          @input="handleEmailInput"
        />
        <p
          v-if="hasEmailError"
          id="contact-email-error"
          class="field-error"
          role="alert"
        >
          {{ dialogText.emailError }}
        </p>
      </div>

      <div class="form-field">
        <label for="contact-phone">
          {{ dialogText.phoneLabel }}
          <span class="badge-optional">{{ dialogText.optionalBadge }}</span>
        </label>
        <input
          id="contact-phone"
          v-model="formPhone"
          type="tel"
          inputmode="tel"
          autocomplete="tel"
        />
      </div>

      <div class="form-field">
        <label for="contact-country">
          {{ dialogText.countryLabel }}
          <span class="badge-optional">{{ dialogText.optionalBadge }}</span>
        </label>
        <input
          id="contact-country"
          v-model="formCountry"
          type="text"
          autocomplete="country-name"
        />
      </div>

      <div class="form-field">
        <label for="contact-message">
          {{ dialogText.messageLabel }}
          <span class="badge-required" aria-hidden="true">{{ dialogText.requiredBadge }}</span>
        </label>
        <textarea
          id="contact-message"
          v-model="formMessage"
          rows="4"
          required
        ></textarea>
      </div>

      <button type="submit" class="dialog-submit">{{ dialogText.submitButton }}</button>
    </form>
  </dialog>
</template>

<style scoped>
.contact-dialog {
  width: min(92vw, 420px);
  border: none;
  border-radius: 12px;
  padding: 24px 20px;
  background-color: var(--bg-white);
  color: var(--text-main);
  font-family: inherit;
  overscroll-behavior: contain;
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.28);
}

.contact-dialog::backdrop {
  background-color: rgba(0, 0, 0, 0.55);
  overflow: hidden;
  overscroll-behavior: contain;
}

.contact-dialog :where(button, input, textarea):focus-visible {
  outline: 3px solid var(--brand-accent);
  outline-offset: 3px;
}

.dialog-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.dialog-title {
  font-family: inherit;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.06em;
  margin: 0;
}

.dialog-close {
  min-inline-size: 36px;
  min-block-size: 36px;
  border: none;
  border-radius: 50%;
  background: #f0f0f0;
  color: var(--text-main);
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
}

.dialog-close:hover {
  background: #e2e2e2;
}

.dialog-note {
  margin: 0 0 14px;
  font-size: 12px;
  color: #666666;
}

.dialog-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: left;
}

.form-field label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
}

.badge-required,
.badge-optional {
  font-size: 10px;
  font-weight: 700;
  line-height: 1;
  padding: 2px 6px;
  border-radius: 3px;
  letter-spacing: 0.04em;
}

.badge-required {
  background-color: var(--accent-red);
  color: #ffffff;
}

.badge-optional {
  background-color: #ececec;
  color: #666666;
}

.form-field input,
.form-field textarea {
  width: 100%;
  box-sizing: border-box;
  border: 1px solid #cccccc;
  border-radius: 6px;
  padding: 10px 12px;
  font-family: inherit;
  font-size: 15px;
  color: var(--text-main);
  background-color: #fafafa;
}

.form-field input[aria-invalid='true'] {
  border-color: var(--accent-red);
  background-color: #fff6f6;
}

.field-error {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
  color: var(--accent-red);
}

.dialog-submit {
  width: 100%;
  min-block-size: 46px;
  border: none;
  border-radius: 9999px;
  background-color: #111111;
  color: #ffffff;
  font-family: inherit;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.08em;
  cursor: pointer;
}

.dialog-submit:hover {
  background-color: #333333;
}

.dialog-complete {
  text-align: center;
  padding: 12px 0 4px;
}

.dialog-complete p {
  margin: 0 0 12px;
  font-size: 14px;
  line-height: 1.8;
}
</style>
