/* Animation Preview Control Script */

(function($) {
    'use strict';

    /**
     * Animation Preview Control Handler
     */
    window.GSAPAnimationPreviewControl = {
        
        init: function() {
            this.bindEvents();
        },

        bindEvents: function() {
            // Handle preview button clicks
            $(document).on('click', '.gsap-animation-preview .preview-animation', this.handlePreviewClick.bind(this));
            
            // Handle control changes
            if (window.elementor) {
                elementor.channels.editor.on('change', this.handleControlChange.bind(this));
            }
        },

        handlePreviewClick: function(e) {
            e.preventDefault();
            
            const $button = $(e.currentTarget);
            const $preview = $button.closest('.gsap-animation-preview');
            const $previewBox = $preview.find('.preview-box');
            
            // Get animation settings
            const settings = this.getAnimationSettings();
            
            if (!settings.enabled || !settings.type) {
                this.showMessage('لطفاً ابتدا انیمیشن را فعال کنید و نوع آن را انتخاب کنید', 'warning');
                return;
            }

            // Disable button during animation
            $button.prop('disabled', true).text('در حال اجرا...');
            
            // Run preview animation
            this.runPreviewAnimation($previewBox[0], settings)
                .then(() => {
                    $button.prop('disabled', false).text('پیش‌نمایش انیمیشن');
                })
                .catch((error) => {
                    console.error('Preview animation error:', error);
                    $button.prop('disabled', false).text('پیش‌نمایش انیمیشن');
                    this.showMessage('خطا در نمایش انیمیشن', 'error');
                });
        },

        handleControlChange: function(controlView) {
            const controlName = controlView.model.get('name');
            
            if (controlName && controlName.indexOf('gsap_') === 0) {
                // Update preview based on control changes
                this.updatePreviewState();
            }
        },

        getAnimationSettings: function() {
            const settings = {
                enabled: false,
                type: 'fade',
                duration: 1,
                delay: 0,
                easing: 'power2.out'
            };

            if (!window.elementor || !elementor.getPanelView()) {
                return settings;
            }

            try {
                const panelView = elementor.getPanelView().currentPageView;
                if (panelView && panelView.children) {
                    panelView.children.each((controlView) => {
                        const controlName = controlView.model.get('name');
                        const controlValue = controlView.getControlValue();
                        
                        switch (controlName) {
                            case 'gsap_enable_animation':
                                settings.enabled = controlValue === 'yes';
                                break;
                            case 'gsap_animation_type':
                                settings.type = controlValue || 'fade';
                                break;
                            case 'gsap_duration':
                                settings.duration = parseFloat(controlValue?.size) || 1;
                                break;
                            case 'gsap_delay':
                                settings.delay = parseFloat(controlValue?.size) || 0;
                                break;
                            case 'gsap_easing':
                                settings.easing = controlValue || 'power2.out';
                                break;
                        }
                    });
                }
            } catch (error) {
                console.error('Error getting animation settings:', error);
            }

            return settings;
        },

        runPreviewAnimation: function(element, settings) {
            return new Promise((resolve, reject) => {
                try {
                    // Check if GSAP is available
                    if (typeof gsap === 'undefined') {
                        reject(new Error('GSAP not loaded'));
                        return;
                    }

                    // Reset element
                    gsap.killTweensOf(element);
                    gsap.set(element, { clearProps: "all" });
                    
                    // Set initial state
                    const initialState = this.getInitialState(settings.type);
                    gsap.set(element, initialState);
                    
                    // Create animation
                    const animationProps = this.getAnimationProps(settings.type);
                    
                    gsap.to(element, {
                        ...animationProps,
                        duration: Math.min(settings.duration, 2), // Limit duration for preview
                        delay: Math.min(settings.delay, 1), // Limit delay for preview
                        ease: settings.easing,
                        onComplete: () => {
                            // Reset after 1 second
                            setTimeout(() => {
                                gsap.set(element, { clearProps: "all" });
                                resolve();
                            }, 1000);
                        },
                        onError: reject
                    });
                    
                } catch (error) {
                    reject(error);
                }
            });
        },

        getInitialState: function(type) {
            const states = {
                fade: { opacity: 0 },
                slideUp: { opacity: 0, y: 20 },
                slideDown: { opacity: 0, y: -20 },
                slideLeft: { opacity: 0, x: 20 },
                slideRight: { opacity: 0, x: -20 },
                zoomIn: { opacity: 0, scale: 0.7 },
                zoomOut: { opacity: 0, scale: 1.3 },
                rotateIn: { opacity: 0, rotation: -45, scale: 0.7 }
            };
            
            return states[type] || states.fade;
        },

        getAnimationProps: function(type) {
            const props = { opacity: 1 };
            
            switch (type) {
                case 'slideUp':
                case 'slideDown':
                    props.y = 0;
                    break;
                case 'slideLeft':
                case 'slideRight':
                    props.x = 0;
                    break;
                case 'zoomIn':
                case 'zoomOut':
                case 'rotateIn':
                    props.scale = 1;
                    if (type === 'rotateIn') {
                        props.rotation = 0;
                    }
                    break;
            }
            
            return props;
        },

        updatePreviewState: function() {
            const $previews = $('.gsap-animation-preview');
            const settings = this.getAnimationSettings();
            
            $previews.each((index, preview) => {
                const $preview = $(preview);
                const $previewBox = $preview.find('.preview-box');
                
                // Update preview box text based on settings
                if (settings.enabled) {
                    $previewBox.text(`انیمیشن: ${this.getAnimationTypeLabel(settings.type)}`);
                    $preview.removeClass('disabled');
                } else {
                    $previewBox.text('انیمیشن غیرفعال');
                    $preview.addClass('disabled');
                }
            });
        },

        getAnimationTypeLabel: function(type) {
            const labels = {
                fade: 'محو شدن',
                slideUp: 'اسلاید به بالا',
                slideDown: 'اسلاید به پایین',
                slideLeft: 'اسلاید به چپ',
                slideRight: 'اسلاید به راست',
                zoomIn: 'زوم داخل',
                zoomOut: 'زوم خارج',
                rotateIn: 'چرخش داخل',
                custom: 'سفارشی'
            };
            
            return labels[type] || type;
        },

        showMessage: function(message, type = 'info') {
            // Simple message display - can be enhanced
            const className = type === 'error' ? 'notice-error' : 
                            type === 'warning' ? 'notice-warning' : 'notice-info';
            
            const $message = $(`
                <div class="notice ${className} is-dismissible gsap-preview-message">
                    <p>${message}</p>
                </div>
            `);
            
            $('.elementor-panel-content').prepend($message);
            
            // Auto remove after 3 seconds
            setTimeout(() => {
                $message.fadeOut(() => $message.remove());
            }, 3000);
        }
    };

    // Initialize when DOM is ready
    $(document).ready(() => {
        GSAPAnimationPreviewControl.init();
    });

})(jQuery);