<!-- components/index/PartnerShowcase.vue 運営会社（M×D Marketing & Design）＆パートナー掲載紹介セクション -->
<script setup lang="ts">
const { allCafes } = useCafe()
const partnerCount = computed(() => allCafes.value.length)
</script>

<template>
  <section id="partner-about" class="partner-section" aria-labelledby="partner-heading">
    <div class="partner-card">
      <div class="partner-content">
        <p class="partner-eyebrow" lang="en">ABOUT THIS MEDIA &amp; OPERATOR</p>
        <h2 id="partner-heading" class="partner-heading">
          選ばれたカフェと、働く人をつなぐ。
        </h2>
        <p class="partner-lead">
          Nomad Cafe Info は、Webマーケティングとデザインで事業成長を支援する
          <strong>M×D Marketing &amp; Design</strong> が運営しています。
        </p>
        <p class="partner-body">
          本サイトに掲載している{{ partnerCount }}店舗は、私たちが集客・ブランディングを支援しているパートナーカフェのみを厳選。
          「静かに集中できる場所を探したいノマドワーカー」と「魅力を届けたいカフェ」の最適な出会いをデザインしています。
        </p>

        <div class="partner-pillars">
          <div class="pillar-item">
            <span class="pillar-num" lang="en">01</span>
            <div>
              <h3 class="pillar-title">クライアント店舗への集客支援</h3>
              <p class="pillar-desc">
                在宅・ノマド層にダイレクトに届く自社メディアを通じて、継続的な来店・認知拡大をサポート。
              </p>
            </div>
          </div>

          <div class="pillar-item">
            <span class="pillar-num" lang="en">02</span>
            <div>
              <h3 class="pillar-title">事業・店舗のWebマーケティング</h3>
              <p class="pillar-desc">
                サイト制作・LP設計から集客導線の構築・データ改善まで、成果につながる一手をご提案します。
              </p>
            </div>
          </div>
        </div>
      </div>

      <div class="partner-cta-box">
        <p class="cta-badge">M×D Marketing &amp; Design</p>
        <p class="cta-copy">
          自社のWeb集客・サイト制作、<br />
          カフェ掲載のご相談はこちら
        </p>
        <NuxtLink to="/company" class="cta-button">
          <span>運営会社・マーケティング支援を見る</span>
          <span class="cta-arrow" aria-hidden="true">→</span>
        </NuxtLink>
        <p class="cta-note">
          ※ 無料相談・お問い合わせは運営会社ページより承っています
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.partner-section {
  padding: 16px 16px 24px;
}

.partner-card {
  max-width: 1100px;
  margin: 0 auto;
  border-radius: 24px;
  background: linear-gradient(145deg, #35231b 0%, #241712 100%);
  color: #f5efe5;
  padding: 32px 22px;
  box-shadow: 0 18px 42px rgba(45, 29, 20, 0.22);
  border: 1px solid rgba(210, 169, 51, 0.28);
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.partner-eyebrow {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  color: var(--color-accent);
  margin: 0 0 10px;
}

.partner-heading {
  font-size: 1.5rem;
  line-height: 1.35;
  color: #fffaf2;
  margin: 0 0 14px;
}

.partner-lead {
  font-size: 0.92rem;
  line-height: 1.75;
  color: #fffaf2;
  margin: 0 0 10px;
}

.partner-lead strong {
  color: var(--color-accent);
  font-weight: 700;
}

.partner-body {
  font-size: 0.84rem;
  line-height: 1.8;
  color: rgba(245, 239, 229, 0.82);
  margin: 0 0 22px;
}

.partner-pillars {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
}

.pillar-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 14px;
  background: rgba(255, 250, 242, 0.06);
  border: 1px solid rgba(255, 250, 242, 0.1);
}

.pillar-num {
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: var(--color-accent);
  padding-top: 2px;
  flex-shrink: 0;
}

.pillar-title {
  font-family: "Yu Gothic", "Hiragino Kaku Gothic ProN", "Hiragino Sans", sans-serif;
  font-size: 0.88rem;
  font-weight: 700;
  color: #fffaf2;
  margin: 0 0 4px;
}

.pillar-desc {
  font-size: 0.78rem;
  line-height: 1.65;
  color: rgba(245, 239, 229, 0.78);
  margin: 0;
}

.partner-cta-box {
  padding: 24px 20px;
  border-radius: 18px;
  background: rgba(255, 250, 242, 0.07);
  border: 1px solid rgba(210, 169, 51, 0.32);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 14px;
}

.cta-badge {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--color-accent);
  background: rgba(210, 169, 51, 0.14);
  padding: 4px 12px;
  border-radius: 999px;
  margin: 0;
}

.cta-copy {
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.6;
  color: #fffaf2;
  margin: 0;
}

.cta-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  max-width: 320px;
  padding: 13px 22px;
  border-radius: 999px;
  background: linear-gradient(135deg, #e0b844, #c79a26);
  color: #241712;
  font-size: 0.88rem;
  font-weight: 800;
  text-decoration: none;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
}

.cta-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 26px rgba(0, 0, 0, 0.32);
  filter: brightness(1.04);
}

.cta-arrow {
  transition: transform 0.2s ease;
}

.cta-button:hover .cta-arrow {
  transform: translateX(3px);
}

.cta-note {
  font-size: 0.72rem;
  color: rgba(245, 239, 229, 0.7);
  margin: 0;
}

@media (min-width: 769px) {
  .partner-section {
    padding: 20px 24px 36px;
  }

  .partner-card {
    padding: 48px 46px;
    display: grid;
    grid-template-columns: 1.35fr 0.85fr;
    align-items: center;
    gap: 40px;
  }

  .partner-heading {
    font-size: 1.9rem;
  }

  .partner-pillars {
    grid-template-columns: repeat(2, 1fr);
  }

  .partner-cta-box {
    padding: 32px 26px;
    height: 100%;
  }
}
</style>
