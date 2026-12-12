<?php
/**
 * Plugin Name: Arcanov Collapse Blocks
 * Description: Collapse bars for wordpress block editor
 * Version: 1.0.0
 * Author: Adam Arcanov
 * License: GPL v2 or later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 */

/**
 * Registers the block using the metadata loaded from the `block.json` file.
 * Behind the scenes, it registers also all assets so they can be enqueued
 * through the block editor in the corresponding context.
 *
 * @see https://developer.wordpress.org/reference/functions/register_block_type/
 */

function collapse_block_init() {
	register_block_type( __DIR__ . '/build/collapse-wrapper' );
	register_block_type( __DIR__ . '/build/collapse-actions' );
	register_block_type( __DIR__ . '/build/collapse' );
}
add_action( 'init', 'collapse_block_init' );
