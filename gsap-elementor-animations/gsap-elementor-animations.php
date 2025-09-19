<?php
/**
 * Plugin Name: GSAP Elementor Animations
 * Plugin URI: https://yourwebsite.com/gsap-elementor-animations
 * Description: یک افزونه قدرتمند برای اضافه کردن انیمیشن‌های GSAP به المنتور. امکان ایجاد انیمیشن‌های پیشرفته و جذاب برای صفحات وب.
 * Version: 1.0.0
 * Author: Your Name
 * Author URI: https://yourwebsite.com
 * License: GPL v2 or later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: gsap-elementor-animations
 * Domain Path: /languages
 * Requires at least: 6.0
 * Tested up to: 6.4
 * Requires PHP: 7.4
 * Elementor tested up to: 3.18
 * Elementor Pro tested up to: 3.18
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

// Define plugin constants
define('GEA_VERSION', '1.0.0');
define('GEA_PLUGIN_URL', plugin_dir_url(__FILE__));
define('GEA_PLUGIN_PATH', plugin_dir_path(__FILE__));
define('GEA_PLUGIN_FILE', __FILE__);

/**
 * Main GSAP Elementor Animations Class
 */
final class GSAP_Elementor_Animations {

    /**
     * Plugin instance
     */
    private static $_instance = null;

    /**
     * Minimum Elementor Version
     */
    const MINIMUM_ELEMENTOR_VERSION = '3.0.0';

    /**
     * Minimum PHP Version
     */
    const MINIMUM_PHP_VERSION = '7.4';

    /**
     * Instance
     */
    public static function instance() {
        if (is_null(self::$_instance)) {
            self::$_instance = new self();
        }
        return self::$_instance;
    }

    /**
     * Constructor
     */
    public function __construct() {
        add_action('init', array($this, 'i18n'));
        add_action('plugins_loaded', array($this, 'init'));
    }

    /**
     * Load Textdomain
     */
    public function i18n() {
        load_plugin_textdomain('gsap-elementor-animations', false, dirname(plugin_basename(__FILE__)) . '/languages');
    }

    /**
     * Initialize the plugin
     */
    public function init() {
        // Check if Elementor installed and activated
        if (!did_action('elementor/loaded')) {
            add_action('admin_notices', array($this, 'admin_notice_missing_main_plugin'));
            return;
        }

        // Check for required Elementor version
        if (!version_compare(ELEMENTOR_VERSION, self::MINIMUM_ELEMENTOR_VERSION, '>=')) {
            add_action('admin_notices', array($this, 'admin_notice_minimum_elementor_version'));
            return;
        }

        // Check for required PHP version
        if (version_compare(PHP_VERSION, self::MINIMUM_PHP_VERSION, '<')) {
            add_action('admin_notices', array($this, 'admin_notice_minimum_php_version'));
            return;
        }

        // Add Plugin actions
        add_action('elementor/widgets/widgets_registered', array($this, 'init_widgets'));
        add_action('elementor/controls/controls_registered', array($this, 'init_controls'));
        add_action('elementor/frontend/after_enqueue_styles', array($this, 'widget_styles'));
        add_action('elementor/frontend/after_register_scripts', array($this, 'widget_scripts'));
        add_action('elementor/editor/after_enqueue_scripts', array($this, 'editor_scripts'));

        // Include required files
        $this->include_files();
    }

    /**
     * Include required files
     */
    private function include_files() {
        require_once GEA_PLUGIN_PATH . 'includes/class-gsap-elementor-controls.php';
        require_once GEA_PLUGIN_PATH . 'includes/class-gsap-elementor-extension.php';
    }

