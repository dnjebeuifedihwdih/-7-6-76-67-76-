<?php
/**
 * Archive / Blog / Search Listing Template
 *
 * @package Arka_Beauty
 */

defined( 'ABSPATH' ) || exit;

get_header();
?>
<section class="arka-standard-page-wrap">
    <div class="arka-container">
        <header class="arka-page-hero-box" style="margin-bottom:28px;">
            <h1 class="arka-page-hero-title"><?php echo is_search() ? esc_html( 'نتایج جستجو: ' . get_search_query() ) : wp_kses_post( get_the_archive_title() ); ?></h1>
        </header>

        <div class="arka-journal-grid">
            <?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
                <article <?php post_class( 'arka-journal-card' ); ?>>
                    <?php if ( has_post_thumbnail() ) : ?>
                        <a href="<?php the_permalink(); ?>" class="arka-journal-thumb"><?php the_post_thumbnail( 'medium_large' ); ?></a>
                    <?php endif; ?>
                    <div class="arka-journal-body">
                        <span class="arka-journal-date"><?php echo esc_html( arka_to_persian_digits( get_the_date() ) ); ?></span>
                        <h2 class="arka-journal-title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
                        <p class="arka-journal-excerpt"><?php echo esc_html( wp_trim_words( get_the_excerpt(), 20, '...' ) ); ?></p>
                    </div>
                </article>
            <?php endwhile; else : ?>
                <p><?php esc_html_e( 'موردی با جستجوی شما پیدا نشد.', 'arka-beauty' ); ?></p>
            <?php endif; ?>
        </div>
        <div class="arka-pagination"><?php the_posts_pagination(); ?></div>
    </div>
</section>
<?php
get_footer();
