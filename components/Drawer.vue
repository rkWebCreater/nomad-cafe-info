<!-- ヘッダー＆ドロワーメニューのコンポーネント -->
<template>
  <div class="site-header-wrapper">
    <!-- 固定ヘッダー分のレイアウト余白 -->
    <div class="header-spacer" aria-hidden="true"></div>

    <!-- 固定ヘッダーバー（PCはスクロール中非表示・停止時に出現 / スマホは常時表示） -->
    <header class="site-header" :class="{ 'is-hidden-on-scroll': isHeaderHiddenOnPc }">
      <div class="header-inner">
        <NuxtLink to="/" class="header-brand" aria-label="Nomad Cafe Info トップページへ" @click="closeMenu(false)">
          <img
            src="/images/Logo/nomad_cafe_info.webp"
            alt="Nomad Cafe Info"
            width="140"
            height="31"
            class="header-logo"
          />
        </NuxtLink>

        <!-- PCナビゲーション -->
        <nav class="pc-nav" aria-label="メインナビゲーション">
          <ul class="pc-nav-list">
            <li v-for="item in headerNavItems" :key="item.id">
              <NuxtLink :to="item.path" class="pc-nav-link">
                {{ item.name }}
              </NuxtLink>
            </li>
          </ul>
          <NuxtLink to="/#partner-about" class="partner-pill-link">
            運営・掲載について
          </NuxtLink>
        </nav>

        <!-- ハンバーガーボタン（トリガー） -->
        <button
          id="menu-trigger"
          ref="menuTriggerRef"
          type="button"
          :class="{ 'is-active': isOpen }"
          :aria-expanded="isOpen"
          aria-controls="drawer-menu"
          :aria-label="isOpen ? 'メニューを閉じる' : 'メニューを開く'"
          @click="toggleMenu"
        >
          <span></span>
          <span></span>
        </button>
      </div>
    </header>

    <!-- ドロワーメニュー本体（HTML標準 <dialog> + Top Layer + closedby="any"） -->
    <dialog
      id="drawer-menu"
      ref="drawerMenuRef"
      class="drawer-menu"
      closedby="any"
      aria-label="サイトメニュー"
      @close="handleDialogClose"
      @click="handleDialogBackdropClick"
    >
      <button
        type="button"
        class="drawer-close-btn"
        aria-label="メニューを閉じる"
        autofocus
        @click="closeMenu(true)"
      >
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
      </button>

      <nav class="drawer-nav" aria-label="ドロワーナビゲーション">
        <div class="tag-section">
          <TagSection class="tagConpo" @applied="closeMenu(false)" />
        </div>

        <ul class="drawer-links">
          <li v-for="item in menuItem" :key="item.id">
            <NuxtLink :to="item.path" class="menu_text_color" @click="closeMenu(false)">
              {{ item.name }}
            </NuxtLink>
          </li>
        </ul>

        <!-- 運営会社・マーケティング支援への導線カード -->
        <div class="drawer-company-card">
          <p class="drawer-company-label">OPERATED BY</p>
          <p class="drawer-company-name">M×D Marketing &amp; Design</p>
          <p class="drawer-company-desc">
            掲載カフェの集客・Webマーケティングを支援しています。
          </p>
          <NuxtLink to="/company" class="drawer-company-btn" @click="closeMenu(false)">
            運営会社・支援内容を見る →
          </NuxtLink>
        </div>
      </nav>
    </dialog>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const isOpen = ref(false)
const isDesktop = ref(false)
const isScrolling = ref(false)

const menuTriggerRef = ref<HTMLButtonElement | null>(null) 
const drawerMenuRef = ref<HTMLDialogElement | null>(null)

let scrollStopTimer: ReturnType<typeof setTimeout> | null = null
let hashScrollTimer: ReturnType<typeof setTimeout> | null = null
let lastScrollY = 0
let desktopMediaQuery: MediaQueryList | null = null

const isHeaderHiddenOnPc = computed(
  () => isDesktop.value && isScrolling.value && !isOpen.value
)

const openMenu = () => {
  const dialog = drawerMenuRef.value
  if (!dialog || dialog.open) return
  dialog.showModal()
  isOpen.value = true
}

