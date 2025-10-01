// Advanced GSAP animation utilities

declare global {
  interface Window {
    gsap: any;
  }
}

export class GSAPAnimations {
  static isGSAPReady(): boolean {
    return typeof window !== 'undefined' && window.gsap;
  }

  static fadeInUp(elements: any, options: any = {}) {
    if (!this.isGSAPReady()) return;
    
    return window.gsap.fromTo(elements,
      { 
        opacity: 0, 
        y: options.distance || 60,
        scale: options.scale || 0.95
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: options.duration || 1.2,
        stagger: options.stagger || 0.15,
        ease: options.ease || "power3.out",
        delay: options.delay || 0
      }
    );
  }

  static parallaxScroll(element: any, speed: number = 0.5) {
    if (!this.isGSAPReady()) return;

    return window.gsap.to(element, {
      yPercent: -speed * 100,
      ease: "none",
      scrollTrigger: {
        trigger: element,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });
  }

  static morphOnHover(element: any, options: any = {}) {
    if (!this.isGSAPReady()) return;

    const hoverTl = window.gsap.timeline({ paused: true });
    
    hoverTl.to(element, {
      scale: options.scale || 1.05,
      rotate: options.rotate || 0,
      duration: options.duration || 0.3,
      ease: options.ease || "power2.out"
    });

    element.addEventListener('mouseenter', () => hoverTl.play());
    element.addEventListener('mouseleave', () => hoverTl.reverse());

    return hoverTl;
  }

  static slideInFromLeft(elements: any, options: any = {}) {
    if (!this.isGSAPReady()) return;
    
    return window.gsap.fromTo(elements,
      { 
        opacity: 0, 
        x: options.distance || -100,
        scale: 0.9
      },
      {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: options.duration || 1.0,
        stagger: options.stagger || 0.15,
        ease: options.ease || "power3.out",
        delay: options.delay || 0
      }
    );
  }

  static slideInFromRight(elements: any, options: any = {}) {
    if (!this.isGSAPReady()) return;
    
    return window.gsap.fromTo(elements,
      { 
        opacity: 0, 
        x: options.distance || 100,
        scale: 0.9
      },
      {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: options.duration || 1.0,
        stagger: options.stagger || 0.15,
        ease: options.ease || "power3.out",
        delay: options.delay || 0
      }
    );
  }

  static textReveal(element: any, options: any = {}) {
    if (!this.isGSAPReady()) return;

    const chars = element.textContent.split('');
    element.innerHTML = chars.map((char: string) => 
      char === ' ' ? ' ' : `<span style="display: inline-block; opacity: 0; transform: translateY(30px) scale(0.8);">${char}</span>`
    ).join('');

    const spans = element.querySelectorAll('span');
    
    return window.gsap.to(spans, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: options.duration || 0.08,
      stagger: options.stagger || 0.03,
      ease: options.ease || "back.out(1.7)",
      delay: options.delay || 0
    });
  }

  static bounceIn(elements: any, options: any = {}) {
    if (!this.isGSAPReady()) return;
    
    return window.gsap.fromTo(elements,
      { 
        scale: 0,
        opacity: 0,
        y: 20
      },
      {
        scale: 1,
        opacity: 1,
        y: 0,
        duration: options.duration || 0.8,
        stagger: options.stagger || 0.1,
        ease: "back.out(1.7)",
        delay: options.delay || 0
      }
    );
  }


  static magneticEffect(element: any, options: any = {}) {
    if (!this.isGSAPReady()) return;

    const magnetic = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      window.gsap.to(element, {
        x: x * (options.strength || 0.3),
        y: y * (options.strength || 0.3),
        duration: options.duration || 0.3,
        ease: options.ease || "power2.out"
      });
    };

    const resetPosition = () => {
      window.gsap.to(element, {
        x: 0,
        y: 0,
        duration: options.resetDuration || 0.5,
        ease: options.resetEase || "elastic.out(1, 0.3)"
      });
    };

    element.addEventListener('mousemove', magnetic);
    element.addEventListener('mouseleave', resetPosition);

    return {
      destroy: () => {
        element.removeEventListener('mousemove', magnetic);
        element.removeEventListener('mouseleave', resetPosition);
      }
    };
  }

  static scrollReveal(elements: any, options: any = {}) {
    if (!this.isGSAPReady()) return;

    return window.gsap.fromTo(elements,
      {
        opacity: 0,
        y: options.distance || 60,
        scale: options.scale || 0.9
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: options.duration || 0.8,
        stagger: options.stagger || 0.1,
        ease: options.ease || "power2.out",
        scrollTrigger: {
          trigger: options.trigger || elements,
          start: options.start || "top 80%",
          end: options.end || "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }

  static staggeredCards(elements: any, options: any = {}) {
    if (!this.isGSAPReady()) return;
    
    // First reset all elements to initial state
    window.gsap.set(elements, {
      opacity: 0,
      y: options.distance || 30,
      scale: options.scale || 0.95
    });

    return window.gsap.to(elements, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: options.duration || 0.8,
      stagger: {
        amount: options.staggerAmount || 0.6,
        from: options.from || "start",
        ease: options.staggerEase || "power2.out"
      },
      ease: options.ease || "power3.out",
      delay: options.delay || 0
    });
  }

  static createTimeline(options: any = {}) {
    if (!this.isGSAPReady()) return null;
    
    return window.gsap.timeline({
      paused: options.paused || false,
      repeat: options.repeat || 0,
      delay: options.delay || 0,
      onComplete: options.onComplete || function() {},
      onStart: options.onStart || function() {}
    });
  }
}