import { ONBOARDING_SLIDES } from '../data/onboardingData.js';

export function createOnboardingPage(slides = ONBOARDING_SLIDES) {
  let activeIndex = 0;

  return {
    id: 'onboarding-page',
    getSlide(index = activeIndex) {
      return slides[index] || slides[0];
    },
    next() {
      if (activeIndex < slides.length - 1) activeIndex += 1;
      return this.getSlide();
    },
    prev() {
      if (activeIndex > 0) activeIndex -= 1;
      return this.getSlide();
    },
    render(index = activeIndex) {
      const slide = this.getSlide(index);
      return `<section class="onboarding-card" data-step="${index}"><span>${slide.badge}</span><h2>${slide.title}</h2><p>${slide.description}</p></section>`;
    }
  };
}
