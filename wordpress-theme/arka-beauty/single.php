<?php
/**
 * Single Post / Beauty Journal Article Template
 *
 * @package Arka_Beauty
 */

defined( 'ABSPATH' ) || exit;

get_header();

while ( have_posts() ) :
    the_post();
    ?>
    <section class="arka-standard-page-wrap">
        <div class="arka-container">
            <article id="post-<?php the_ID(); ?>" <?php post_class( 'arka-page-paper' ); ?>>
                <span class="arka-eyebrow"><?php echo esc_html( arka_to_persian_digits( get_the_date() ) ); ?></span>
                <h1 class="arka-page-title"><?php the_title(); ?></h1>
                <?php if ( has_post_thumbnail() ) : ?>
                    <div class="arka-single-thumb">
                        <?php the_post_thumbnail( 'large' ); ?>
                    </div>
                <?php endif; ?>
                <div class="arka-page-content">
                    <?php the_content(); ?>
                </div>
            </article>
        </div>
    </section>
    <?php
endwhile;

get_footer();
