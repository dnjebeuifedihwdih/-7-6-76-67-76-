<?php
/**
 * Arka Micro Widget #36: Single WooCommerce Product Spotlight
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Single_Product_Spot extends Arka_Base_Widget {
    public function get_name() { return 'arka_single_product_spot'; }
    public function get_title() { return esc_html__( 'کارت نمایش تک‌محصول ووکامرس', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-single-product'; }
    public function get_categories() { return [ 'arka-studio-shop', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'انتخاب محصول' ] );
        $this->add_control( 'product_id', [ 'label' => 'شناسه (ID) محصول ووکامرس (۰ = خودکار)', 'type' => Controls_Manager::NUMBER, 'default' => 0 ] );
        $this->add_control( 'badge_text', [ 'label' => 'برچسب بالا', 'type' => Controls_Manager::TEXT, 'default' => 'انتخاب سردبیر' ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-prod-card', '#B8156B' );
    }

    protected function render() {
        $s           = $this->get_settings_for_display();
        $active_demo = Arka_Demo_DB::get_active_demo();
        $pid         = ! empty( $s['product_id'] ) ? absint( $s['product_id'] ) : 0;
        if ( ! $pid ) {
            $ids = Arka_Demo_DB::get_demo_product_ids( $active_demo );
            $pid = ! empty( $ids[0] ) ? $ids[0] : 0;
        }
        if ( ! $pid ) {
            $preset = Arka_Demo_Presets::get_preset_products( $active_demo, 1 );
            if ( ! empty( $preset[0] ) ) {
                Arka_Demo_Presets::render_preset_product_card( $preset[0], $active_demo, 'arka-micro-box', true );
            }
            return;
        }

        $wc_prod = function_exists( 'wc_get_product' ) ? wc_get_product( $pid ) : null;
        $img_url = get_the_post_thumbnail_url( $pid, 'medium_large' ) ?: ARKA_THEME_URI . '/assets/images/d3_glass_hero_serum_1796507181432.jpg';
        ?>
        <article class="arka-prod-card arka-micro-box" style="max-width: 300px;">
            <a href="<?php echo esc_url( get_permalink( $pid ) ); ?>" class="arka-prod-thumb">
                <img src="<?php echo esc_url( $img_url ); ?>" alt="<?php echo esc_attr( get_the_title( $pid ) ); ?>" />
                <?php if ( ! empty( $s['badge_text'] ) ) : ?>
                    <span class="arka-prod-badge arka-accent-bg"><?php echo esc_html( $s['badge_text'] ); ?></span>
                <?php endif; ?>
            </a>
            <div class="arka-prod-body">
                <h3 class="arka-prod-title"><a href="<?php echo esc_url( get_permalink( $pid ) ); ?>"><?php echo esc_html( get_the_title( $pid ) ); ?></a></h3>
                <div class="arka-prod-price-row">
                    <div class="arka-prod-price tabular-nums"><?php echo $wc_prod ? wp_kses_post( $wc_prod->get_price_html() ) : ''; ?></div>
                    <?php if ( $wc_prod ) : ?>
                        <a href="<?php echo esc_url( $wc_prod->add_to_cart_url() ); ?>" data-product_id="<?php echo esc_attr( $pid ); ?>" class="arka-add-cart-btn arka-accent-bg ajax_add_to_cart add_to_cart_button">افزودن</a>
                    <?php endif; ?>
                </div>
            </div>
        </article>
        <?php
    }
}
