<?php
/**
 * Fallback Native Header — آرکا بیوتی ۲
 *
 * @package Arka_Beauty
 */

defined( 'ABSPATH' ) || exit;

$cfg        = Arka_Demo_Presets::get_demo_config( 'demo2' )['header'];
$cart_url   = function_exists( 'wc_get_cart_url' ) ? wc_get_cart_url() : home_url( '/cart/' );
$acct_url   = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'myaccount' ) : home_url( '/my-account/' );
$shop_url   = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/shop/' );
$cart_count = ( function_exists( 'WC' ) && WC()->cart ) ? WC()->cart->get_cart_contents_count() : 0;
?>
<div class="arka-hd-wrapper arka-hd-demo2">
    <div class="arka-topbar">
        <div class="arka-container arka-topbar-inner">
            <span><?php echo esc_html( $cfg['announcement_text'] ); ?></span>
        </div>
    </div>
    <header class="arka-header arka-header-rounded">
        <div class="arka-container">
            <div class="arka-hd-row1">
                <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="arka-hd-brand">
                    <span class="arka-hd-logo-dot" aria-hidden="true"></span>
                    <span><?php echo esc_html( $cfg['brand_title'] ); ?></span>
                </a>
                <form role="search" method="get" class="arka-hd-search" action="<?php echo esc_url( $shop_url ); ?>">
                    <input type="search" name="s" value="<?php echo esc_attr( get_search_query() ); ?>" placeholder="<?php echo esc_attr( $cfg['search_placeholder'] ); ?>" />
                    <input type="hidden" name="post_type" value="product" />
                    <button type="submit" class="arka-hd-search-btn">جستجو</button>
                </form>
                <div class="arka-hd-actions">
                    <button type="button" class="arka-btn-icon arka-theme-toggle-btn" aria-label="تغییر حالت روشن و تیره">تم</button>
                    <a href="<?php echo esc_url( $acct_url ); ?>" class="arka-hd-btn-outline">ورود / ثبت‌نام</a>
                    <a href="<?php echo esc_url( $cart_url ); ?>" class="arka-hd-cart-btn">
                        <span>سبد خرید</span>
                        <span class="arka-hd-badge arka-cart-count-badge"><?php echo esc_html( arka_to_persian_digits( $cart_count ) ); ?></span>
                    </a>
                </div>
            </div>
            <nav class="arka-hd-nav" aria-label="منوی اصلی">
                <ul class="arka-hd-nav-list">
                    <?php foreach ( $cfg['nav_items'] as $item ) : ?>
                        <li><a href="<?php echo esc_url( $item['url']['url'] ); ?>"><?php echo esc_html( $item['label'] ); ?></a></li>
                    <?php endforeach; ?>
                </ul>
                <div class="arka-hd-hotline" dir="ltr"><?php echo esc_html( $cfg['hotline_number'] ); ?></div>
            </nav>
        </div>
    </header>
</div>
