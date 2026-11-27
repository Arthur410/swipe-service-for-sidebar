<template>
  <main class="demo">
    <div
      class="sidebar"
      :class="{ 'sidebar--dragging': displacement !== null }"
      :style="sidebarStyle"
      @touchstart.passive="touchStart"
      @touchmove.passive="touchMove"
      @touchend="touchEnd"
      @touchcancel="cancelGesture"
    >
      <aside id="demo-sidebar" ref="panel" class="sidebar__panel" :aria-hidden="!isSidebarOpened">
        Боковая панель
      </aside>
      <button
        class="sidebar__toggle"
        type="button"
        aria-controls="demo-sidebar"
        :aria-expanded="isSidebarOpened"
        @click="toggleSidebar"
      >
        {{ isSidebarOpened ? 'Закрыть' : 'Открыть' }}
      </button>
    </div>
  </main>
</template>

<script>
import Swipeable, { sidebarOffset } from "./services/swipeDetect.mjs";

export default {
  name: "App",
  data() {
    return {
      swipeable: new Swipeable(),
      displacement: null,
      panelWidth: 0,
      isSidebarOpened: true
    };
  },
  computed: {
    sidebarStyle() {
      const base = this.isSidebarOpened ? "0%" : "-100%";
      const offset = this.displacement ?? 0;
      return { transform: `translateX(calc(${base} + ${offset}px))` };
    }
  },
  mounted() {
    window.addEventListener("resize", this.cancelGesture);
  },
  beforeDestroy() {
    window.removeEventListener("resize", this.cancelGesture);
  },
  methods: {
    touchStart(event) {
      if (event.touches.length !== 1) {
        this.cancelGesture();
        return;
      }

      this.panelWidth = this.$refs.panel.getBoundingClientRect().width;
      this.swipeable.start(event.touches[0]);
    },
    touchMove(event) {
      if (event.touches.length !== 1) {
        this.cancelGesture();
        return;
      }

      const dx = this.swipeable.move(event.touches[0]);
      if (dx !== null) {
        this.displacement = sidebarOffset(this.isSidebarOpened, dx, this.panelWidth);
      }
    },
    touchEnd(event) {
      for (const touch of Array.from(event.changedTouches)) {
        const dx = this.swipeable.end(touch);
        if (dx === null) continue;

        const offset = sidebarOffset(this.isSidebarOpened, dx, this.panelWidth);
        const position = (this.isSidebarOpened ? 0 : -this.panelWidth) + offset;
        if (this.displacement !== null && event.cancelable) event.preventDefault();
        this.isSidebarOpened = position > -this.panelWidth / 2;
        break;
      }

      if (event.touches.length === 0) this.cancelGesture();
    },
    cancelGesture() {
      this.swipeable.cancel();
      this.displacement = null;
    },
    toggleSidebar() {
      this.cancelGesture();
      this.isSidebarOpened = !this.isSidebarOpened;
    }
  }
};
</script>
