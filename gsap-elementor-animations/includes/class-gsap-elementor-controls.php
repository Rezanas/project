<?php
/**
 * Custom Elementor Controls for GSAP Animations
 */

if (!defined('ABSPATH')) {
    exit;
}

/**
 * Custom Animation Preview Control
 */
class GSAP_Animation_Preview_Control extends \Elementor\Base_Control {

    /**
     * Get control type
     */
    public function get_type() {
        return 'gsap_animation_preview';
    }

    /**
     * Enqueue control scripts and styles
     */
    public function enqueue() {
        wp_enqueue_script(
            'gsap-animation-preview-control',
            GEA_PLUGIN_URL . 'assets/js/controls/animation-preview.js',
            ['jquery'],
            GEA_VERSION,
            true
        );
    }

    /**
     * Get default settings
     */
    protected function get_default_settings() {
        return [
            'label_block' => true,
        ];
    }

    /**
     * Control content template
     */
    public function content_template() {
        ?>
        <div class="elementor-control-field">
            <label class="elementor-control-title">{{{ data.label }}}</label>
            <div class="elementor-control-input-wrapper">
                <div class="gsap-animation-preview">
                    <div class="preview-element">
                        <div class="preview-box">انیمیشن پیش‌نمایش</div>
                    </div>
                    <button type="button" class="elementor-button elementor-button-default preview-animation">
                        <?php _e('Preview Animation', 'gsap-elementor-animations'); ?>
                    </button>
                </div>
            </div>
        </div>
        <?php
    }
}

/**
 * Register custom controls
 */
function register_gsap_elementor_controls() {
    $controls_manager = \Elementor\Plugin::$instance->controls_manager;
    $controls_manager->register_control('gsap_animation_preview', new GSAP_Animation_Preview_Control());
}

add_action('elementor/controls/controls_registered', 'register_gsap_elementor_controls');