    /**
     * Admin notice - Missing main plugin
     */
    public function admin_notice_missing_main_plugin() {
        if (isset($_GET['activate'])) unset($_GET['activate']);

        $message = sprintf(
            esc_html__('"%1$s" requires "%2$s" to be installed and activated.', 'gsap-elementor-animations'),
            '<strong>' . esc_html__('GSAP Elementor Animations', 'gsap-elementor-animations') . '</strong>',
            '<strong>' . esc_html__('Elementor', 'gsap-elementor-animations') . '</strong>'
        );

        printf('<div class="notice notice-warning is-dismissible"><p>%1$s</p></div>', $message);
    }

    /**
     * Admin notice - Minimum Elementor version
     */
    public function admin_notice_minimum_elementor_version() {
        if (isset($_GET['activate'])) unset($_GET['activate']);

        $message = sprintf(
            esc_html__('"%1$s" requires "%2$s" version %3$s or greater.', 'gsap-elementor-animations'),
            '<strong>' . esc_html__('GSAP Elementor Animations', 'gsap-elementor-animations') . '</strong>',
            '<strong>' . esc_html__('Elementor', 'gsap-elementor-animations') . '</strong>',
            self::MINIMUM_ELEMENTOR_VERSION
        );

        printf('<div class="notice notice-warning is-dismissible"><p>%1$s</p></div>', $message);
    }

    /**
     * Admin notice - Minimum PHP version
     */
    public function admin_notice_minimum_php_version() {
        if (isset($_GET['activate'])) unset($_GET['activate']);

        $message = sprintf(
            esc_html__('"%1$s" requires "%2$s" version %3$s or greater.', 'gsap-elementor-animations'),
            '<strong>' . esc_html__('GSAP Elementor Animations', 'gsap-elementor-animations') . '</strong>',
            '<strong>' . esc_html__('PHP', 'gsap-elementor-animations') . '</strong>',
            self::MINIMUM_PHP_VERSION
        );

        printf('<div class="notice notice-warning is-dismissible"><p>%1$s</p></div>', $message);
    }

    /**
     * Init Widgets
     */
    public function init_widgets() {
        // Register widgets here if needed
    }

    /**
     * Init Controls
     */
    public function init_controls() {
        // Register custom controls here if needed
    }

    /**
     * Frontend Styles
     */
    public function widget_styles() {
        wp_enqueue_style('gea-frontend-styles', GEA_PLUGIN_URL . 'assets/css/frontend.css', array(), GEA_VERSION);
    }

    /**
     * Frontend Scripts
     */
    public function widget_scripts() {
        // Enqueue GSAP
        wp_register_script('gsap', 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js', array(), '3.12.2', true);
        wp_register_script('gsap-scrolltrigger', 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js', array('gsap'), '3.12.2', true);
        
        // Enqueue our main script
        wp_enqueue_script('gea-frontend-scripts', GEA_PLUGIN_URL . 'assets/js/frontend.js', array('jquery', 'gsap', 'gsap-scrolltrigger'), GEA_VERSION, true);
        
        // Localize script for AJAX
        wp_localize_script('gea-frontend-scripts', 'gea_params', array(
            'ajax_url' => admin_url('admin-ajax.php'),
            'nonce' => wp_create_nonce('gea_nonce')
        ));
    }

    /**
     * Editor Scripts
     */
    public function editor_scripts() {
        wp_enqueue_script('gea-editor-scripts', GEA_PLUGIN_URL . 'assets/js/editor.js', array('jquery'), GEA_VERSION, true);
    }
}

// Initialize the plugin
GSAP_Elementor_Animations::instance();

/**
 * Plugin activation hook
 */
register_activation_hook(__FILE__, function() {
    // Add default options
    add_option('gea_plugin_version', GEA_VERSION);
    
    // Flush rewrite rules
    flush_rewrite_rules();
});

/**
 * Plugin deactivation hook
 */
register_deactivation_hook(__FILE__, function() {
    // Flush rewrite rules
    flush_rewrite_rules();
});

/**
 * Plugin uninstall hook
 */
register_uninstall_hook(__FILE__, function() {
    // Clean up options
    delete_option('gea_plugin_version');
});