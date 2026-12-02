{
  const trailMotion = window.matchMedia(
    "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)"
  );
  if (trailMotion.matches && "animate" in Element.prototype) {
    const trail = document.createElement("div");
    trail.className = "mouse-trail";
    trail.setAttribute("aria-hidden", "true");
    const dots = Array.from({ length: 8 }, () => {
      const dot = document.createElement("span");
      trail.append(dot);
      return dot;
    });
    document.body.append(trail);

    let nextDot = 0;
    let previousPoint;
    let previousDirection;
    window.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse" || !trailMotion.matches) return;
      const { clientX: x, clientY: y, timeStamp: time } = event;
      if (!previousPoint || time - previousPoint.time > 300) {
        previousPoint = { x, y, time };
        previousDirection = undefined;
        return;
      }

      const dx = x - previousPoint.x;
      const dy = y - previousPoint.y;
      const distance = Math.hypot(dx, dy);
      if (time - previousPoint.time < 24 || distance < 7) return;

      const direction = { x: dx / distance, y: dy / distance };
      if (previousDirection &&
          direction.x * previousDirection.x + direction.y * previousDirection.y < 0) {
        for (const dot of dots) {
          for (const animation of dot.getAnimations()) animation.cancel();
        }
      }

      const gap = Math.min(14, distance);
      const trailX = x - direction.x * gap;
      const trailY = y - direction.y * gap;
      const dot = dots[nextDot];
      for (const animation of dot.getAnimations()) animation.cancel();
      dot.style.transform = `translate3d(${trailX - 2}px, ${trailY - 2}px, 0)`;
      dot.animate(
        [{ opacity: .38 }, { opacity: 0 }],
        { duration: 290, easing: "ease-out" }
      );
      nextDot = (nextDot + 1) % dots.length;
      previousPoint = { x, y, time };
      previousDirection = direction;
    }, { passive: true });
  }
}
