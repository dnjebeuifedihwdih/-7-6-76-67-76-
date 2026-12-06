<?php
/**
 * Standard Page Template (Supports Elementor & Native WordPress Pages seamlessly)
 *
 * @package Arka_Beauty
 */

defined( 'ABSPATH' ) || exit;

get_header();

while ( have_posts() ) :
    the_post();
    $is_elementor = (bool) get_post_meta( get_the_ID(), '_elementor_edit_mode', true );
    if ( $is_elementor ) :
        echo '<div class="arka-elementor-page-root">';
        if ( did_action( 'elementor/loaded' ) && class_exists( '\Elementor\Plugin' ) ) {
            echo \Elementor\Plugin::instance()->frontend->get_builder_content_for_display( get_the_ID(), true ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
        } else {
            the_content();
        }
        echo '</div>';
    else :
        ?>
        <section class="arka-standard-page-wrap">
            <div class="arka-container">
                <article id="post-<?php the_ID(); ?>" <?php post_class( 'arka-page-paper' ); ?>>
                    <h1 class="arka-page-title"><?php the_title(); ?></h1>
                    <div class="arka-page-content">
                        <?php the_content(); ?>
                    </div>
                </article>
            </div>
        </section>
        <?php
    endif;
endwhile;

get_footer();
