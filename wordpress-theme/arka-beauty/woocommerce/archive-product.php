<?php
/**
 * WooCommerce Shop & Product Archive Override
 *
 * @package Arka_Beauty
 */

defined( 'ABSPATH' ) || exit;

get_header( 'shop' );
?>
<section class="arka-wc-archive-wrap">
    <div class="arka-container">
        <?php do_action( 'woocommerce_before_main_content' ); ?>

        <header class="arka-page-hero-box" style="margin-bottom:24px;">
            <?php if ( apply_filters( 'woocommerce_show_page_title', true ) ) : ?>
                <h1 class="arka-page-hero-title"><?php woocommerce_page_title(); ?></h1>
            <?php endif; ?>
            <?php do_action( 'woocommerce_archive_description' ); ?>
        </header>

        <?php
        if ( woocommerce_product_loop() ) {
            do_action( 'woocommerce_before_shop_loop' );
            woocommerce_product_loop_start();
            if ( wc_get_loop_prop( 'total' ) ) {
                while ( have_posts() ) {
                    the_post();
                    do_action( 'woocommerce_shop_loop' );
                    wc_get_template_part( 'content', 'product' );
                }
            }
            woocommerce_product_loop_end();
            do_action( 'woocommerce_after_shop_loop' );
        } else {
            $active_demo = Arka_Demo_DB::get_active_demo();
            $fallback    = Arka_Demo_Presets::get_preset_products( $active_demo, 8 );
            echo '<div class="arka-product-grid arka-cols-4">';
            foreach ( $fallback as $p ) {
                Arka_Demo_Presets::render_preset_product_card( $p, $active_demo, '', true );
            }
            echo '</div>';
        }

        do_action( 'woocommerce_after_main_content' );
        ?>
    </div>
</section>
<?php
get_footer( 'shop' );
