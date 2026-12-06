<?php
/**
 * Template Name: آرکا استادیو تمام‌عرض المنتور
 * Template Post Type: page, post, product, arka_template
 *
 * Full-width blank Elementor canvas keeping Arka Header & Footer slots.
 *
 * @package Arka_Beauty
 */

defined( 'ABSPATH' ) || exit;

get_header();

while ( have_posts() ) :
    the_post();
    the_content();
endwhile;

get_footer();
