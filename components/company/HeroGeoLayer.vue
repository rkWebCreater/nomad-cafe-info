<template>
  <div class="hero-geo-layer" aria-hidden="true">
    <div class="geo-cluster geo-cluster-right">
      <svg class="geo-svg geo-orbit" viewBox="0 0 260 260" fill="none">
        <defs>
          <linearGradient id="hero-geo-grad" x1="0" y1="0" x2="260" y2="260" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#f7a631" />
            <stop offset="50%" stop-color="#e83b7a" />
            <stop offset="100%" stop-color="#6b3fd6" />
          </linearGradient>
        </defs>
        <circle
          cx="130"
          cy="130"
          r="112"
          stroke="url(#hero-geo-grad)"
          stroke-width="1.2"
          stroke-dasharray="8 10"
          opacity="0.38"
        />
        <circle
          cx="130"
          cy="130"
          r="76"
          stroke="#111116"
          stroke-width="1"
          stroke-dasharray="3 9"
          opacity="0.16"
        />
        <path d="M130 8V30M130 230V252M8 130H30M230 130H252" stroke="#111116" stroke-width="1.2" opacity="0.22" />
      </svg>
    </div>

    <div class="geo-cluster geo-cluster-mid">
      <svg class="geo-svg geo-diamond" viewBox="0 0 120 120" fill="none">
        <rect
          x="30"
          y="30"
          width="60"
          height="60"
          rx="4"
          transform="rotate(45 60 60)"
          stroke="#e83b7a"
          stroke-width="1.2"
          opacity="0.26"
        />
        <path d="M60 12V28M60 92V108M12 60H28M92 60H108" stroke="#6b3fd6" stroke-width="1.2" opacity="0.28" />
      </svg>
    </div>

    <span class="geo-dot geo-dot-1"></span>
    <span class="geo-dot geo-dot-2"></span>
    <span class="geo-plus">+</span>
  </div>
</template>

<style scoped>
.hero-geo-layer {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  user-select: none;
  z-index: 0;
}

.geo-cluster {
  position: absolute;
  will-change: transform;
}

.geo-cluster-right {
  top: -28px;
  right: -36px;
  width: clamp(160px, 42vw, 240px);
  height: clamp(160px, 42vw, 240px);
  transform:
    perspective(900px)
    translate3d(calc(var(--px, 0) * 20px), calc(var(--py, 0) * 16px), 0)
    rotateX(calc(var(--py, 0) * -6deg))
    rotateY(calc(var(--px, 0) * 6deg));
}

.geo-cluster-mid {
  bottom: 12%;
  right: 14%;
  width: clamp(68px, 18vw, 110px);
  height: clamp(68px, 18vw, 110px);
  transform:
    translate3d(calc(var(--px, 0) * -18px), calc(var(--py, 0) * 14px), 0)
    rotate(calc(var(--px, 0) * 10deg));
}

.geo-svg {
  width: 100%;
  height: 100%;
  display: block;
}

.geo-dot {
  position: absolute;
  border-radius: 50%;
  will-change: transform;
}

.geo-dot-1 {
  top: 22%;
  left: 8%;
  width: 7px;
  height: 7px;
  background: var(--brand-accent);
  opacity: 0.42;
  transform: translate3d(calc(var(--px, 0) * 26px), calc(var(--py, 0) * 18px), 0);
}

.geo-dot-2 {
  bottom: 18%;
  left: 42%;
  width: 5px;
  height: 5px;
  background: #6b3fd6;
  opacity: 0.36;
  transform: translate3d(calc(var(--px, 0) * -22px), calc(var(--py, 0) * -14px), 0);
}

.geo-plus {
  position: absolute;
  top: 18%;
  right: 26%;
  font-size: 16px;
  font-weight: 300;
  line-height: 1;
  color: rgba(17, 17, 22, 0.24);
  transform:
    translate3d(calc(var(--px, 0) * 14px), calc(var(--py, 0) * -16px), 0)
    rotate(calc(var(--px, 0) * 24deg));
  will-change: transform;
}

@media (prefers-reduced-motion: no-preference) {
  .geo-orbit {
    animation: geoSpinSlow 38s linear infinite;
  }

  .geo-diamond {
    animation: geoFloatReverse 14s ease-in-out infinite;
  }
}

@keyframes geoSpinSlow {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes geoFloatReverse {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-10px) rotate(-12deg);
  }
}

@media (min-width: 769px) {
  .geo-cluster-right {
    top: -40px;
    right: 6%;
    width: clamp(220px, 22vw, 320px);
    height: clamp(220px, 22vw, 320px);
  }

  .geo-cluster-mid {
    bottom: 14%;
    right: 28%;
    width: clamp(92px, 10vw, 136px);
    height: clamp(92px, 10vw, 136px);
  }
}
</style>
