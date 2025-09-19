<?php
/**
 * Elementor Extension Class
 * 
 * Adds GSAP animation controls to Elementor elements
 */

if (!defined('ABSPATH')) {
    exit;
}

class GSAP_Elementor_Extension {

    /**
     * Initialize extension
     */
    public static function init() {
        add_action('elementor/element/section/section_advanced/after_section_end', [__CLASS__, 'add_gsap_controls'], 10, 2);
        add_action('elementor/element/column/section_advanced/after_section_end', [__CLASS__, 'add_gsap_controls'], 10, 2);
        add_action('elementor/element/common/_section_style/after_section_end', [__CLASS__, 'add_gsap_controls'], 10, 2);
        
        add_action('elementor/frontend/element/before_render', [__CLASS__, 'before_element_render'], 10, 1);
    }

    /**
     * Add GSAP controls to elements
     */
    public static function add_gsap_controls($element, $args) {
        $element->start_controls_section(
            'gsap_animation_section',
            [
                'label' => __('GSAP Animations', 'gsap-elementor-animations'),
                'tab' => \Elementor\Controls_Manager::TAB_ADVANCED,
            ]
        );

        // Enable Animation
        $element->add_control(
            'gsap_enable_animation',
            [
                'label' => __('Enable GSAP Animation', 'gsap-elementor-animations'),
                'type' => \Elementor\Controls_Manager::SWITCHER,
                'label_on' => __('Yes', 'gsap-elementor-animations'),
                'label_off' => __('No', 'gsap-elementor-animations'),
                'return_value' => 'yes',
                'default' => '',
            ]
        );

        // Animation Type
        $element->add_control(
            'gsap_animation_type',
            [
                'label' => __('Animation Type', 'gsap-elementor-animations'),
                'type' => \Elementor\Controls_Manager::SELECT,
                'default' => 'fade',
                'options' => [
                    'fade' => __('Fade In', 'gsap-elementor-animations'),
                    'slideUp' => __('Slide Up', 'gsap-elementor-animations'),
                    'slideDown' => __('Slide Down', 'gsap-elementor-animations'),
                    'slideLeft' => __('Slide Left', 'gsap-elementor-animations'),
                    'slideRight' => __('Slide Right', 'gsap-elementor-animations'),
                    'zoomIn' => __('Zoom In', 'gsap-elementor-animations'),
                    'zoomOut' => __('Zoom Out', 'gsap-elementor-animations'),
                    'rotateIn' => __('Rotate In', 'gsap-elementor-animations'),
                    'custom' => __('Custom Timeline', 'gsap-elementor-animations'),
                ],
                'condition' => [
                    'gsap_enable_animation' => 'yes',
                ],
            ]
        );

        // Trigger Type
        $element->add_control(
            'gsap_trigger_type',
            [
                'label' => __('Trigger Type', 'gsap-elementor-animations'),
                'type' => \Elementor\Controls_Manager::SELECT,
                'default' => 'scroll',
                'options' => [
                    'load' => __('Page Load', 'gsap-elementor-animations'),
                    'scroll' => __('Scroll (ScrollTrigger)', 'gsap-elementor-animations'),
                    'hover' => __('Hover', 'gsap-elementor-animations'),
                    'click' => __('Click', 'gsap-elementor-animations'),
                ],
                'condition' => [
                    'gsap_enable_animation' => 'yes',
                ],
            ]
        );

        // Duration
        $element->add_control(
            'gsap_duration',
            [
                'label' => __('Duration (seconds)', 'gsap-elementor-animations'),
                'type' => \Elementor\Controls_Manager::SLIDER,
                'size_units' => ['s'],
                'range' => [
                    's' => [
                        'min' => 0.1,
                        'max' => 5.0,
                        'step' => 0.1,
                    ],
                ],
                'default' => [
                    'unit' => 's',
                    'size' => 1.0,
                ],
                'condition' => [
                    'gsap_enable_animation' => 'yes',
                ],
            ]
        );

        // Delay
        $element->add_control(
            'gsap_delay',
            [
                'label' => __('Delay (seconds)', 'gsap-elementor-animations'),
                'type' => \Elementor\Controls_Manager::SLIDER,
                'size_units' => ['s'],
                'range' => [
                    's' => [
                        'min' => 0,
                        'max' => 5.0,
                        'step' => 0.1,
                    ],
                ],
                'default' => [
                    'unit' => 's',
                    'size' => 0,
                ],
                'condition' => [
                    'gsap_enable_animation' => 'yes',
                ],
            ]
        );

        // Easing
        $element->add_control(
            'gsap_easing',
            [
                'label' => __('Easing', 'gsap-elementor-animations'),
                'type' => \Elementor\Controls_Manager::SELECT,
                'default' => 'power2.out',
                'options' => [
                    'none' => __('None', 'gsap-elementor-animations'),
                    'power1.out' => __('Power1 Out', 'gsap-elementor-animations'),
                    'power2.out' => __('Power2 Out', 'gsap-elementor-animations'),
                    'power3.out' => __('Power3 Out', 'gsap-elementor-animations'),
                    'power4.out' => __('Power4 Out', 'gsap-elementor-animations'),
                    'back.out(1.7)' => __('Back Out', 'gsap-elementor-animations'),
                    'elastic.out(1, 0.3)' => __('Elastic Out', 'gsap-elementor-animations'),
                    'bounce.out' => __('Bounce Out', 'gsap-elementor-animations'),
                ],
                'condition' => [
                    'gsap_enable_animation' => 'yes',
                ],
            ]
        );

        // Repeat
        $element->add_control(
            'gsap_repeat',
            [
                'label' => __('Repeat', 'gsap-elementor-animations'),
                'type' => \Elementor\Controls_Manager::NUMBER,
                'min' => -1,
                'max' => 100,
                'step' => 1,
                'default' => 0,
                'description' => __('Number of times to repeat (-1 for infinite)', 'gsap-elementor-animations'),
                'condition' => [
                    'gsap_enable_animation' => 'yes',
                ],
            ]
        );

        // Yoyo
        $element->add_control(
            'gsap_yoyo',
            [
                'label' => __('Yoyo Effect', 'gsap-elementor-animations'),
                'type' => \Elementor\Controls_Manager::SWITCHER,
                'label_on' => __('Yes', 'gsap-elementor-animations'),
                'label_off' => __('No', 'gsap-elementor-animations'),
                'return_value' => 'yes',
                'default' => '',
                'condition' => [
                    'gsap_enable_animation' => 'yes',
                    'gsap_repeat!' => '0',
                ],
            ]
        );

        // ScrollTrigger specific controls
        $element->add_control(
            'gsap_scroll_trigger_heading',
            [
                'label' => __('ScrollTrigger Settings', 'gsap-elementor-animations'),
                'type' => \Elementor\Controls_Manager::HEADING,
                'separator' => 'before',
                'condition' => [
                    'gsap_enable_animation' => 'yes',
                    'gsap_trigger_type' => 'scroll',
                ],
            ]
        );

        // Trigger Start
        $element->add_control(
            'gsap_trigger_start',
            [
                'label' => __('Trigger Start', 'gsap-elementor-animations'),
                'type' => \Elementor\Controls_Manager::TEXT,
                'default' => 'top 80%',
                'description' => __('When the animation should start (e.g., "top 80%", "center center")', 'gsap-elementor-animations'),
                'condition' => [
                    'gsap_enable_animation' => 'yes',
                    'gsap_trigger_type' => 'scroll',
                ],
            ]
        );

        // Trigger End
        $element->add_control(
            'gsap_trigger_end',
            [
                'label' => __('Trigger End', 'gsap-elementor-animations'),
                'type' => \Elementor\Controls_Manager::TEXT,
                'default' => 'bottom 20%',
                'description' => __('When the animation should end (leave empty for auto)', 'gsap-elementor-animations'),
                'condition' => [
                    'gsap_enable_animation' => 'yes',
                    'gsap_trigger_type' => 'scroll',
                ],
            ]
        );

        // Scrub
        $element->add_control(
            'gsap_scrub',
            [
                'label' => __('Scrub Animation', 'gsap-elementor-animations'),
                'type' => \Elementor\Controls_Manager::SWITCHER,
                'label_on' => __('Yes', 'gsap-elementor-animations'),
                'label_off' => __('No', 'gsap-elementor-animations'),
                'return_value' => 'yes',
                'default' => '',
                'description' => __('Link animation progress to scroll position', 'gsap-elementor-animations'),
                'condition' => [
                    'gsap_enable_animation' => 'yes',
                    'gsap_trigger_type' => 'scroll',
                ],
            ]
        );

        // Custom Timeline
        $element->add_control(
            'gsap_custom_timeline',
            [
                'label' => __('Custom GSAP Code', 'gsap-elementor-animations'),
                'type' => \Elementor\Controls_Manager::TEXTAREA,
                'rows' => 10,
                'description' => __('Enter custom GSAP timeline code. Use "element" as the target selector.', 'gsap-elementor-animations'),
                'condition' => [
                    'gsap_enable_animation' => 'yes',
                    'gsap_animation_type' => 'custom',
                ],
            ]
        );

        $element->end_controls_section();
    }

