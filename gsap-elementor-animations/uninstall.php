<?php
/**
 * Uninstall GSAP Elementor Animations
 * 
 * This file is executed when the plugin is uninstalled via WordPress admin.
 * It cleans up all plugin data from the database.
 */

// If uninstall not called from WordPress, exit
if (!defined('WP_UNINSTALL_PLUGIN')) {
    exit;
}

// Delete plugin options
delete_option('gea_plugin_version');
delete_option('gea_settings');
delete_option('gea_animations_count');

// Delete transients
delete_transient('gea_cache');
delete_transient('gea_script_cache');

// Delete user meta related to plugin
$users = get_users();
foreach ($users as $user) {
    delete_user_meta($user->ID, 'gea_user_preferences');
    delete_user_meta($user->ID, 'gea_dismissed_notices');
}

// Delete plugin-specific posts/pages if any were created
$posts = get_posts(array(
    'post_type' => 'any',
    'meta_key' => '_gea_generated',
    'meta_value' => '1',
    'posts_per_page' => -1
));

foreach ($posts as $post) {
    wp_delete_post($post->ID, true);
}

// Delete custom post meta
global $wpdb;
$wpdb->query("DELETE FROM {$wpdb->postmeta} WHERE meta_key LIKE 'gea_%'");

// Delete custom options that may have been created
$wpdb->query("DELETE FROM {$wpdb->options} WHERE option_name LIKE 'gea_%'");

// Clear any cached data
wp_cache_flush();

// Log uninstall (optional - remove in production)
if (WP_DEBUG) {
    error_log('GSAP Elementor Animations: Plugin uninstalled and cleaned up successfully.');
}