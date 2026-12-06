<?php
/**
 * 404 Not Found Template
 *
 * @package Arka_Beauty
 */

defined( 'ABSPATH' ) || exit;

get_header();
?>
<section class="arka-standard-page-wrap">
    <div class="arka-container">
        <div class="arka-page-hero-box" style="text-align:center; padding: 64px 24px;">
            <span class="arka-eyebrow">خطای ۴۰۴</span>
            <h1 class="arka-page-hero-title">صفحه مورد نظر پیدا نشد</h1>
            <p class="arka-page-hero-lead" style="margin: 12px auto 24px;">می‌توانید به صفحه اصلی فروشگاه بازگردید یا محصول مورد نظر را جستجو کنید.</p>
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="arka-btn-primary">بازگشت به صفحه اصلی</a>
        </div>
    </div>
</section>
<?php
get_footer();