    /**
     * Before element render
     */
    public static function before_element_render($element) {
        $settings = $element->get_settings_for_display();
        
        if (!empty($settings['gsap_enable_animation']) && $settings['gsap_enable_animation'] === 'yes') {
            $element_id = $element->get_id();
            
            // Add data attributes for frontend script
            $element->add_render_attribute('_wrapper', 'data-gsap-animation', 'true');
            $element->add_render_attribute('_wrapper', 'data-gsap-id', $element_id);
            $element->add_render_attribute('_wrapper', 'data-gsap-type', $settings['gsap_animation_type']);
            $element->add_render_attribute('_wrapper', 'data-gsap-trigger', $settings['gsap_trigger_type']);
            $element->add_render_attribute('_wrapper', 'data-gsap-duration', $settings['gsap_duration']['size']);
            $element->add_render_attribute('_wrapper', 'data-gsap-delay', $settings['gsap_delay']['size']);
            $element->add_render_attribute('_wrapper', 'data-gsap-easing', $settings['gsap_easing']);
            
            if (!empty($settings['gsap_repeat'])) {
                $element->add_render_attribute('_wrapper', 'data-gsap-repeat', $settings['gsap_repeat']);
            }
            
            if (!empty($settings['gsap_yoyo']) && $settings['gsap_yoyo'] === 'yes') {
                $element->add_render_attribute('_wrapper', 'data-gsap-yoyo', 'true');
            }
            
            // ScrollTrigger specific attributes
            if ($settings['gsap_trigger_type'] === 'scroll') {
                $element->add_render_attribute('_wrapper', 'data-gsap-trigger-start', $settings['gsap_trigger_start']);
                $element->add_render_attribute('_wrapper', 'data-gsap-trigger-end', $settings['gsap_trigger_end']);
                
                if (!empty($settings['gsap_scrub']) && $settings['gsap_scrub'] === 'yes') {
                    $element->add_render_attribute('_wrapper', 'data-gsap-scrub', 'true');
                }
            }
            
            // Custom timeline
            if ($settings['gsap_animation_type'] === 'custom' && !empty($settings['gsap_custom_timeline'])) {
                $element->add_render_attribute('_wrapper', 'data-gsap-custom', base64_encode($settings['gsap_custom_timeline']));
            }
        }
    }
}

// Initialize the extension
add_action('elementor/init', function() {
    GSAP_Elementor_Extension::init();
});