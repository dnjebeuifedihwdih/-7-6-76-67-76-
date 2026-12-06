<?php
/**
 * The footer for Arka Beauty Studio theme
 *
 * @package Arka_Beauty
 */

defined( 'ABSPATH' ) || exit;
?>
</main><!-- #primary -->

<?php Arka_Header_Footer::render_footer(); ?>

<!-- Global Fullscreen Stories Viewer Modal -->
<div id="arka-story-modal" class="arka-story-modal" aria-hidden="true" role="dialog" aria-modal="true">
    <div class="arka-story-stage">
        <div class="arka-story-progress-bar"><span></span></div>
        <div class="arka-story-stage-head">
            <span id="arka-story-handle">@arkabeauty</span>
            <button type="button" class="arka-story-close" aria-label="بستن استوری">&times;</button>
        </div>
        <img id="arka-story-img" src="" alt="" />
        <div class="arka-story-caption-box">
            <span id="arka-story-kicker" class="arka-story-kicker"></span>
            <h3 id="arka-story-headline"></h3>
            <p id="arka-story-caption"></p>
            <a id="arka-story-cta" href="#" class="arka-story-cta-btn">مشاهده و خرید محصول</a>
        </div>
        <button type="button" class="arka-story-nav arka-story-prev" aria-label="قبلی">›</button>
        <button type="button" class="arka-story-nav arka-story-next" aria-label="بعدی">‹</button>
    </div>
</div>

<!-- Global AJAX WooCommerce Quick View Modal -->
<div id="arka-quickview-modal" class="arka-qv-modal" aria-hidden="true" role="dialog" aria-modal="true">
    <div class="arka-qv-card">
        <button type="button" class="arka-qv-close" aria-label="بستن">&times;</button>
        <div class="arka-qv-grid">
            <div class="arka-qv-imgwrap">
                <img id="arka-qv-img" src="" alt="" />
            </div>
            <div class="arka-qv-body">
                <span id="arka-qv-vol" class="arka-eyebrow"></span>
                <h3 id="arka-qv-title"></h3>
                <div id="arka-qv-price" class="arka-prod-price tabular-nums"></div>
                <div id="arka-qv-desc" class="arka-qv-desc"></div>
                <div id="arka-qv-shades" class="arka-prod-swatches"></div>
                <div class="arka-qv-actions">
                    <a id="arka-qv-add" href="#" class="arka-btn-primary">افزودن به سبد خرید</a>
                    <a id="arka-qv-link" href="#" class="arka-btn-outline">صفحه کامل محصول</a>
                </div>
            </div>
        </div>
    </div>
</div>

<!-- Global Feedback Toast -->
<div id="arka-toast" class="arka-toast" aria-live="polite"></div>

</div><!-- #page -->
<?php wp_footer(); ?>
</body>
</html>
