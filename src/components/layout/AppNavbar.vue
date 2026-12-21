<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { Github, Linkedin, Mail, Menu, X } from 'lucide-vue-next'
import { useSectionNavigation } from '@/composables/useSectionNavigation'
import BaseContainer from '@/components/BaseContainer.vue'
import { siteConfig } from '@/data/site'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Proyek', href: '#proyek' },
  { label: 'Pengalaman', href: '#pengalaman' },
  { label: 'Tentang Saya', href: '#tentang-saya' },
  { label: 'Sertifikasi', href: '#sertifikasi' },
  { label: 'Kontak', href: '#kontak' },
]

const socialLinks = [
  {
    name: 'GitHub',
    href: siteConfig.githubUrl,
    icon: Github,
  },
  {
    name: 'LinkedIn',
    href: siteConfig.linkedinUrl,
    icon: Linkedin,
  },
  {
    name: 'Email',
    href: `mailto:${siteConfig.email}`,
    icon: Mail,
  },
]

const { activeHash, createSectionHref, navigateToSection } = useSectionNavigation(
  navItems.map((item) => item.href)
)

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)
const scrollProgress = ref(0)
let scrollFrameId = 0

const updateScrollState = () => {
  const scrollY = window.scrollY
  isScrolled.value = scrollY > 20
  const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0)
  scrollProgress.value = maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0
}

const handleScroll = () => {
  if (scrollFrameId) {
    return
  }
  scrollFrameId = window.requestAnimationFrame(() => {
    scrollFrameId = 0
    updateScrollState()
  })
}

const handleMobileNavigate = (href) => {
  isMobileMenuOpen.value = false
  navigateToSection(href)
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  // Initial check in case page is refreshed while scrolled down
  handleScroll()
})

