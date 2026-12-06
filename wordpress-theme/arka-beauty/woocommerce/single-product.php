<?php
/**
 * WooCommerce Single Product Page Override
 *
 * @package Arka_Beauty
 */

defined( 'ABSPATH' ) || exit;

get_header( 'shop' );
?>
<section class="arka-wc-single-wrap">
    <div class="arka-container">
        <?php do_action( 'woocommerce_before_main_content' ); ?>

        <?php while ( have_posts() ) : the_post(); ?>
            <div class="arka-wc-single-paper">
                <?php wc_get_template_part( 'content', 'single-product' ); ?>
            </div>
        <?php endwhile; ?>

        <?php do_action( 'woocommerce_after_main_content' ); ?>
    </div>
</section>
<?php
get_footer( 'shop' );
