const route = document.querySelector("#flightRoute");
const plane = document.querySelector("#plane");
const journey = document.querySelector(".flight-journey");
const steps = Array.from(document.querySelectorAll(".flight-step"));
const pins = Array.from(document.querySelectorAll(".map-pin"));
const routeLength = route.getTotalLength();

route.style.strokeDasharray = routeLength;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function setActiveStop(index) {
  steps.forEach((step, stepIndex) => {
    step.classList.toggle("active", stepIndex === index);
  });
  pins.forEach((pin) => {
    pin.classList.toggle("active", Number(pin.dataset.stop) === index);
  });
}

function updateFlight() {
  const rect = journey.getBoundingClientRect();
  const scrollable = rect.height - window.innerHeight;
  const rawProgress = scrollable > 0 ? -rect.top / scrollable : 0;
  const progress = clamp(rawProgress, 0, 1);
  const point = route.getPointAtLength(routeLength * progress);
  const nextPoint = route.getPointAtLength(routeLength * clamp(progress + 0.01, 0, 1));
  const angle = Math.atan2(nextPoint.y - point.y, nextPoint.x - point.x) * (180 / Math.PI);

  route.style.strokeDashoffset = routeLength * (1 - progress);
  plane.setAttribute("transform", `translate(${point.x} ${point.y}) rotate(${angle})`);

  const activeIndex = progress < 0.34 ? 0 : progress < 0.72 ? 1 : 2;
  setActiveStop(activeIndex);
}

window.addEventListener("scroll", updateFlight, { passive: true });
window.addEventListener("resize", updateFlight);
updateFlight();
