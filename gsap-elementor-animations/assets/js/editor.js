/* GSAP Elementor Animations - Editor Script */

(function($) {
    'use strict';

    /**
     * Editor enhancements for GSAP animations
     */
    class GSAPElementorEditor {
        constructor() {
            this.init();
        }

        init() {
            // Wait for Elementor to be ready
            if (window.elementor) {
                this.onElementorReady();
            } else {
                $(window).on('elementor:init', () => {
                    this.onElementorReady();
                });
            }
        }

        onElementorReady() {
            // Add custom CSS for better editor experience
            this.addEditorStyles();
            
            // Listen for panel changes
            this.bindPanelEvents();
            
            // Add preview functionality
            this.initPreviewControls();
        }

        addEditorStyles() {
            const editorStyles = `
                <style id="gsap-editor-styles">
                    .elementor-control-gsap_animation_preview .gsap-animation-preview {
                        margin: 10px 0;
                        padding: 15px;
                        border: 1px dashed #d5dadf;
                        border-radius: 3px;
                        background: #f1f3f5;
                        text-align: center;
                    }
                    
                    .preview-box {
                        display: inline-block;
                        padding: 8px 16px;
                        background: #667eea;
                        color: white;
                        border-radius: 3px;
                        font-size: 12px;
                        margin-bottom: 10px;
                        transition: all 0.3s ease;
                    }
                    
                    .preview-animation {
                        background: #667eea;
                        color: white;
                        border: none;
                        padding: 6px 12px;
                        border-radius: 3px;
                        cursor: pointer;
                        font-size: 11px;
                        transition: background 0.3s ease;
                    }
                    
                    .preview-animation:hover {
                        background: #5a67d8;
                    }
                    
                    .gsap-settings-hint {
                        background: #e3f2fd;
                        border: 1px solid #bbdefb;
                        border-radius: 3px;
                        padding: 10px;
                        margin: 10px 0;
                        font-size: 11px;
                        color: #1976d2;
                    }
                    
                    .gsap-animation-indicator {
                        position: absolute;
                        top: 5px;
                        right: 5px;
                        background: #667eea;
                        color: white;
                        padding: 2px 6px;
                        border-radius: 2px;
                        font-size: 9px;
                        font-weight: bold;
                        z-index: 1000;
                        pointer-events: none;
                    }
                </style>
            `;
            $('head').append(editorStyles);
        }

        bindPanelEvents() {
            // Listen for control changes
            elementor.channels.editor.on('change', (controlView, elementView) => {
                if (controlView.model.get('name').indexOf('gsap_') === 0) {
                    this.onGSAPControlChange(controlView, elementView);
                }
            });

            // Listen for section expansion
            elementor.hooks.addAction('panel/open_editor/widget', (panel, model, view) => {
                this.onPanelOpen(panel, model, view);
            });
        }

        onGSAPControlChange(controlView, elementView) {
            const controlName = controlView.model.get('name');
            const elementModel = elementView.model;
            
            // Update animation indicators in preview
            if (controlName === 'gsap_enable_animation') {
                this.updateAnimationIndicator(elementView);
            }
        }

        onPanelOpen(panel, model, view) {
            // Add helpful hints when GSAP section is opened
            setTimeout(() => {
                this.addSettingsHints();
            }, 100);
        }

        addSettingsHints() {
            const $gsapSection = $('.elementor-control-gsap_animation_section');
            if ($gsapSection.length && !$gsapSection.find('.gsap-settings-hint').length) {
                const hint = `
                    <div class="gsap-settings-hint">
                        <strong>💡 نکات مفید:</strong><br>
                        • برای انیمیشن‌های اسکرول از ScrollTrigger استفاده کنید<br>
                        • مدت زمان بیشتر برای انیمیشن‌های پیچیده<br>
                        • تأخیر برای ایجاد توالی انیمیشن‌ها مفید است<br>
                        • از Custom Timeline برای انیمیشن‌های پیشرفته استفاده کنید
                    </div>
                `;
                $gsapSection.find('.elementor-control-content').prepend(hint);
            }
        }

        updateAnimationIndicator(elementView) {
            const elementNode = elementView.$el.find('> .elementor-element-overlay');
            const settings = elementView.model.get('settings');
            
            // Remove existing indicator
            elementNode.find('.gsap-animation-indicator').remove();
            
            // Add indicator if animation is enabled
            if (settings.get('gsap_enable_animation') === 'yes') {
                const animationType = settings.get('gsap_animation_type') || 'fade';
                const triggerType = settings.get('gsap_trigger_type') || 'scroll';
                
                const indicator = `
                    <div class="gsap-animation-indicator">
                        GSAP: ${animationType} (${triggerType})
                    </div>
                `;
                elementNode.append(indicator);
            }
        }

        initPreviewControls() {
            // Add preview functionality to animation preview controls
            $(document).on('click', '.preview-animation', (e) => {
                e.preventDefault();
                this.previewAnimation($(e.target));
            });
        }

        previewAnimation($button) {
            const $previewBox = $button.siblings('.preview-element').find('.preview-box');
            
            // Get current animation settings from the panel
            const settings = this.getCurrentAnimationSettings();
            
            if (!settings.type) {
                alert('لطفاً ابتدا نوع انیمیشن را انتخاب کنید');
                return;
            }

            // Reset preview box
            gsap.set($previewBox[0], { clearProps: "all" });
            
            // Create preview animation
            this.createPreviewAnimation($previewBox[0], settings);
        }

        getCurrentAnimationSettings() {
            const settings = {};
            
            // Get settings from current panel
            if (elementor.getPanelView() && elementor.getPanelView().currentPageView) {
                const controls = elementor.getPanelView().currentPageView.children;
                
                controls.each((controlView) => {
                    const controlName = controlView.model.get('name');
                    if (controlName && controlName.indexOf('gsap_') === 0) {
                        const value = controlView.getControlValue();
                        settings[controlName.replace('gsap_', '')] = value;
                    }
                });
            }
            
            return {
                type: settings.animation_type || 'fade',
                duration: parseFloat(settings.duration?.size) || 1,
                delay: parseFloat(settings.delay?.size) || 0,
                easing: settings.easing || 'power2.out'
            };
        }

        createPreviewAnimation(element, settings) {
            // Set initial state
            this.setPreviewInitialState(element, settings.type);
            
            // Create animation
            const animationProps = this.getPreviewAnimationProps(settings.type);
            
            gsap.to(element, {
                ...animationProps,
                duration: settings.duration,
                delay: settings.delay,
                ease: settings.easing,
                onComplete: () => {
                    // Reset after animation
                    setTimeout(() => {
                        gsap.set(element, { clearProps: "all" });
                    }, 1000);
                }
            });
        }

        setPreviewInitialState(element, type) {
            switch (type) {
                case 'fade':
                    gsap.set(element, { opacity: 0 });
                    break;
                case 'slideUp':
                    gsap.set(element, { opacity: 0, y: 30 });
                    break;
                case 'slideDown':
                    gsap.set(element, { opacity: 0, y: -30 });
                    break;
                case 'slideLeft':
                    gsap.set(element, { opacity: 0, x: 30 });
                    break;
                case 'slideRight':
                    gsap.set(element, { opacity: 0, x: -30 });
                    break;
                case 'zoomIn':
                    gsap.set(element, { opacity: 0, scale: 0.5 });
                    break;
                case 'zoomOut':
                    gsap.set(element, { opacity: 0, scale: 1.5 });
                    break;
                case 'rotateIn':
                    gsap.set(element, { opacity: 0, rotation: -90, scale: 0.5 });
                    break;
            }
        }

        getPreviewAnimationProps(type) {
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
        }
    }

    // Initialize editor enhancements
    $(window).on('load', () => {
        new GSAPElementorEditor();
    });

})(jQuery);