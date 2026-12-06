<?php
/**
 * Arka Studio Widget: WooCommerce Product Carousel / Flash Sale / Isolated Demo Catalog Grid
 *
 * Queries real WooCommerce products scoped to the active demo's isolated database,
 * with Demo 1/2/3 card presets, discount badges, live shade dots, AJAX add to cart & Quick View.
 *
 * @package Arka_Beauty
 */

use Elementor\Controls_Manager;
use Elementor\Widget_Base;

defined( 'ABSPATH' ) || exit;

class Arka_Widget_Product_Carousel extends Widget_Base {

    public function get_name() {
        return 'arka_product_carousel';
    }

    public function get_title() {
        return esc_html__( 'کاروسل و گرید محصولات ووکامرس آرکا', 'arka-beauty' );
    }

    public function get_icon() {
        return 'eicon-products';
    }

    public function get_categories() {
        return [ 'arka-studio', 'woocommerce-elements' ];
    }

    protected function register_controls() {
        $this->start_controls_section(
            'section_query',
            [
                'label' => esc_html__( 'تنظیمات کوئری و نمایش محصولات', 'arka-beauty' ),
                'tab'   => Controls_Manager::TAB_CONTENT,
            ]
        );

        $this->add_control(
            'heading',
            [
                'label'   => esc_html__( 'تیتر بخش', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'حراج روزانه و محصولات منتخب',
                'dynamic' => [ 'active' => true ],
            ]
        );

        $this->add_control(
            'display_mode',
            [
                'label'   => esc_html__( 'سبک نمایش دمو', 'arka-beauty' ),
                'type'    => Controls_Manager::SELECT,
                'default' => 'band_magenta',
                'options' => [
                    'classic_grid' => esc_html__( 'گرید مدرن (سبک آرکا بیوتی ۱)', 'arka-beauty' ),
                    'pink_off'     => esc_html__( 'نوار گرد صورتی پیشنهاد آف (سبک آرکا بیوتی ۲)', 'arka-beauty' ),
                    'band_magenta' => esc_html__( 'نوار سرخابی حراج روزانه (سبک آرکا بیوتی ۳)', 'arka-beauty' ),
                    'clean_grid'   => esc_html__( 'گرید فیلتردار کاتالوگ کامل', 'arka-beauty' ),
                ],
            ]
        );

        $this->add_control(
            'query_type',
            [
                'label'   => esc_html__( 'فیلتر محصولات ووکامرس', 'arka-beauty' ),
                'type'    => Controls_Manager::SELECT,
                'default' => 'all',
                'options' => [
                    'all'        => esc_html__( 'همه محصولات دموی فعال', 'arka-beauty' ),
                    'on_sale'    => esc_html__( 'فقط محصولات تخفیف‌دار', 'arka-beauty' ),
                    'bestseller' => esc_html__( 'پرفروش‌ترین‌ها', 'arka-beauty' ),
                    'newest'     => esc_html__( 'جدیدترین‌ها', 'arka-beauty' ),
                ],
            ]
        );

        $this->add_control(
            'posts_per_page',
            [
                'label'   => esc_html__( 'تعداد محصولات', 'arka-beauty' ),
                'type'    => Controls_Manager::NUMBER,
                'default' => 8,
                'min'     => 2,
                'max'     => 24,
            ]
        );

        $this->add_control(
            'columns',
            [
                'label'   => esc_html__( 'تعداد ستون دسکتاپ', 'arka-beauty' ),
                'type'    => Controls_Manager::SELECT,
                'default' => '4',
                'options' => [
                    '2' => '۲ ستون',
                    '3' => '۳ ستون',
                    '4' => '۴ ستون',
                    '5' => '۵ ستون',
                ],
            ]
        );

        $this->add_control(
            'show_swatches',
            [
                'label'        => esc_html__( 'نمایش رنگ‌بندی (Swatches) روی کارت', 'arka-beauty' ),
                'type'         => Controls_Manager::SWITCHER,
                'return_value' => 'yes',
                'default'      => 'yes',
            ]
        );

        $this->end_controls_section();
    }

    protected function render() {
        $s           = $this->get_settings_for_display();
        $mode        = ! empty( $s['display_mode'] ) ? $s['display_mode'] : 'band_magenta';
        $active_demo = Arka_Demo_DB::get_active_demo();
        $limit       = ! empty( $s['posts_per_page'] ) ? absint( $s['posts_per_page'] ) : 8;
        $cols        = ! empty( $s['columns'] ) ? absint( $s['columns'] ) : 4;

        $args = [
            'post_type'      => 'product',
            'post_status'    => 'publish',
            'posts_per_page' => $limit,
        ];

        if ( 'yes' === get_option( 'arka_isolate_demo_queries', 'yes' ) && ! empty( Arka_Demo_DB::get_demo_product_ids( $active_demo ) ) ) {
            $args['meta_query'] = [
                [
                    'key'   => '_arka_demo_owner',
                    'value' => $active_demo,
                ],
            ];
        }

        if ( 'bestseller' === $s['query_type'] ) {
            $args['meta_key'] = 'total_sales';
            $args['orderby']  = 'meta_value_num';
        } elseif ( 'on_sale' === $s['query_type'] && function_exists( 'wc_get_product_ids_on_sale' ) ) {
            $sale_ids = wc_get_product_ids_on_sale();
            if ( ! empty( $sale_ids ) ) {
                $args['post__in'] = $sale_ids;
            }
        }

        $q = new \WP_Query( $args );
        $show_swatches = ( 'yes' === ( $s['show_swatches'] ?? 'yes' ) );
        ?>
        <section class="arka-products-section arka-prod-mode-<?php echo esc_attr( $mode ); ?>" id="<?php echo 'band_magenta' === $mode ? 'daily-off' : 'catalog'; ?>">
            <div class="arka-container">
                <?php if ( ! empty( $s['heading'] ) ) : ?>
                    <div class="arka-section-head">
                        <h2 class="arka-section-title"><?php echo esc_html( $s['heading'] ); ?></h2>
                        <a href="<?php echo esc_url( function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/shop/' ) ); ?>" class="arka-section-more">مشاهده همه</a>
                    </div>
                <?php endif; ?>

                <div class="arka-product-grid <?php echo in_array( $mode, [ 'band_magenta', 'pink_off' ], true ) ? 'arka-scroll-strip' : 'arka-cols-' . esc_attr( $cols ); ?>">
                    <?php if ( $q->have_posts() ) :
                        while ( $q->have_posts() ) :
                            $q->the_post();
                            $pid     = get_the_ID();
                            $wc_prod = function_exists( 'wc_get_product' ) ? wc_get_product( $pid ) : null;
                            $img_url = get_the_post_thumbnail_url( $pid, 'medium_large' ) ?: ARKA_THEME_URI . '/assets/images/hero_campaign_lip_1796501659288.jpg';
                            $shades  = json_decode( (string) get_post_meta( $pid, '_arka_shades_json', true ), true );
                            ?>
                            <article class="arka-prod-card">
                                <a href="<?php the_permalink(); ?>" class="arka-prod-thumb">
                                    <img src="<?php echo esc_url( $img_url ); ?>" alt="<?php the_title_attribute(); ?>" loading="lazy" />
                                    <?php if ( $wc_prod && $wc_prod->is_on_sale() ) : ?>
                                        <span class="arka-prod-badge">فروش ویژه</span>
                                    <?php endif; ?>
                                </a>

                                <div class="arka-prod-body">
                                    <h3 class="arka-prod-title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>

                                    <?php if ( $show_swatches && is_array( $shades ) && ! empty( $shades ) ) : ?>
                                        <div class="arka-prod-swatches">
                                            <?php foreach ( array_slice( $shades, 0, 4 ) as $sh ) : ?>
                                                <span class="arka-swatch-dot" style="background-color: <?php echo esc_attr( $sh['hex'] ?? '#C81E3D' ); ?>;" title="<?php echo esc_attr( $sh['name'] ?? '' ); ?>"></span>
                                            <?php endforeach; ?>
                                        </div>
                                    <?php endif; ?>

                                    <div class="arka-prod-price-row">
                                        <div class="arka-prod-price tabular-nums">
                                            <?php echo $wc_prod ? wp_kses_post( $wc_prod->get_price_html() ) : esc_html__( '۲٬۴۸۰٬۰۰۰ تومان', 'arka-beauty' ); ?>
                                        </div>
                                        <div class="arka-prod-btns">
                                            <button type="button" class="arka-quickview-btn" data-product-id="<?php echo esc_attr( $pid ); ?>" title="نمایش سریع">نمایش</button>
                                            <?php if ( $wc_prod ) : ?>
                                                <a href="<?php echo esc_url( $wc_prod->add_to_cart_url() ); ?>" data-product_id="<?php echo esc_attr( $pid ); ?>" class="arka-add-cart-btn ajax_add_to_cart add_to_cart_button">افزودن</a>
                                            <?php endif; ?>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        <?php endwhile;
                        wp_reset_postdata();
                    else :
                        $fallback = Arka_Demo_Presets::get_preset_products( $active_demo, $limit );
                        foreach ( $fallback as $p ) :
                            Arka_Demo_Presets::render_preset_product_card( $p, $active_demo, '', $show_swatches );
                        endforeach;
                    endif; ?>
                </div>
            </div>
        </section>
        <?php
    }
}
