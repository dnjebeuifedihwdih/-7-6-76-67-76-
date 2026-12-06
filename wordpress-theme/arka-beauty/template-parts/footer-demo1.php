<?php
/**
 * Shared Fallback Native Footer Template Helper — Renders Demo 1/2/3 with Real Trust Badges
 *
 * @package Arka_Beauty
 */

defined( 'ABSPATH' ) || exit;

$demo = isset( $args['demo'] ) ? sanitize_key( $args['demo'] ) : 'demo1';
$cfg  = Arka_Demo_Presets::get_demo_config( $demo )['footer'];
$badges = [
    [ 'label' => 'اینماد', 'url' => ARKA_THEME_URI . '/assets/images/enamad_trust_badge_1796574830764.jpg' ],
    [ 'label' => 'زرین‌پلاس', 'url' => ARKA_THEME_URI . '/assets/images/zarinplus_gateway_badge_1796574829889.jpg' ],
    [ 'label' => 'زیبال', 'url' => ARKA_THEME_URI . '/assets/images/zibal_gateway_badge_1796574831409.jpg' ],
];
?>
<footer class="arka-footer arka-footer-<?php echo esc_attr( $demo ); ?>">
    <div class="arka-container arka-footer-card">
        <div class="arka-footer-grid">
            <div class="arka-footer-about">
                <p class="arka-footer-brand"><?php echo esc_html( $cfg['brand_name'] ); ?></p>
                <h4><?php echo esc_html( $cfg['about_heading'] ); ?></h4>
                <p class="arka-footer-desc"><?php echo esc_html( $cfg['about_text'] ); ?></p>
                <div class="arka-footer-meta">
                    <span dir="ltr"><?php echo esc_html( $cfg['phone'] ); ?></span>
                    <span><?php echo esc_html( $cfg['email'] ); ?></span>
                </div>
            </div>
            <div class="arka-footer-links">
                <h4>صفحات استاندارد و دسترسی سریع</h4>
                <ul>
                    <?php foreach ( $cfg['links_list'] as $lnk ) : ?>
                        <li><a href="<?php echo esc_url( $lnk['link']['url'] ); ?>"><?php echo esc_html( $lnk['title'] ); ?></a></li>
                    <?php endforeach; ?>
                </ul>
            </div>
            <div class="arka-footer-trust">
                <h4>نمادهای اعتماد و درگاه پرداخت</h4>
                <div class="arka-trust-badges-row">
                    <?php foreach ( $badges as $b ) : ?>
                        <div class="arka-trust-badge-tile">
                            <div class="arka-trust-badge-imgbox">
                                <img src="<?php echo esc_url( $b['url'] ); ?>" alt="<?php echo esc_attr( $b['label'] ); ?>" loading="lazy" />
                            </div>
                            <span><?php echo esc_html( $b['label'] ); ?></span>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>
        </div>
        <div class="arka-footer-bottom">
            <p><?php echo esc_html( $cfg['copyright_text'] ); ?></p>
        </div>
    </div>
</footer>
