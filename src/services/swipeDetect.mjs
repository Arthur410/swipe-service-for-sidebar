export default class Swipeable {
  constructor(threshold = 8) {
    this.threshold = threshold;
    this.cancel();
  }

  start(touch) {
    this.gesture = {
      identifier: touch.identifier,
      x: touch.clientX,
      y: touch.clientY,
      axis: null
    };
  }

  move(touch) {
    const gesture = this.gesture;
    if (!gesture || gesture.identifier !== touch.identifier) return null;

    const dx = touch.clientX - gesture.x;
    const dy = touch.clientY - gesture.y;
    if (!gesture.axis) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < this.threshold) return null;
      gesture.axis = Math.abs(dx) > Math.abs(dy) ? "horizontal" : "vertical";
    }

    return gesture.axis === "horizontal" ? dx : null;
  }

  end(touch) {
    if (this.gesture?.identifier !== touch.identifier) return null;

    const displacement = this.gesture.axis === "horizontal" ? touch.clientX - this.gesture.x : null;
    this.cancel();
    return displacement;
  }

  cancel() {
    this.gesture = null;
  }
}

export function sidebarOffset(isOpen, displacement, width) {
  const base = isOpen ? 0 : -width;
  return Math.min(0, Math.max(-width, base + displacement)) - base;
}