onUnmounted(() => {
  if (scrollFrameId) {
    window.cancelAnimationFrame(scrollFrameId)
  }
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header
    data-site-header
    class="sticky top-0 z-40 border-b transition-[background-color,border-color] duration-200"
    :class="
      isScrolled
        ? 'border-border bg-canvas/95 backdrop-blur-md'
        : 'border-transparent bg-transparent'
    "
  >
    <BaseContainer class="py-3">
      <div class="flex items-center justify-between gap-4">
        <!-- Brand -->
        <div class="flex items-center">
          <a
            href="#home"
            class="font-display text-base font-semibold tracking-tight text-textPrimary transition-colors duration-200 hover:text-accent"
            @click.prevent="navigateToSection('#home')"
          >
            Alvito D.P.
          </a>
        </div>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center justify-center">
          <ul class="flex items-center gap-6 text-sm">
            <li v-for="item in navItems" :key="item.label">
              <a
                :href="createSectionHref(item.href)"
                :aria-current="activeHash === item.href ? 'page' : undefined"
                class="navbar-link inline-flex items-center py-1 font-medium transition-colors duration-200 ease-in-out"
                :class="
                  activeHash === item.href
                    ? 'navbar-link-active text-textPrimary'
                    : 'navbar-link-idle text-textSecondary hover:text-textPrimary'
                "
                @click.prevent="navigateToSection(item.href)"
              >
                {{ item.label }}
              </a>
            </li>
          </ul>
        </nav>

        <!-- Right Side: Status + Social (Desktop) & Menu toggle (Mobile) -->
        <div class="flex items-center gap-3">
          <a
            href="#kontak"
            class="hidden items-center gap-2 text-xs font-medium text-accent transition-colors duration-200 hover:text-accent-hover sm:inline-flex"
            @click.prevent="navigateToSection('#kontak')"
          >
            <span class="inline-block h-1.5 w-1.5 rounded-full bg-accent"></span>
            Terbuka untuk proyek
          </a>

          <!-- Minimal Vertical Divider on Desktop -->
          <div class="hidden h-3.5 w-px bg-border sm:block"></div>

          <!-- Desktop Social Icons -->
          <div class="hidden items-center gap-1.5 sm:flex">
            <a
              v-for="item in socialLinks"
              :key="item.name"
              :href="item.href"
              :aria-label="item.name"
              :title="item.name"
              :target="item.href.startsWith('mailto:') ? undefined : '_blank'"
              :rel="item.href.startsWith('mailto:') ? undefined : 'noreferrer'"
              class="inline-flex h-8 w-8 items-center justify-center rounded-sm text-textSecondary transition-colors duration-200 hover:bg-secondaryBg hover:text-accent"
            >
              <component :is="item.icon" class="h-4 w-4" :stroke-width="1.5" />
            </a>
          </div>

          <!-- Mobile Menu Toggle -->
          <button
            type="button"
            class="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border bg-surface text-textPrimary transition-colors duration-200 hover:border-accent md:hidden"
            :aria-expanded="isMobileMenuOpen"
            aria-label="Buka menu navigasi"
            @click="isMobileMenuOpen = !isMobileMenuOpen"
          >
            <Transition name="menu-icon" mode="out-in">
              <X v-if="isMobileMenuOpen" key="close" class="h-5 w-5" :stroke-width="1.5" />
              <Menu v-else key="open" class="h-5 w-5" :stroke-width="1.5" />
            </Transition>
          </button>
        </div>
      </div>

      <!-- Mobile Dropdown Menu (with smooth entrance animation) -->
      <Transition name="mobile-nav">
        <nav
          v-if="isMobileMenuOpen"
          class="mobile-nav mt-3 rounded-sm border border-border bg-surface p-2 md:hidden"
          aria-label="Navigasi seluler"
        >
          <ul class="flex flex-col">
            <li
              v-for="(item, index) in navItems"
              :key="item.label"
              class="mobile-nav__item"
              :style="{ '--item-delay': `${index * 30}ms` }"
            >
              <a
                :href="createSectionHref(item.href)"
                :aria-current="activeHash === item.href ? 'page' : undefined"
                class="flex min-h-[44px] items-center rounded-sm px-3 text-sm font-medium transition-colors duration-200"
                :class="
                  activeHash === item.href
                    ? 'bg-secondaryBg text-accent'
                    : 'text-textPrimary hover:bg-canvas'
                "
                @click.prevent="handleMobileNavigate(item.href)"
              >
                {{ item.label }}
              </a>
            </li>
          </ul>

          <div class="mt-2 flex items-center justify-between border-t border-border px-3 pt-2.5">
            <span class="inline-flex items-center gap-2 text-xs font-medium text-accent">
              <span class="h-1.5 w-1.5 rounded-full bg-accent"></span>
              Terbuka untuk proyek
            </span>
            <div class="flex items-center gap-1">
              <a
                v-for="item in socialLinks"
                :key="item.name"
                :href="item.href"
                :aria-label="item.name"
                :target="item.href.startsWith('mailto:') ? undefined : '_blank'"
                :rel="item.href.startsWith('mailto:') ? undefined : 'noreferrer'"
                class="inline-flex h-9 w-9 items-center justify-center rounded-sm text-textSecondary hover:bg-canvas hover:text-accent"
              >
                <component :is="item.icon" class="h-4 w-4" :stroke-width="1.5" />
              </a>
            </div>
          </div>
        </nav>
      </Transition>
    </BaseContainer>

    <!-- Subtle reading progress hairline -->
    <div
      v-show="isScrolled"
      aria-hidden="true"
      class="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-transparent"
    >
      <div
        class="h-full origin-left bg-accent/80 will-change-transform"
        :style="{ transform: `scaleX(${scrollProgress})` }"
      />
    </div>
  </header>
</template>

<style scoped>
.navbar-link {
  position: relative;
  font-family: var(--font-family-sans);
}

.navbar-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 1px;
  background-color: var(--color-accent);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.25s ease;
}

.navbar-link:hover::after {
  transform: scaleX(1);
  transform-origin: left;
}

.navbar-link-active {
  color: var(--color-text-primary) !important;
}

.navbar-link-active::after {
  transform: scaleX(1);
  background-color: var(--color-accent);
}

.menu-icon-enter-active,
.menu-icon-leave-active {
  transition:
    opacity 120ms ease,
    transform 160ms cubic-bezier(0.22, 1, 0.36, 1);
}

.menu-icon-enter-from,
.menu-icon-leave-to {
  opacity: 0;
  transform: scale(0.8) rotate(-45deg);
}

.mobile-nav {
  transform-origin: top center;
}

.mobile-nav-enter-active {
  transition:
    opacity 220ms ease,
    transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
}

.mobile-nav-leave-active {
  transition:
    opacity 150ms ease,
    transform 160ms ease-in;
}

.mobile-nav-enter-from,
.mobile-nav-leave-to {
  opacity: 0;
  transform: translateY(-8px) scale(0.985);
}

.mobile-nav-enter-active .mobile-nav__item {
  transition:
    opacity 200ms ease var(--item-delay, 0ms),
    transform 220ms cubic-bezier(0.22, 1, 0.36, 1) var(--item-delay, 0ms);
}

.mobile-nav-enter-from .mobile-nav__item {
  opacity: 0;
  transform: translateY(-4px);
}

@media (prefers-reduced-motion: reduce) {
  .menu-icon-enter-active,
  .menu-icon-leave-active,
  .mobile-nav-enter-active,
  .mobile-nav-leave-active,
  .mobile-nav-enter-active .mobile-nav__item {
    transition: none !important;
    transform: none !important;
  }
}
</style>
