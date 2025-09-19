/* GSAP Elementor Animations - Frontend Script */

(function($) {
    'use strict';

    // Check if GSAP is loaded
    if (typeof gsap === 'undefined') {
        console.error('GSAP Elementor Animations: GSAP library not loaded');
        return;
    }

    // Register ScrollTrigger plugin
    if (typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }

    /**
     * GSAP Elementor Animations Class
     */
    class GSAPElementorAnimations {
        constructor() {
            this.animations = [];
            this.isEditor = false;
            this.init();
        }

        /**
         * Initialize animations
         */
        init() {
            // Check if we're in Elementor editor
            this.isEditor = window.elementorFrontend && elementorFrontend.isEditMode();
            
            $(document).ready(() => {
                this.initAnimations();
            });

            // Re-initialize on Elementor frontend init
            if (window.elementorFrontend) {
                elementorFrontend.hooks.addAction('frontend/element_ready/global', () => {
                    this.initAnimations();
                });
            }
        }

        /**
         * Initialize all animations
         */
        initAnimations() {
            const $elements = $('[data-gsap-animation="true"]');
            
            $elements.each((index, element) => {
                this.initSingleAnimation(element);
            });
        }

        /**
         * Initialize single element animation
         */
        initSingleAnimation(element) {
            const $element = $(element);
            const settings = this.getElementSettings($element);
            
            if (!settings.type || !settings.trigger) {
                return;
            }

            // Skip if already initialized
            if ($element.hasClass('gsap-initialized')) {
                return;
            }

            $element.addClass('gsap-initialized');

            try {
                switch (settings.trigger) {
                    case 'load':
                        this.createLoadAnimation(element, settings);
                        break;
                    case 'scroll':
                        this.createScrollAnimation(element, settings);
                        break;
                    case 'hover':
                        this.createHoverAnimation(element, settings);
                        break;
                    case 'click':
                        this.createClickAnimation(element, settings);
                        break;
                }
            } catch (error) {
                console.error('GSAP Elementor Animation Error:', error);
                $element.addClass('gsap-animation-error');
            }
        }

        /**
         * Get element animation settings
         */
        getElementSettings($element) {
            return {
                type: $element.data('gsap-type'),
                trigger: $element.data('gsap-trigger'),
                duration: parseFloat($element.data('gsap-duration')) || 1,
                delay: parseFloat($element.data('gsap-delay')) || 0,
                easing: $element.data('gsap-easing') || 'power2.out',
                repeat: parseInt($element.data('gsap-repeat')) || 0,
                yoyo: $element.data('gsap-yoyo') === 'true',
                triggerStart: $element.data('gsap-trigger-start') || 'top 80%',
                triggerEnd: $element.data('gsap-trigger-end') || 'bottom 20%',
                scrub: $element.data('gsap-scrub') === 'true',
                custom: $element.data('gsap-custom') || ''
            };
        }

        /**
         * Create load animation
         */
        createLoadAnimation(element, settings) {
            const $element = $(element);
            
            // Set initial state
            this.setInitialState(element, settings.type);
            
            // Create animation
            const animation = this.createGSAPAnimation(element, settings);
            
            if (animation) {
                // Play immediately
                animation.play();
                $element.addClass('gsap-animation-ready');
            }
        }

        /**
         * Create scroll animation using ScrollTrigger
         */
        createScrollAnimation(element, settings) {
            if (typeof ScrollTrigger === 'undefined') {
                console.warn('ScrollTrigger not loaded');
                return;
            }

            const $element = $(element);
            
            // Set initial state
            this.setInitialState(element, settings.type);
            
            // Create animation
            const animation = this.createGSAPAnimation(element, settings);
            
            if (animation) {
                // Create ScrollTrigger
                ScrollTrigger.create({
                    trigger: element,
                    start: settings.triggerStart,
                    end: settings.triggerEnd,
                    scrub: settings.scrub,
                    animation: animation,
                    toggleActions: "play none none reverse",
                    onEnter: () => $element.addClass('gsap-animation-ready'),
                    onLeave: () => {
                        if (!settings.scrub) {
                            $element.removeClass('gsap-animation-ready');
                        }
                    }
                });
            }
        }

        /**
         * Create hover animation
         */
        createHoverAnimation(element, settings) {
            const $element = $(element);
            
            const hoverIn = this.createGSAPAnimation(element, settings);
            const hoverOut = this.createGSAPAnimation(element, settings, true);
            
            if (hoverIn && hoverOut) {
                $element.on('mouseenter', () => {
                    hoverOut.kill();
                    hoverIn.restart();
                    $element.addClass('gsap-animation-ready');
                });
                
                $element.on('mouseleave', () => {
                    hoverIn.kill();
                    hoverOut.restart();
                });
            }
        }

        /**
         * Create click animation
         */
        createClickAnimation(element, settings) {
            const $element = $(element);
            
            const animation = this.createGSAPAnimation(element, settings);
            
            if (animation) {
                $element.on('click', () => {
                    animation.restart();
                    $element.addClass('gsap-animation-ready');
                });
            }
        }

        /**
         * Set initial state for animation
         */
        setInitialState(element, type) {
            const $element = $(element);
            
            // Remove any existing initial classes
            $element.removeClass('gsap-fade-initial gsap-slide-initial gsap-zoom-initial gsap-rotate-initial');
            
            switch (type) {
                case 'fade':
                    gsap.set(element, { opacity: 0 });
                    $element.addClass('gsap-fade-initial');
                    break;
                case 'slideUp':
                    gsap.set(element, { opacity: 0, y: 50 });
                    $element.addClass('gsap-slide-initial slide-up');
                    break;
                case 'slideDown':
                    gsap.set(element, { opacity: 0, y: -50 });
                    $element.addClass('gsap-slide-initial slide-down');
                    break;
                case 'slideLeft':
                    gsap.set(element, { opacity: 0, x: 50 });
                    $element.addClass('gsap-slide-initial slide-left');
                    break;
                case 'slideRight':
                    gsap.set(element, { opacity: 0, x: -50 });
                    $element.addClass('gsap-slide-initial slide-right');
                    break;
                case 'zoomIn':
                    gsap.set(element, { opacity: 0, scale: 0.8 });
                    $element.addClass('gsap-zoom-initial zoom-in');
                    break;
                case 'zoomOut':
                    gsap.set(element, { opacity: 0, scale: 1.2 });
                    $element.addClass('gsap-zoom-initial zoom-out');
                    break;
                case 'rotateIn':
                    gsap.set(element, { opacity: 0, rotation: -180, scale: 0.8 });
                    $element.addClass('gsap-rotate-initial');
                    break;
            }
        }

        /**
         * Create GSAP animation based on type
         */
        createGSAPAnimation(element, settings, reverse = false) {
            const duration = settings.duration;
            const delay = settings.delay;
            const ease = settings.easing;
            const repeat = settings.repeat;
            const yoyo = settings.yoyo;
            
            let animation;
            
            if (settings.type === 'custom' && settings.custom) {
                // Custom timeline
                try {
                    const customCode = atob(settings.custom);
                    const tl = gsap.timeline({
                        duration: duration,
                        delay: delay,
                        ease: ease,
                        repeat: repeat,
                        yoyo: yoyo,
                        paused: true
                    });
                    
                    // Execute custom code with element context
                    const customFunction = new Function('element', 'gsap', 'tl', customCode);
                    customFunction(element, gsap, tl);
                    
                    animation = tl;
                } catch (error) {
                    console.error('Custom GSAP code error:', error);
                    return null;
                }
            } else {
                // Predefined animations
                const animationProps = this.getAnimationProps(settings.type, reverse);
                
                animation = gsap.to(element, {
                    ...animationProps,
                    duration: duration,
                    delay: delay,
                    ease: ease,
                    repeat: repeat,
                    yoyo: yoyo,
                    paused: true
                });
            }
            
            return animation;
        }

        /**
         * Get animation properties for predefined animations
         */
        getAnimationProps(type, reverse = false) {
            const props = {};
            
            switch (type) {
                case 'fade':
                    props.opacity = reverse ? 0 : 1;
                    break;
                case 'slideUp':
                    props.opacity = reverse ? 0 : 1;
                    props.y = reverse ? 50 : 0;
                    break;
                case 'slideDown':
                    props.opacity = reverse ? 0 : 1;
                    props.y = reverse ? -50 : 0;
                    break;
                case 'slideLeft':
                    props.opacity = reverse ? 0 : 1;
                    props.x = reverse ? 50 : 0;
                    break;
                case 'slideRight':
                    props.opacity = reverse ? 0 : 1;
                    props.x = reverse ? -50 : 0;
                    break;
                case 'zoomIn':
                    props.opacity = reverse ? 0 : 1;
                    props.scale = reverse ? 0.8 : 1;
                    break;
                case 'zoomOut':
                    props.opacity = reverse ? 0 : 1;
                    props.scale = reverse ? 1.2 : 1;
                    break;
                case 'rotateIn':
                    props.opacity = reverse ? 0 : 1;
                    props.rotation = reverse ? -180 : 0;
                    props.scale = reverse ? 0.8 : 1;
                    break;
            }
            
            return props;
        }

        /**
         * Refresh ScrollTrigger instances
         */
        refreshScrollTrigger() {
            if (typeof ScrollTrigger !== 'undefined') {
                ScrollTrigger.refresh();
            }
        }

        /**
         * Kill all animations
         */
        killAllAnimations() {
            gsap.killTweensOf('[data-gsap-animation="true"]');
            if (typeof ScrollTrigger !== 'undefined') {
                ScrollTrigger.killAll();
            }
        }
    }

    // Initialize when DOM is ready
    $(document).ready(() => {
        window.GSAPElementorAnimations = new GSAPElementorAnimations();
    });

    // Reinitialize on window resize
    $(window).on('resize', debounce(() => {
        if (window.GSAPElementorAnimations) {
            window.GSAPElementorAnimations.refreshScrollTrigger();
        }
    }, 250));

    // Utility function for debouncing
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Check for reduced motion preferences
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        // Disable animations for users who prefer reduced motion
        gsap.globalTimeline.timeScale(0);
    }

})(jQuery);