const closeMenu = (restoreFocus = true) => {
  const dialog = drawerMenuRef.value
  if (dialog?.open) {
    dialog.close()
  }
  isOpen.value = false

  // リンク遷移で閉じた場合は、dialog.close() が自動復帰させたヘッダー内フォーカスを外してスクロール隠蔽を有効化
  if (!restoreFocus && import.meta.client && document.activeElement === menuTriggerRef.value) {
    menuTriggerRef.value?.blur()
  }
}

const handleDialogClose = () => {
  isOpen.value = false
}

// closedby="any" 未対応ブラウザ向けフォールバック（::backdrop 領域クリックで閉じる）
const handleDialogBackdropClick = (event: MouseEvent) => {
  const dialog = drawerMenuRef.value
  if (!dialog || !dialog.open || event.target !== dialog) return
  if (event.clientX === 0 && event.clientY === 0) return

  const rect = dialog.getBoundingClientRect()
  const isOutside =
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom

  if (isOutside) {
    closeMenu(true)
  }
}

const toggleMenu = () => {
  if (isOpen.value) {
    closeMenu(true)
  } else {
    openMenu()
  }
}

const clearScrollTimer = () => {
  if (scrollStopTimer) {
    clearTimeout(scrollStopTimer)
    scrollStopTimer = null
  }
}

const handleDesktopMediaChange = (event: MediaQueryListEvent) => {
  isDesktop.value = event.matches
  if (!isDesktop.value) {
    clearScrollTimer()
    isScrolling.value = false
  }
}

const handleScroll = () => {
  if (!isDesktop.value || isOpen.value) return

  const currentY = window.scrollY
  if (Math.abs(currentY - lastScrollY) < 2) return
  lastScrollY = currentY

  // スクロール中はヘッダーを隠す
  isScrolling.value = true
  clearScrollTimer()

  // スクロール動作が止まったタイミングでヘッダーを再出現させる
  scrollStopTimer = setTimeout(() => {
    isScrolling.value = false
    scrollStopTimer = null
  }, 240)
}

const headerNavItems = [
  { id: 1, name: '営業中のカフェ', path: '/#nowOpenCafe' },
  { id: 2, name: 'エリア', path: '/#cafeArea' },
  { id: 3, name: 'タグ', path: '/#cafeTag' },
  { id: 4, name: 'おすすめ', path: '/#new-reco-cafe' },
]

const menuItem = [
  { id: 1, name: 'トップページ', path: '/' },
  { id: 2, name: '営業中のカフェ', path: '/#nowOpenCafe' },
  { id: 3, name: 'エリアから探す', path: '/#cafeArea' },
  { id: 4, name: '今日のおすすめカフェ', path: '/#new-reco-cafe' },
  { id: 5, name: '運営・掲載について', path: '/#partner-about' },
]

const scrollToTarget = (targetId: string) => {
  if (!targetId) return

  if (import.meta.client) {
    const targetElement = document.getElementById(targetId)
    if (targetElement) {
      const headerHeight = 88
      const targetPosition =
        targetElement.getBoundingClientRect().top + window.scrollY - headerHeight

      window.scrollTo({
        top: Math.max(0, targetPosition),
        behavior: 'smooth',
      })
    }
  }
}

const clearHashScrollTimer = () => {
  if (hashScrollTimer) {
    clearTimeout(hashScrollTimer)
    hashScrollTimer = null
  }
}

const checkAndScroll = () => {
  clearHashScrollTimer()
  const hash = route.hash
  if (hash) {
    const targetId = hash.replace('#', '')
    hashScrollTimer = setTimeout(() => {
      scrollToTarget(targetId)
      hashScrollTimer = null
    }, 100)
  }
}

onMounted(() => {
  checkAndScroll()
  lastScrollY = window.scrollY
  desktopMediaQuery = window.matchMedia('(min-width: 769px)')
  isDesktop.value = desktopMediaQuery.matches
  desktopMediaQuery.addEventListener('change', handleDesktopMediaChange)
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  clearScrollTimer()
  clearHashScrollTimer()
  desktopMediaQuery?.removeEventListener('change', handleDesktopMediaChange)
  window.removeEventListener('scroll', handleScroll)
})

watch(
  () => route.hash,
  () => {
    checkAndScroll()
  }
)

watch(
  () => route.fullPath,
  () => {
    closeMenu(false)
  }
)
</script>

