<?php
/**
 * Security file to prevent direct access to plugin directory
 * 
 * This file prevents users from browsing the plugin directory structure
 * when directory listing is enabled on the server.
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

// Redirect to admin
wp_redirect(admin_url());
exit;