<script setup lang="ts">
import { AREAS } from '~/constants/areas'
import { TAGS } from '~/constants/tags'
</script>

<template>
  <footer class="site-footer">
    <div class="footer-container">
      <!-- 1. ロゴ・ブランドエリア -->
      <div class="footer-item footer-brand">
        <NuxtLink to="/" class="inline-block">
          <img
            src="/images/Logo/nomad_cafe_info.webp"
            class="footer-logo"
            width="150"
            height="33"
            alt="nomad cafe info"
          />
        </NuxtLink>
        <p class="brand-desc">
          カフェで仕事や作業をして過ごしたい人のための、<br />
          厳選パートナーカフェ検索サイト。
        </p>
      </div>

      <!-- 2. カフェを探す -->
      <div class="footer-item">
        <p class="nav-title">カフェを探す</p>
        <ul class="nav-list">
          <li>
            <NuxtLink :to="{ path: '/', hash: '#nowOpenCafe' }" class="nav-link">
              現在営業中のカフェ
            </NuxtLink>
          </li>
          <li>
            <NuxtLink :to="{ path: '/', hash: '#new-reco-cafe' }" class="nav-link">
              今日のおすすめカフェ
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to="/search" class="nav-link">
              すべてのカフェ一覧
            </NuxtLink>
          </li>
        </ul>
      </div>

      <!-- 3. エリアから探す -->
      <div class="footer-item">
        <p class="nav-title">エリアから探す</p>
        <ul class="nav-list">
          <li v-for="area in AREAS" :key="area.id">
            <NuxtLink :to="{ path: '/search', query: { area: area.id } }" class="nav-link">
              {{ area.name }}
            </NuxtLink>
          </li>
        </ul>
      </div>

      <!-- 4. タグから探す -->
      <div class="footer-item">
        <p class="nav-title">タグから探す</p>
        <ul class="nav-list">
          <li v-for="tag in TAGS" :key="tag.key">
            <NuxtLink :to="{ path: '/search', hash: '#search-header', query: { tag: tag.key } }" class="nav-link">
              {{ tag.name }}
            </NuxtLink>
          </li>
        </ul>
      </div>
    </div>

    <!-- 運営会社・コピーライト -->
    <div class="footer-bottom">
      <div class="footer-operator">
        <span class="operator-label">運営会社</span>
        <NuxtLink to="/company" class="operator-link">
          M×D Marketing &amp; Design（店舗・事業向けWebマーケティング支援） →
        </NuxtLink>
      </div>
      <small class="copyright">&copy; {{ new Date().getFullYear() }} Nomad Cafe Info. All rights reserved.</small>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background: var(--color-base);
  color: var(--color-text);
  padding: 48px 20px 28px;
  margin-top: 48px;
  border-top: 1px solid rgba(214, 191, 167, 0.55);
}

.footer-container {
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.footer-brand {
  max-width: 280px;
}

.footer-logo {
  width: 144px;
  height: auto;
  display: block;
}

.brand-desc {
  font-size: 0.78rem;
  line-height: 1.65;
  color: var(--color-muted);
  margin-top: 10px;
}

.nav-title {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 12px;
  border-bottom: 1px solid rgba(214, 191, 167, 0.7);
  padding-bottom: 5px;
}

.nav-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 10px 16px;
}

.nav-link {
  color: var(--color-muted);
  text-decoration: none;
  font-size: 0.84rem;
  transition: color 0.2s ease;
}

.nav-link:hover {
  color: #9e6b2b;
}

.footer-bottom {
  max-width: 1100px;
  margin: 36px auto 0;
  padding-top: 22px;
  border-top: 1px solid rgba(214, 191, 167, 0.65);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.footer-operator {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px 10px;
  padding: 8px 16px;
  border-radius: 999px;
  background: rgba(255, 252, 247, 0.85);
  border: 1px solid rgba(214, 191, 167, 0.75);
}

.operator-label {
  font-size: 0.7rem;
  font-weight: 700;
  color: #fffaf2;
  background: #3e2b24;
  padding: 2px 8px;
  border-radius: 999px;
}

.operator-link {
  color: var(--color-text);
  text-decoration: none;
  font-size: 0.8rem;
  font-weight: 600;
  transition: color 0.2s ease;
}

.operator-link:hover {
  color: #9e6b2b;
}

.operator-link:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
  border-radius: 2px;
}

.copyright {
  font-size: 0.74rem;
  color: var(--color-muted);
}

@media (min-width: 769px) {
  .footer-container {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
  }

  .footer-brand {
    flex: 1.25;
    max-width: 280px;
  }

  .footer-item {
    flex: 1;
    max-width: 210px;
  }

  .nav-list {
    flex-direction: column;
    gap: 8px;
  }
}
</style>
