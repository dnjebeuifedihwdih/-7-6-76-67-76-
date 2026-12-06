<?php
/**
 * Arka Micro Widget #35: Pink Off Showcase (Demo 2 Curved Hot-Pink & Demo 3 Full-Width Magenta Band)
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Pink_Off_Showcase extends Arka_Base_Widget {
    public function get_name() { return 'arka_pink_off_showcase'; }
    public function get_title() { return esc_html__( 'باکس ویژه حراج روزانه و پیشنهاد آف (دمو ۲ و ۳)', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-post-slider'; }
    public function get_categories() { return [ 'arka-studio-shop', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'تنظیمات باکس فروش ویژه' ] );
        $this->add_control( 'kicker', [ 'label' => 'برچسب بالا', 'type' => Controls_Manager::TEXT, 'default' => 'فروش ویژه' ] );
        $this->add_control( 'title_line1', [ 'label' => 'تیتر خط اول', 'type' => Controls_Manager::TEXT, 'default' => 'پیشنهاد' ] );
        $this->add_control( 'title_line2', [ 'label' => 'تیتر خط دوم', 'type' => Controls_Manager::TEXT, 'default' => 'آف روزانه' ] );
        $this->add_control( 'subtitle', [ 'label' => 'توضیح زیر تیتر', 'type' => Controls_Manager::TEXT, 'default' => 'تخفیف‌های محدود آتلیه آرکا' ] );
        $this->add_control( 'style_mode', [
            'label'   => 'حالت ظاهر',
            'type'    => Controls_Manager::SELECT,
            'default' => 'curved_pink',
            'options' => [
                'curved_pink'  => 'باکس گرد صورتی (دمو ۲)',
                'full_magenta' => 'نوار تمام‌عرض سرخابی (دمو ۳)',
            ],
        ] );
        $this->add_control( 'count', [ 'label' => 'تعداد محصولات', 'type' => Controls_Manager::NUMBER, 'default' => 7, 'min' => 3, 'max' => 12 ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-pinkoff-box', '#E11D6C' );
    }

    protected function render() {
        $s           = $this->get_settings_for_display();
        $mode        = ! empty( $s['style_mode'] ) ? $s['style_mode'] : 'curved_pink';
        $active_demo = Arka_Demo_DB::get_active_demo();
        $limit       = ! empty( $s['count'] ) ? absint( $s['count'] ) : 7;

        $args = [ 'post_type' => 'product', 'post_status' => 'publish', 'posts_per_page' => $limit ];
        if ( ! empty( Arka_Demo_DB::get_demo_product_ids( $active_demo ) ) ) {
            $args['meta_query'] = [ [ 'key' => '_arka_demo_owner', 'value' => $active_demo ] ];
        }
        $q = new \WP_Query( $args );
        ?>
        <section class="arka-pinkoff-section arka-pinkoff-<?php echo esc_attr( $mode ); ?>" id="daily-off">
            <div class="arka-container">
                <div class="arka-pinkoff-box arka-micro-box">
                    <div class="arka-pinkoff-aside">
                        <div>
                            <p class="arka-pinkoff-kicker"><?php echo esc_html( $s['kicker'] ); ?></p>
                            <h2><?php echo esc_html( $s['title_line1'] ); ?><br><?php echo esc_html( $s['title_line2'] ); ?></h2>
                            <p class="arka-pinkoff-sub"><?php echo esc_html( $s['subtitle'] ); ?></p>
                        </div>
                        <a href="<?php echo esc_url( function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : '/shop/' ); ?>" class="arka-pinkoff-all">مشاهده همه ‹</a>
                    </div>

                    <div class="arka-pinkoff-strip">
                        <?php if ( $q->have_posts() ) :
                            while ( $q->have_posts() ) :
                                $q->the_post();
                                $pid     = get_the_ID();
                                $wc_prod = function_exists( 'wc_get_product' ) ? wc_get_product( $pid ) : null;
                                $img_url = get_the_post_thumbnail_url( $pid, 'medium_large' ) ?: ARKA_THEME_URI . '/assets/images/hero_campaign_lip_1796501659288.jpg';
                                ?>
                                <article class="arka-prod-card arka-pinkoff-card">
                                    <a href="<?php the_permalink(); ?>" class="arka-prod-thumb">
                                        <img src="<?php echo esc_url( $img_url ); ?>" alt="<?php the_title_attribute(); ?>" loading="lazy" />
                                        <span class="arka-prod-badge">تخفیف روز</span>
                                    </a>
                                    <div class="arka-prod-body">
                                        <h3 class="arka-prod-title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
                                        <div class="arka-prod-price-row">
                                            <div class="arka-prod-price tabular-nums"><?php echo $wc_prod ? wp_kses_post( $wc_prod->get_price_html() ) : '۶۹۰٬۰۰۰ تومان'; ?></div>
                                            <?php if ( $wc_prod ) : ?>
                                                <a href="<?php echo esc_url( $wc_prod->add_to_cart_url() ); ?>" data-product_id="<?php echo esc_attr( $pid ); ?>" class="arka-add-cart-btn ajax_add_to_cart add_to_cart_button">افزودن</a>
                                            <?php endif; ?>
                                        </div>
                                    </div>
                                </article>
                            <?php endwhile;
                            wp_reset_postdata();
                        else :
                            $fallback = Arka_Demo_Presets::get_preset_products( $active_demo, $limit );
                            foreach ( $fallback as $p ) :
                                Arka_Demo_Presets::render_preset_product_card( $p, $active_demo, 'arka-pinkoff-card', false );
                            endforeach;
                        endif; ?>
                    </div>
                </div>
            </div>
        </section>
        <?php
    }
}
