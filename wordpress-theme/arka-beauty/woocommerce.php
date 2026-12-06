<?php
/**
 * Main WooCommerce Wrapper Template
 *
 * Ensures complete plugin compatibility for WooCommerce Shop, Cart, Checkout, and My Account.
 *
 * @package Arka_Beauty
 */

defined( 'ABSPATH' ) || exit;

get_header();
?>
<section class="arka-wc-wrapper">
    <div class="arka-container">
        <?php
        if ( function_exists( 'woocommerce_content' ) ) {
            woocommerce_content();
        }
        ?>
    </div>
</section>
<?php
get_footer();