<style scoped>
/* ===================================================
   固定ヘッダーバー
=================================================== */
.header-spacer {
  height: 70px;
}

.site-header {
  position: fixed;
  top: 10px;
  left: 0;
  width: 100%;
  height: 60px;
  z-index: 11;
  background: rgb(255, 252, 248);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(214, 191, 167, 0.45);
  border-radius: 30px;
}

.header-inner {
  max-width: 1200px;
  height: 100%;
  margin: 0 auto;
  padding: 0 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.header-brand {
  display: inline-flex;
  align-items: center;
  text-decoration: none;
  flex-shrink: 0;
}

.header-logo {
  width: 122px;
  height: auto;
  display: block;
}

.pc-nav {
  display: none;
}

@media (min-width: 769px) {
  .header-spacer {
    height: 78px;
  }

  .site-header {
    height: 68px;
    transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.24s ease;
    will-change: transform, opacity;
    border-radius: 50px;
    border: 1px solid rgba(0, 0, 0, 0.1);
  }

  /* PC表示のみ：スクロール中は非表示（top: 10px 分も含めて画面外へ完全に退避）、スクロール停止時のみ出現 */
  .site-header.is-hidden-on-scroll:not(:focus-within) {
    transform: translateY(calc(-100% - 16px));
    opacity: 0;
    pointer-events: none;
  }

  @media (prefers-reduced-motion: reduce) {
    .site-header {
      transition: opacity 0.15s ease;
    }

    .site-header.is-hidden-on-scroll:not(:focus-within) {
      transform: none;
    }
  }

  .header-inner {
    padding: 0 28px;
  }

  .header-logo {
    width: 146px;
  }

  .pc-nav {
    display: flex;
    align-items: center;
    gap: 24px;
    margin-left: auto;
  }

  .pc-nav-list {
    list-style: none;
    display: flex;
    align-items: center;
    gap: 22px;
    margin: 0;
    padding: 0;
  }

  .pc-nav-link {
    font-size: 0.85rem;
    font-weight: 500;
    color: var(--color-text);
    text-decoration: none;
    letter-spacing: 0.04em;
    transition: color 0.2s ease;
  }

  .pc-nav-link:hover {
    color: #9e6b2b;
  }

  .partner-pill-link {
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--color-text);
    padding: 7px 14px;
    border-radius: 999px;
    text-decoration: none;
    letter-spacing: 0.03em;
    transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
  }

  .partner-pill-link:hover {
    background: #3e2b24;
    border-color: #3e2b24;
    color: #fffaf2;
  }
}

/* ===================================================
   ハンバーガーボタン
=================================================== */
#menu-trigger {
  width: 38px;
  height: 38px;
  position: relative;
  background: #3e2b24;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

#menu-trigger:hover {
  background: #553b2f;
}

#menu-trigger:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

#menu-trigger span {
  display: block;
  width: 18px;
  height: 2px;
  border-radius: 2px;
  background: #ffffff;
  transition: transform 0.3s ease, opacity 0.3s ease;
}

#menu-trigger.is-active span:nth-child(1) {
  transform: translateY(4px) rotate(45deg);
}

#menu-trigger.is-active span:nth-child(2) {
  transform: translateY(-4px) rotate(-45deg);
}

/* ===================================================
   ドロワーメニュー本体（ネイティブ <dialog> + @starting-style）
=================================================== */
.drawer-menu {
  position: fixed;
  inset: 0 0 0 auto;
  margin: 0;
  width: min(310px, 86vw);
  max-width: none;
  height: 100dvh;
  max-height: none;
  border: none;
  background: var(--color-base);
  color: var(--color-text);
  box-shadow: -8px 0 32px rgba(42, 26, 17, 0.16);
  padding: 80px 22px 28px;
  box-sizing: border-box;
  overflow-y: auto;
  overscroll-behavior: contain;
  transform: translateX(100%);
  transition:
    transform 0.36s cubic-bezier(0.16, 1, 0.3, 1),
    overlay 0.36s cubic-bezier(0.16, 1, 0.3, 1) allow-discrete,
    display 0.36s cubic-bezier(0.16, 1, 0.3, 1) allow-discrete;
}

.drawer-menu[open] {
  transform: translateX(0);
}

