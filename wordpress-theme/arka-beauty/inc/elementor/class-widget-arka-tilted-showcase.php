<?php
/**
 * Arka Studio Widget: Tilted Showcase (Demo 2 Angled Scroll Cards + Demo 3 4-Col Studio Portraits)
 *
 * @package Arka_Beauty
 */

use Elementor\Controls_Manager;
use Elementor\Repeater;
use Elementor\Widget_Base;

defined( 'ABSPATH' ) || exit;

class Arka_Widget_Tilted_Showcase extends Widget_Base {

    public function get_name() {
        return 'arka_tilted_showcase';
    }

    public function get_title() {
        return esc_html__( 'ویترین کارت‌های کج و استودیویی آرکا', 'arka-beauty' );
    }

    public function get_icon() {
        return 'eicon-gallery-grid';
    }

    public function get_categories() {
        return [ 'arka-studio' ];
    }

    protected function register_controls() {
        $this->start_controls_section(
            'section_showcase',
            [
                'label' => esc_html__( 'تنظیمات چیدمان و کارت‌ها', 'arka-beauty' ),
                'tab'   => Controls_Manager::TAB_CONTENT,
            ]
        );

        $this->add_control(
            'heading',
            [
                'label'   => esc_html__( 'تیتر بخش', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'انتخاب‌های تخصصی برای پوست و مو',
            ]
        );

        $this->add_control(
            'layout_variant',
            [
                'label'   => esc_html__( 'نوع چیدمان', 'arka-beauty' ),
                'type'    => Controls_Manager::SELECT,
                'default' => 'studio_portraits',
                'options' => [
                    'tilted_cards'     => esc_html__( 'کارت‌های کج و زاویه‌دار (ویژه دمو ۲)', 'arka-beauty' ),
                    'studio_portraits' => esc_html__( 'کارت‌های استودیویی ۴ ستونه (ویژه دمو ۳)', 'arka-beauty' ),
                ],
            ]
        );

        $rep = new Repeater();
        $rep->add_control(
            'title',
            [
                'label'   => esc_html__( 'تیتر کارت', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'سرم نیاسینامید ۱۰٪ روشن‌کننده',
            ]
        );
        $rep->add_control(
            'subtitle',
            [
                'label'   => esc_html__( 'توضیح کوتاه زیر تیتر', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'کنترل منافذ، روشن‌کننده و کاهش لک‌های تیره',
            ]
        );
        $rep->add_control(
            'badge',
            [
                'label'   => esc_html__( 'برچسب بالای کارت', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'محبوب',
            ]
        );
        $rep->add_control(
            'image',
            [
                'label'   => esc_html__( 'تصویر کارت', 'arka-beauty' ),
                'type'    => Controls_Manager::MEDIA,
                'default' => [ 'url' => ARKA_THEME_URI . '/assets/images/d3_glass_hero_serum_1796507181432.jpg' ],
            ]
        );
        $rep->add_control(
            'tilt_deg',
            [
                'label'   => esc_html__( 'زاویه کجی کارت (درجه)', 'arka-beauty' ),
                'type'    => Controls_Manager::NUMBER,
                'default' => 0,
                'min'     => -8,
                'max'     => 8,
            ]
        );
        $rep->add_control(
            'url',
            [
                'label'   => esc_html__( 'لینک مقصد', 'arka-beauty' ),
                'type'    => Controls_Manager::URL,
                'default' => [ 'url' => '/shop/' ],
            ]
        );

        $this->add_control(
            'cards',
            [
                'label'       => esc_html__( 'کارت‌های نمایشی', 'arka-beauty' ),
                'type'        => Controls_Manager::REPEATER,
                'fields'      => $rep->get_controls(),
                'title_field' => '{{{ title }}}',
                'default'     => [
                    [
                        'title'    => 'شامپو ضد ریزش کافئین و بیوتین',
                        'subtitle' => 'افزایش حجم، ضخامت و استحکام ریشه مو',
                        'badge'    => 'پرفروش',
                        'tilt_deg' => -2,
                        'image'    => [ 'url' => ARKA_THEME_URI . '/assets/images/prod_hair_argan_brushes_1796502504228.jpg' ],
                    ],
                    [
                        'title'    => 'سرم پپتاید ضد چروک و دهیدراته',
                        'subtitle' => 'طراوت و جوانی پوست با سنتز کلاژن و الاستین',
                        'badge'    => 'تخصصی',
                        'tilt_deg' => 2,
                        'image'    => [ 'url' => ARKA_THEME_URI . '/assets/images/d3_glass_hero_serum_1796507181432.jpg' ],
                    ],
                    [
                        'title'    => 'سرم ویتامین سی روشن‌کننده ۱۵٪',
                        'subtitle' => 'درخشش فوری، شفافیت پوست و محو لک‌ها',
                        'badge'    => 'پیشنهاد',
                        'tilt_deg' => -1,
                        'image'    => [ 'url' => ARKA_THEME_URI . '/assets/images/d2_prod_serum_pop_1796503038561.jpg' ],
                    ],
                    [
                        'title'    => 'روغن لب مخملی با عصاره گل رز',
                        'subtitle' => 'نرمی و حجم‌دهی طبیعی بدون چسبندگی',
                        'badge'    => 'جدید',
                        'tilt_deg' => 2,
                        'image'    => [ 'url' => ARKA_THEME_URI . '/assets/images/d3_glass_lip_gloss_1796507181156.jpg' ],
                    ],
                ],
            ]
        );

        $this->end_controls_section();
    }

    protected function render() {
        $s       = $this->get_settings_for_display();
        $variant = ! empty( $s['layout_variant'] ) ? $s['layout_variant'] : 'studio_portraits';
        $cards   = ! empty( $s['cards'] ) && is_array( $s['cards'] ) ? $s['cards'] : [];
        ?>
        <section class="arka-tilted-section arka-variant-<?php echo esc_attr( $variant ); ?>">
            <div class="arka-container">
                <?php if ( ! empty( $s['heading'] ) ) : ?>
                    <div class="arka-section-head">
                        <h2 class="arka-section-title"><?php echo esc_html( $s['heading'] ); ?></h2>
                        <a href="<?php echo esc_url( function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/shop/' ) ); ?>" class="arka-section-more">مشاهده همه</a>
                    </div>
                <?php endif; ?>

                <div class="arka-tilted-grid">
                    <?php foreach ( $cards as $card ) :
                        $img  = ! empty( $card['image']['url'] ) ? $card['image']['url'] : ARKA_THEME_URI . '/assets/images/d3_glass_hero_serum_1796507181432.jpg';
                        $url  = ! empty( $card['url']['url'] ) ? $card['url']['url'] : '/shop/';
                        $deg  = isset( $card['tilt_deg'] ) ? (int) $card['tilt_deg'] : 0;
                        $rot  = ( 'tilted_cards' === $variant ) ? 'style="--arka-tilt: ' . esc_attr( $deg ) . 'deg;"' : '';
                        ?>
                        <a href="<?php echo esc_url( $url ); ?>" class="arka-tilted-card" <?php echo $rot; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
                            <div class="arka-tilted-media">
                                <img src="<?php echo esc_url( $img ); ?>" alt="<?php echo esc_attr( $card['title'] ); ?>" loading="lazy" />
                                <?php if ( ! empty( $card['badge'] ) ) : ?>
                                    <span class="arka-tilted-badge"><?php echo esc_html( $card['badge'] ); ?></span>
                                <?php endif; ?>
                            </div>
                            <div class="arka-tilted-body">
                                <h3><?php echo esc_html( $card['title'] ); ?></h3>
                                <p><?php echo esc_html( $card['subtitle'] ); ?></p>
                            </div>
                        </a>
                    <?php endforeach; ?>
                </div>
            </div>
        </section>
        <?php
    }
}
