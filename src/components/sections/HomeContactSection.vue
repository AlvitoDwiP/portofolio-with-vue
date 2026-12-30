<script setup>
import { computed, reactive } from 'vue'
import { ArrowRight, ArrowUpRight } from 'lucide-vue-next'
import BaseContainer from '@/components/BaseContainer.vue'
import { siteConfig } from '@/data/site'

const form = reactive({
  name: '',
  email: '',
  message: '',
})

const errors = reactive({
  name: '',
  email: '',
  message: '',
})

const mailtoHref = computed(() => {
  const name = form.name.trim()
  const email = form.email.trim()
  const message = form.message.trim()
  const subject = encodeURIComponent(`Pesan dari Portofolio - ${name || 'Tanpa Nama'}`)
  const body = encodeURIComponent(
    `Nama: ${name || '-'}\nEmail: ${email || '-'}\n\nPesan:\n${message || '-'}`
  )

  return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`
})

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const validateForm = () => {
  errors.name = form.name.trim() ? '' : 'Nama belum diisi.'
  errors.email = emailPattern.test(form.email.trim()) ? '' : 'Gunakan alamat email yang valid.'
  errors.message = form.message.trim().length >= 10 ? '' : 'Tulis pesan minimal 10 karakter.'

  return !errors.name && !errors.email && !errors.message
}

const handleSubmit = () => {
  if (!validateForm()) {
    return
  }

  window.location.href = mailtoHref.value
}
</script>

<template>
  <section
    id="kontak"
    class="relative overflow-hidden bg-canvas py-12 md:py-16 lg:py-24 scroll-mt-24"
  >
    <BaseContainer class="[--container-width:80rem]">
      <!-- Section Header (Editorial) -->
      <div class="mb-8 border-t border-border pt-10 md:mb-12 md:pt-14"></div>

      <!-- Split Layout -->
      <div class="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
        <!-- Left Side: Heading & Direct Links -->
        <div class="space-y-6 lg:col-span-6 lg:space-y-8">
          <h2
            class="font-display text-3xl font-semibold leading-[1.08] tracking-tight text-textPrimary sm:text-5xl lg:text-6xl"
          >
            Mari diskusikan proyek atau peran Anda
          </h2>
          <p class="max-w-md text-sm leading-7 text-textSecondary sm:text-base">
            Hubungi saya untuk peran tetap, proyek freelance, kolaborasi riset data, atau diskusi
            teknis.
          </p>

          <div class="space-y-4 pt-2">
            <p class="text-xs font-medium text-textMuted">Saluran komunikasi</p>
            <ul class="space-y-3 text-sm font-medium text-textSecondary">
              <li>
                <a
                  :href="`mailto:${siteConfig.email}`"
                  class="social-link inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-accent"
                >
                  <span>{{ siteConfig.email }}</span>
                  <ArrowUpRight class="h-3.5 w-3.5" :stroke-width="1.5" />
                </a>
              </li>
              <li>
                <a
                  :href="siteConfig.linkedinUrl"
                  target="_blank"
                  rel="noreferrer"
                  class="social-link inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-accent"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight class="h-3.5 w-3.5" :stroke-width="1.5" />
                </a>
              </li>
              <li>
                <a
                  :href="siteConfig.githubUrl"
                  target="_blank"
                  rel="noreferrer"
                  class="social-link inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-accent"
                >
                  <span>GitHub</span>
                  <ArrowUpRight class="h-3.5 w-3.5" :stroke-width="1.5" />
                </a>
              </li>
            </ul>

            <div class="space-y-1 border-t border-border pt-4 text-xs text-textMuted">
              <p>Status: {{ siteConfig.availability }}</p>
              <p>Lokasi: {{ siteConfig.location }}</p>
            </div>
          </div>
        </div>

        <!-- Right Side: Contact Form -->
        <div class="rounded-sm border border-border bg-surface p-6 sm:p-8 lg:col-span-6">
          <div class="space-y-6">
            <div>
              <h3 class="font-display text-xl font-semibold text-textPrimary">Kirim pesan</h3>
              <p class="mt-1 text-sm text-textSecondary">
                Isi form di bawah untuk membuka draf email di aplikasi email Anda.
              </p>
            </div>

            <form class="space-y-5" novalidate @submit.prevent="handleSubmit">
              <div class="space-y-1.5">
                <label for="contact-name" class="block text-xs font-medium text-textPrimary"
                  >Nama</label
                >
                <input
                  id="contact-name"
                  v-model="form.name"
                  type="text"
                  name="name"
                  autocomplete="name"
                  class="contact-input"
                  :aria-invalid="Boolean(errors.name)"
                  :aria-describedby="errors.name ? 'contact-name-error' : undefined"
                  placeholder="Nama Anda"
                />
                <p
                  v-if="errors.name"
                  id="contact-name-error"
                  class="mt-1 text-xs font-medium text-accent"
                >
                  {{ errors.name }}
                </p>
              </div>

              <div class="space-y-1.5">
                <label for="contact-email" class="block text-xs font-medium text-textPrimary"
                  >Email</label
                >
                <input
                  id="contact-email"
                  v-model="form.email"
                  type="email"
                  name="email"
                  autocomplete="email"
                  class="contact-input"
                  :aria-invalid="Boolean(errors.email)"
                  :aria-describedby="errors.email ? 'contact-email-error' : undefined"
                  placeholder="nama@perusahaan.com"
                />
                <p
                  v-if="errors.email"
                  id="contact-email-error"
                  class="mt-1 text-xs font-medium text-accent"
                >
                  {{ errors.email }}
                </p>
              </div>

              <div class="space-y-1.5">
                <label for="contact-message" class="block text-xs font-medium text-textPrimary"
                  >Pesan</label
                >
                <textarea
                  id="contact-message"
                  v-model="form.message"
                  name="message"
                  rows="5"
                  class="contact-input min-h-[8rem] resize-y"
                  :aria-invalid="Boolean(errors.message)"
                  :aria-describedby="errors.message ? 'contact-message-error' : undefined"
                  placeholder="Tulis detail pesan Anda"
                />
                <p
                  v-if="errors.message"
                  id="contact-message-error"
                  class="mt-1 text-xs font-medium text-accent"
                >
                  {{ errors.message }}
                </p>
              </div>

              <div class="flex justify-end pt-2">
                <button
                  type="submit"
                  class="section-button-primary inline-flex w-auto items-center justify-center gap-2 rounded-sm px-5 py-2.5 text-sm font-medium active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span>Lanjutkan ke email</span>
                  <ArrowRight class="h-4 w-4" :stroke-width="1.5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </BaseContainer>
  </section>
</template>

<style scoped>
.social-link {
  position: relative;
  padding-bottom: 2px;
}

.social-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 1px;
  background-color: var(--color-accent);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 200ms ease;
}

.social-link:hover::after {
  transform: scaleX(1);
  transform-origin: left;
}

.contact-input {
  width: 100%;
  border: 1px solid var(--color-border-strong);
  border-radius: 4px;
  background-color: var(--color-surface-base);
  color: var(--color-text-primary);
  padding: 0.75rem 1rem;
  font-size: 0.875rem;
  transition:
    border-color 180ms ease,
    background-color 180ms ease,
    box-shadow 180ms ease;
}

.contact-input:focus-visible {
  outline: none;
  border-color: var(--color-text-primary);
  box-shadow: 0 0 0 2px rgb(var(--color-accent-rgb) / 0.16);
}
</style>