@starting-style {
  .drawer-menu[open] {
    transform: translateX(100%);
  }
}

.drawer-menu::backdrop {
  background: rgba(34, 21, 14, 0);
  -webkit-backdrop-filter: blur(0px);
  backdrop-filter: blur(0px);
  overflow: hidden;
  overscroll-behavior: contain;
  transition:
    background-color 0.28s ease,
    backdrop-filter 0.28s ease,
    -webkit-backdrop-filter 0.28s ease,
    overlay 0.28s ease allow-discrete,
    display 0.28s ease allow-discrete;
}

.drawer-menu[open]::backdrop {
  background: rgba(34, 21, 14, 0.42);
  -webkit-backdrop-filter: blur(2px);
  backdrop-filter: blur(2px);
}

@starting-style {
  .drawer-menu[open]::backdrop {
    background: rgba(34, 21, 14, 0);
    -webkit-backdrop-filter: blur(0px);
    backdrop-filter: blur(0px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .drawer-menu,
  .drawer-menu::backdrop {
    transition: none;
  }
}

.drawer-close-btn {
  position: absolute;
  top: 18px;
  right: 18px;
  width: 38px;
  height: 38px;
  background: #3e2b24;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s ease;
}

.drawer-close-btn:hover {
  background: #553b2f;
}

.drawer-close-btn:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.drawer-close-btn span {
  position: absolute;
  width: 18px;
  height: 2px;
  border-radius: 2px;
  background: #ffffff;
}

.drawer-close-btn span:nth-child(1) {
  transform: rotate(45deg);
}

.drawer-close-btn span:nth-child(2) {
  transform: rotate(-45deg);
}

.drawer-nav {
  text-align: center;
}

.drawer-nav .tag-section {
  width: 100%;
  height: auto;
  font-size: 14px;
}

/* Drawer内のTagSectionだけをコンパクトに調整 */
.drawer-nav .tag-section .tagConpo {
  padding: 0;
  margin-bottom: 24px;
}

.drawer-nav .tag-section .tagConpo :deep(.tag-eyebrow),
.drawer-nav .tag-section .tagConpo :deep(.tag-desc) {
  display: none;
}

.drawer-nav .tag-section .tagConpo :deep(.section-ttl) {
  font-size: 16px;
  margin-bottom: 12px;
}

.drawer-nav .tag-section .tagConpo :deep(.tag-list) {
  gap: 8px;
}

.drawer-nav .tag-section .tagConpo :deep(.tag-btn) {
  padding: 6px 11px;
  font-size: 12px;
}

.drawer-nav .tag-section .tagConpo :deep(.btns) {
  margin-top: 14px;
  gap: 8px;
}

.drawer-nav .tag-section .tagConpo :deep(.btn) {
  padding: 8px 14px;
  font-size: 12px;
}

.drawer-links {
  list-style: none;
  padding: 0;
  margin: 0;
}

.drawer-links li {
  margin-bottom: 4px;
}

.drawer-links a {
  display: block;
  color: var(--color-text);
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  padding: 11px 0;
  border-bottom: 1px solid rgba(214, 191, 167, 0.45);
  transition: color 0.2s ease;
}

.drawer-links a:hover {
  color: #9e6b2b;
}

/* ドロワー内の運営会社カード */
.drawer-company-card {
  margin-top: 24px;
  padding: 16px;
  border-radius: 14px;
  background: #3e2b24;
  color: #f5efe5;
  text-align: left;
}

.drawer-company-label {
  font-size: 0.65rem;
  letter-spacing: 0.14em;
  color: var(--color-accent);
  margin: 0 0 4px;
  font-weight: 700;
}

.drawer-company-name {
  font-size: 0.9rem;
  font-weight: 700;
  margin: 0 0 6px;
  color: #fffaf2;
}

.drawer-company-desc {
  font-size: 0.75rem;
  line-height: 1.55;
  color: rgba(245, 239, 229, 0.84);
  margin: 0 0 12px;
}

.drawer-company-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 9px 12px;
  border-radius: 999px;
  background: var(--color-accent);
  color: #2b1d17;
  font-size: 0.78rem;
  font-weight: 700;
  text-decoration: none;
  transition: opacity 0.2s ease;
}

.drawer-company-btn:hover {
  opacity: 0.9;
}
</style>
