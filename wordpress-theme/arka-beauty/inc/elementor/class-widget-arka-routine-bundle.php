<?php
/**
 * Arka Studio Widget: Routine Bundle Builder (AJAX Multi-Product WooCommerce Cart)
 *
 * @package Arka_Beauty
 */

use Elementor\Controls_Manager;
use Elementor\Repeater;
use Elementor\Widget_Base;

defined( 'ABSPATH' ) || exit;

class Arka_Widget_Routine_Bundle extends Widget_Base {

    public function get_name() {
        return 'arka_routine_bundle';
    }

    public function get_title() {
        return esc_html__( 'پکیج روتین پوست و مو (افزودن یکجای سبد خرید)', 'arka-beauty' );
    }

    public function get_icon() {
        return 'eicon-product-meta';
    }

    public function get_categories() {
        return [ 'arka-studio', 'woocommerce-elements' ];
    }

    protected function register_controls() {
        $this->start_controls_section(
            'section_bundle',
            [
                'label' => esc_html__( 'تنظیمات روتین و پکیج ترکیبی', 'arka-beauty' ),
                'tab'   => Controls_Manager::TAB_CONTENT,
            ]
        );

        $this->add_control(
            'eyebrow',
            [
                'label'   => esc_html__( 'برچسب بالای تیتر', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'روتین ۳ مرحله‌ای تخصصی',
            ]
        );

        $this->add_control(
            'title',
            [
                'label'   => esc_html__( 'عنوان اصلی پکیج', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'پکیج درخشش و آبرسانی عمیق آرکا',
            ]
        );

        $this->add_control(
            'subtitle',
            [
                'label'   => esc_html__( 'توضیح کوتاه پکیج', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXTAREA,
                'default' => 'تمام مراحل شستشو، سرم درمانی و محافظت روزانه را یکجا و با تخفیف پکیج تهیه کنید.',
            ]
        );

        $this->add_control(
            'hero_image',
            [
                'label'   => esc_html__( 'تصویر اصلی پکیج', 'arka-beauty' ),
                'type'    => Controls_Manager::MEDIA,
                'default' => [ 'url' => ARKA_THEME_URI . '/assets/images/d3_pastel_routine_kit_1796573105368.jpg' ],
            ]
        );

        $this->add_control(
            'cta_text',
            [
                'label'   => esc_html__( 'متن دکمه خرید یکجا', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'افزودن کل پکیج روتین به سبد خرید',
            ]
        );

        $rep = new Repeater();
        $rep->add_control(
            'step_label',
            [
                'label'   => esc_html__( 'شماره یا نام مرحله', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'مرحله ۱ · شستشو',
            ]
        );
        $rep->add_control(
            'item_title',
            [
                'label'   => esc_html__( 'عنوان محصول', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'شوینده ملایم اسید آمینه',
            ]
        );
        $rep->add_control(
            'item_price',
            [
                'label'   => esc_html__( 'قیمت نمایشی', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => '۶۹۰٬۰۰۰ تومان',
            ]
        );
        $rep->add_control(
            'wc_product_id',
            [
                'label'   => esc_html__( 'شناسه محصول ووکامرس (اختیاری)', 'arka-beauty' ),
                'type'    => Controls_Manager::NUMBER,
                'default' => 0,
            ]
        );
        $rep->add_control(
            'item_image',
            [
                'label'   => esc_html__( 'تصویر آیتم', 'arka-beauty' ),
                'type'    => Controls_Manager::MEDIA,
                'default' => [ 'url' => ARKA_THEME_URI . '/assets/images/d3_glass_hero_serum_1796507181432.jpg' ],
            ]
        );

        $this->add_control(
            'steps',
            [
                'label'       => esc_html__( 'مراحل روتین', 'arka-beauty' ),
                'type'        => Controls_Manager::REPEATER,
                'fields'      => $rep->get_controls(),
                'title_field' => '{{{ step_label }}} — {{{ item_title }}}',
                'default'     => [
                    [
                        'step_label' => 'مرحله ۱ · آماده‌سازی',
                        'item_title' => 'سرم هیالورونیک خالص پنج‌وزنه',
                        'item_price' => '۱٬۴۵۰٬۰۰۰ تومان',
                        'item_image' => [ 'url' => ARKA_THEME_URI . '/assets/images/d3_glass_hero_serum_1796507181432.jpg' ],
                    ],
                    [
                        'step_label' => 'مرحله ۲ · تغذیه',
                        'item_title' => 'کرم مرطوب‌کننده سد دفاعی پوست',
                        'item_price' => '۹۸۰٬۰۰۰ تومان',
                        'item_image' => [ 'url' => ARKA_THEME_URI . '/assets/images/d3_glass_cream_jar_1796507181228.jpg' ],
                    ],
                    [
                        'step_label' => 'مرحله ۳ · محافظت',
                        'item_title' => 'ضدآفتاب فلوئیدی نامرئی SPF50',
                        'item_price' => '۷۹۰٬۰۰۰ تومان',
                        'item_image' => [ 'url' => ARKA_THEME_URI . '/assets/images/prod_sunscreen_cream_1796502504087.jpg' ],
                    ],
                ],
            ]
        );

        $this->end_controls_section();
    }

    protected function render() {
        $s           = $this->get_settings_for_display();
        $steps       = ! empty( $s['steps'] ) && is_array( $s['steps'] ) ? $s['steps'] : [];
        $hero_img    = ! empty( $s['hero_image']['url'] ) ? $s['hero_image']['url'] : ARKA_THEME_URI . '/assets/images/d3_pastel_routine_kit_1796573105368.jpg';
        $active_demo = Arka_Demo_DB::get_active_demo();
        $demo_pids   = Arka_Demo_DB::get_demo_product_ids( $active_demo );

        $bundle_ids = [];
        foreach ( $steps as $idx => $step ) {
            $pid = ! empty( $step['wc_product_id'] ) ? absint( $step['wc_product_id'] ) : 0;
            if ( ! $pid && isset( $demo_pids[ $idx ] ) ) {
                $pid = (int) $demo_pids[ $idx ];
            }
            if ( $pid > 0 ) {
                $bundle_ids[] = $pid;
            }
        }
        ?>
        <section class="arka-bundle-section" id="routine">
            <div class="arka-container">
                <div class="arka-bundle-card">
                    <div class="arka-bundle-media">
                        <img src="<?php echo esc_url( $hero_img ); ?>" alt="<?php echo esc_attr( $s['title'] ); ?>" loading="lazy" />
                    </div>
                    <div class="arka-bundle-content">
                        <?php if ( ! empty( $s['eyebrow'] ) ) : ?>
                            <span class="arka-eyebrow"><?php echo esc_html( $s['eyebrow'] ); ?></span>
                        <?php endif; ?>
                        <h2 class="arka-bundle-title"><?php echo esc_html( $s['title'] ); ?></h2>
                        <p class="arka-bundle-sub"><?php echo esc_html( $s['subtitle'] ); ?></p>

                        <div class="arka-bundle-steps">
                            <?php foreach ( $steps as $st ) :
                                $thumb = ! empty( $st['item_image']['url'] ) ? $st['item_image']['url'] : ARKA_THEME_URI . '/assets/images/d3_glass_hero_serum_1796507181432.jpg';
                                ?>
                                <div class="arka-bundle-step">
                                    <img src="<?php echo esc_url( $thumb ); ?>" alt="<?php echo esc_attr( $st['item_title'] ); ?>" />
                                    <div class="arka-bundle-step-info">
                                        <span class="arka-step-tag"><?php echo esc_html( $st['step_label'] ); ?></span>
                                        <strong><?php echo esc_html( $st['item_title'] ); ?></strong>
                                    </div>
                                    <span class="arka-bundle-step-price tabular-nums"><?php echo esc_html( $st['item_price'] ); ?></span>
                                </div>
                            <?php endforeach; ?>
                        </div>

                        <button
                            type="button"
                            class="arka-btn-primary arka-add-bundle-btn"
                            data-demo="<?php echo esc_attr( $active_demo ); ?>"
                            data-product-ids="<?php echo esc_attr( wp_json_encode( $bundle_ids ) ); ?>"
                        >
                            <?php echo esc_html( $s['cta_text'] ); ?>
                        </button>
                    </div>
                </div>
            </div>
        </section>
        <?php
    }
}
