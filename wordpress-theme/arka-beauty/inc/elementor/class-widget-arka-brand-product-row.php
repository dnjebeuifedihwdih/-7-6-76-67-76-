<?php
/**
 * Arka Micro Widget #39: Brand Header Pill + Related WooCommerce Strip
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Brand_Product_Row extends Arka_Base_Widget {
    public function get_name() { return 'arka_brand_product_row'; }
    public function get_title() { return esc_html__( 'ویترین محصولات یک برند خاص', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-product-categories'; }
    public function get_categories() { return [ 'arka-studio-shop', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'تنظیمات برند' ] );
        $this->add_control( 'brand_kicker', [ 'label' => 'برچسب نوع برند', 'type' => Controls_Manager::TEXT, 'default' => 'برند برگزیده' ] );
        $this->add_control( 'brand_name', [ 'label' => 'نام برند', 'type' => Controls_Manager::TEXT, 'default' => 'نیلوفر لاب' ] );
        $this->add_control( 'brand_latin', [ 'label' => 'نام لاتین برند', 'type' => Controls_Manager::TEXT, 'default' => 'NILOUFAR LAB' ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-brand-pill-head', '#B8156B' );
    }

    protected function render() {
        $s           = $this->get_settings_for_display();
        $active_demo = Arka_Demo_DB::get_active_demo();
        $args        = [ 'post_type' => 'product', 'post_status' => 'publish', 'posts_per_page' => 4 ];
        if ( ! empty( Arka_Demo_DB::get_demo_product_ids( $active_demo ) ) ) {
            $args['meta_query'] = [ [ 'key' => '_arka_demo_owner', 'value' => $active_demo ] ];
        }
        $q = new \WP_Query( $args );
        ?>
        <section class="arka-brand-row-section">
            <div class="arka-container">
                <div class="arka-brand-pill-head arka-micro-box">
                    <span class="arka-brand-pill-kicker"><?php echo esc_html( $s['brand_kicker'] ); ?></span>
                    <strong class="arka-brand-pill-name"><?php echo esc_html( $s['brand_name'] ); ?></strong>
                    <span class="arka-brand-pill-latin" dir="ltr"><?php echo esc_html( $s['brand_latin'] ); ?></span>
                </div>
                <div class="arka-product-grid arka-cols-4">
                    <?php if ( $q->have_posts() ) :
                        while ( $q->have_posts() ) :
                            $q->the_post();
                            $pid     = get_the_ID();
                            $wc_prod = function_exists( 'wc_get_product' ) ? wc_get_product( $pid ) : null;
                            $img_url = get_the_post_thumbnail_url( $pid, 'medium_large' ) ?: ARKA_THEME_URI . '/assets/images/d3_glass_hero_serum_1796507181432.jpg';
                            ?>
                            <article class="arka-prod-card">
                                <a href="<?php the_permalink(); ?>" class="arka-prod-thumb">
                                    <img src="<?php echo esc_url( $img_url ); ?>" alt="<?php the_title_attribute(); ?>" loading="lazy" />
                                </a>
                                <div class="arka-prod-body">
                                    <h3 class="arka-prod-title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
                                    <div class="arka-prod-price-row">
                                        <div class="arka-prod-price tabular-nums"><?php echo $wc_prod ? wp_kses_post( $wc_prod->get_price_html() ) : ''; ?></div>
                                        <button type="button" class="arka-quickview-btn" data-product-id="<?php echo esc_attr( $pid ); ?>">نمایش</button>
                                    </div>
                                </div>
                            </article>
                        <?php endwhile;
                        wp_reset_postdata();
                    else :
                        $fallback = Arka_Demo_Presets::get_preset_products( $active_demo, 4 );
                        foreach ( $fallback as $p ) :
                            Arka_Demo_Presets::render_preset_product_card( $p, $active_demo, '', true );
                        endforeach;
                    endif; ?>
                </div>
            </div>
        </section>
        <?php
    }
}
