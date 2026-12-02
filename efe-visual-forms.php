<?php
/**
 * Plugin Name: EFE Visual Forms
 * Description: Drag-and-drop visual form builder for WordPress. Build contact forms, surveys and multi-column forms with a live preview and store entries in your own database.
 * Version: 3.1.2
 * Requires at least: 6.2
 * Requires PHP: 7.4
 * Author: EFE Technology
 * Author URI: https://www.efe.com.vn/
 * License: GPLv2 or later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: efe-visual-forms
 * Domain Path: /languages
 */

// If this file is called directly, abort.
if ( ! defined( 'WPINC' ) ) {
    die;
}

define( 'WPVFB_VERSION', '3.1.2' );
define( 'WPVFB_PLUGIN_DIR', plugin_dir_path( __FILE__ ) );
define( 'WPVFB_PLUGIN_URL', plugin_dir_url( __FILE__ ) );

// Require bootstrap classes.
require_once WPVFB_PLUGIN_DIR . 'includes/class-plugin.php';
require_once WPVFB_PLUGIN_DIR . 'includes/class-db.php';
require_once WPVFB_PLUGIN_DIR . 'includes/class-logic.php';
require_once WPVFB_PLUGIN_DIR . 'includes/class-api.php';
require_once WPVFB_PLUGIN_DIR . 'includes/class-renderer.php';

// Activation and Deactivation hooks.
register_activation_hook( __FILE__, array( 'WPVFB_DB', 'activate' ) );

// Plugin updates skip the activation hook, so schema changes are applied here.
add_action( 'plugins_loaded', array( 'WPVFB_DB', 'maybe_upgrade' ) );

/**
 * Starts the plugin after all plugins are loaded, so add-ons can use the "wpvfb_loaded" action.
 */
function wpvfb_run() {
    $GLOBALS['wpvfb_plugin'] = new WPVFB_Plugin();
    $GLOBALS['wpvfb_plugin']->run();
}
add_action( 'plugins_loaded', 'wpvfb_run', 5 );
