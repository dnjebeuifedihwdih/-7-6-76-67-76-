<?php
/**
 * Arka Studio Widget: Verified Customer Reviews & UGC Community Gallery
 *
 * @package Arka_Beauty
 */

use Elementor\Controls_Manager;
use Elementor\Repeater;
use Elementor\Widget_Base;

defined( 'ABSPATH' ) || exit;

class Arka_Widget_Reviews_Ugc extends Widget_Base {

    public function get_name() {
        return 'arka_reviews_ugc';
    }

    public function get_title() {
        return esc_html__( 'نظرات خریداران و گالری اینستاگرامی (UGC)', 'arka-beauty' );
    }

    public function get_icon() {
        return 'eicon-review';
    }

    public function get_categories() {
        return [ 'arka-studio' ];
    }

    protected function register_controls() {
        $this->start_controls_section(
            'section_reviews',
            [
                'label' => esc_html__( 'نظرات مشتریان', 'arka-beauty' ),
                'tab'   => Controls_Manager::TAB_CONTENT,
            ]
        );

        $this->add_control(
            'heading',
            [
                'label'   => esc_html__( 'تیتر نظرات', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'تجربه واقعی مشتریان آرکا بیوتی',
            ]
        );

        $rev = new Repeater();
        $rev->add_control(
            'author',
            [
                'label'   => esc_html__( 'نام خریدار', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'مهسا تهرانی',
            ]
        );
        $rev->add_control(
            'skin_type',
            [
                'label'   => esc_html__( 'نوع پوست و محصول', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'پوست مختلط · سرم هیالورونیک',
            ]
        );
        $rev->add_control(
            'quote',
            [
                'label'   => esc_html__( 'متن دیدگاه', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXTAREA,
                'default' => 'بسته‌بندی بسیار شیک و ارسال سریع داشت. بعد از دو هفته پوستم شفاف‌تر و نرم‌تر شده است.',
            ]
        );

        $this->add_control(
            'reviews',
            [
                'label'       => esc_html__( 'فهرست نظرات', 'arka-beauty' ),
                'type'        => Controls_Manager::REPEATER,
                'fields'      => $rev->get_controls(),
                'title_field' => '{{{ author }}}',
                'default'     => [
                    [
                        'author'    => 'نگار فرهادی',
                        'skin_type' => 'پوست مختلط · سرم شفاف‌کننده',
                        'quote'     => 'بافت خیلی سبکی دارد و اصلاً زیر کرم‌‌پودر جمع نمی‌شود. ارسال همان‌روز انجام شد.',
                    ],
                    [
                        'author'    => 'سارا رضایی',
                        'skin_type' => 'پوست خشک · کرم سرامید',
                        'quote'     => 'ضمانت اصالت و تاریخ انقضای تازه خیلی برای من مهم بود که هر دو عالی بودند.',
                    ],
                    [
                        'author'    => 'پریسا کاظمی',
                        'skin_type' => 'موی رنگ‌شده · اکسیر آرگان',
                        'quote'     => 'وز موها را کامل گرفت و بوی ملایمی دارد بدون اینکه مو را چرب کند.',
                    ],
                ],
            ]
        );

        $this->end_controls_section();

        $this->start_controls_section(
            'section_ugc',
            [
                'label' => esc_html__( 'گالری اینستاگرامی (تصاویر مشتریان)', 'arka-beauty' ),
                'tab'   => Controls_Manager::TAB_CONTENT,
            ]
        );

        $ugc = new Repeater();
        $ugc->add_control(
            'handle',
            [
                'label'   => esc_html__( 'آیدی', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => '@arkabeauty',
            ]
        );
        $ugc->add_control(
            'image',
            [
                'label'   => esc_html__( 'تصویر', 'arka-beauty' ),
                'type'    => Controls_Manager::MEDIA,
                'default' => [ 'url' => ARKA_THEME_URI . '/assets/images/d2_ugc_pop_flatlay_1796503038963.jpg' ],
            ]
        );

        $this->add_control(
            'ugc_items',
            [
                'label'       => esc_html__( 'تصاویر گالری', 'arka-beauty' ),
                'type'        => Controls_Manager::REPEATER,
                'fields'      => $ugc->get_controls(),
                'title_field' => '{{{ handle }}}',
                'default'     => [
                    [ 'handle' => '@niloo_routine', 'image' => [ 'url' => ARKA_THEME_URI . '/assets/images/d2_ugc_pop_flatlay_1796503038963.jpg' ] ],
                    [ 'handle' => '@elham.skin', 'image' => [ 'url' => ARKA_THEME_URI . '/assets/images/d2_saffron_botanical_flatlay_1796573106504.jpg' ] ],
                    [ 'handle' => '@mina_gloss', 'image' => [ 'url' => ARKA_THEME_URI . '/assets/images/d3_gloss_swatch_texture_1796573105313.jpg' ] ],
                    [ 'handle' => '@tara_atelier', 'image' => [ 'url' => ARKA_THEME_URI . '/assets/images/d2_lux_lip_editorial_1796504476738.jpg' ] ],
                ],
            ]
        );

        $this->end_controls_section();
    }

    protected function render() {
        $s         = $this->get_settings_for_display();
        $reviews   = ! empty( $s['reviews'] ) && is_array( $s['reviews'] ) ? $s['reviews'] : [];
        $ugc_items = ! empty( $s['ugc_items'] ) && is_array( $s['ugc_items'] ) ? $s['ugc_items'] : [];
        ?>
        <section class="arka-reviews-section" id="reviews">
            <div class="arka-container">
                <?php if ( ! empty( $s['heading'] ) ) : ?>
                    <div class="arka-section-head">
                        <h2 class="arka-section-title"><?php echo esc_html( $s['heading'] ); ?></h2>
                    </div>
                <?php endif; ?>

                <div class="arka-reviews-grid">
                    <?php foreach ( $reviews as $rev ) : ?>
                        <article class="arka-review-card">
                            <div class="arka-review-stars" aria-label="امتیاز ۵ از ۵">★★★★★</div>
                            <p class="arka-review-quote"><?php echo esc_html( $rev['quote'] ); ?></p>
                            <div class="arka-review-meta">
                                <strong><?php echo esc_html( $rev['author'] ); ?></strong>
                                <span><?php echo esc_html( $rev['skin_type'] ); ?></span>
                            </div>
                        </article>
                    <?php endforeach; ?>
                </div>

                <?php if ( ! empty( $ugc_items ) ) : ?>
                    <div class="arka-ugc-grid">
                        <?php foreach ( $ugc_items as $u ) :
                            $img = ! empty( $u['image']['url'] ) ? $u['image']['url'] : ARKA_THEME_URI . '/assets/images/d2_ugc_pop_flatlay_1796503038963.jpg';
                            ?>
                            <div class="arka-ugc-tile">
                                <img src="<?php echo esc_url( $img ); ?>" alt="<?php echo esc_attr( $u['handle'] ); ?>" loading="lazy" />
                                <span class="arka-ugc-handle" dir="ltr"><?php echo esc_html( $u['handle'] ); ?></span>
                            </div>
                        <?php endforeach; ?>
                    </div>
                <?php endif; ?>
            </div>
        </section>
        <?php
    }
}
