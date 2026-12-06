<?php
/**
 * Arka Studio Widget: Interactive Unboxed Instagram Stories + Fullscreen RTL Player
 *
 * @package Arka_Beauty
 */

use Elementor\Controls_Manager;
use Elementor\Repeater;
use Elementor\Widget_Base;

defined( 'ABSPATH' ) || exit;

class Arka_Widget_Stories extends Widget_Base {

    public function get_name() {
        return 'arka_stories';
    }

    public function get_title() {
        return esc_html__( 'استوری‌های روز آرکا (اینستاگرامی تمام‌صفحه)', 'arka-beauty' );
    }

    public function get_icon() {
        return 'eicon-slider-album';
    }

    public function get_categories() {
        return [ 'arka-studio' ];
    }

    protected function register_controls() {
        $this->start_controls_section(
            'section_stories',
            [
                'label' => esc_html__( 'لیست استوری‌ها (قابل ویرایش جزئی)', 'arka-beauty' ),
                'tab'   => Controls_Manager::TAB_CONTENT,
            ]
        );

        $this->add_control(
            'story_handle',
            [
                'label'   => esc_html__( 'آیدی صفحه استوری', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => '@arkabeauty3',
            ]
        );

        $repeater = new Repeater();
        $repeater->add_control(
            'title',
            [
                'label'   => esc_html__( 'عنوان دایره استوری', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'سرم پوست شیشه‌ای',
            ]
        );
        $repeater->add_control(
            'cover_image',
            [
                'label'   => esc_html__( 'تصویر کاور و اسلاید', 'arka-beauty' ),
                'type'    => Controls_Manager::MEDIA,
                'default' => [ 'url' => ARKA_THEME_URI . '/assets/images/d3_glass_hero_serum_1796507181432.jpg' ],
            ]
        );
        $repeater->add_control(
            'kicker',
            [
                'label'   => esc_html__( 'زیرعنوان بالای تیتر', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'نسل جدید آبرسان',
            ]
        );
        $repeater->add_control(
            'headline',
            [
                'label'   => esc_html__( 'تیتر اسلاید', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'درخشش آینه‌ای پوست با ۵ وزن هیالورونیک خالص',
            ]
        );
        $repeater->add_control(
            'caption',
            [
                'label'   => esc_html__( 'توضیح کوتاه اسلاید', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXTAREA,
                'default' => 'جذب سریع ۷ ثانیه‌ای با آبرسانی عمیق و بدون چسبندگی.',
            ]
        );
        $repeater->add_control(
            'ring_from',
            [
                'label'   => esc_html__( 'رنگ شروع حلقه', 'arka-beauty' ),
                'type'    => Controls_Manager::COLOR,
                'default' => '#EC4899',
            ]
        );
        $repeater->add_control(
            'ring_to',
            [
                'label'   => esc_html__( 'رنگ پایان حلقه', 'arka-beauty' ),
                'type'    => Controls_Manager::COLOR,
                'default' => '#FBCFE8',
            ]
        );
        $repeater->add_control(
            'cta_url',
            [
                'label'   => esc_html__( 'لینک محصول مرتبط', 'arka-beauty' ),
                'type'    => Controls_Manager::URL,
                'default' => [ 'url' => '/shop/' ],
            ]
        );

        $this->add_control(
            'stories',
            [
                'label'       => esc_html__( 'آیتم‌های استوری', 'arka-beauty' ),
                'type'        => Controls_Manager::REPEATER,
                'fields'      => $repeater->get_controls(),
                'title_field' => '{{{ title }}}',
                'default'     => [
                    [
                        'title'       => 'سرم پوست شیشه‌ای',
                        'kicker'      => 'پرفروش هفته',
                        'headline'    => 'درخشش آینه‌ای با سرم ۵ وزن هیالورونیک',
                        'cover_image' => [ 'url' => ARKA_THEME_URI . '/assets/images/d3_glass_hero_serum_1796507181432.jpg' ],
                        'ring_from'   => '#EC4899',
                        'ring_to'     => '#FBCFE8',
                    ],
                    [
                        'title'       => 'تینت آینه‌ای لب',
                        'kicker'      => 'کالکشن لب',
                        'headline'    => 'روغن لب پپتایدی رز کوارتز بدون چسبندگی',
                        'cover_image' => [ 'url' => ARKA_THEME_URI . '/assets/images/d3_glass_lip_gloss_1796507181156.jpg' ],
                        'ring_from'   => '#DB2777',
                        'ring_to'     => '#F9A8D4',
                    ],
                    [
                        'title'       => 'ضدآفتاب نامرئی',
                        'kicker'      => 'مراقبت روزانه',
                        'headline'    => 'فلوئید SPF50+ بی‌رنگ مناسب زیر آرایش',
                        'cover_image' => [ 'url' => ARKA_THEME_URI . '/assets/images/prod_sunscreen_cream_1796502504087.jpg' ],
                        'ring_from'   => '#F472B6',
                        'ring_to'     => '#FDE68A',
                    ],
                    [
                        'title'       => 'ادوپرفیوم زعفران',
                        'kicker'      => 'کلکسیونی',
                        'headline'    => 'نت گرم زعفران قائنات و رز کاشان',
                        'cover_image' => [ 'url' => ARKA_THEME_URI . '/assets/images/prod_perfume_flacon_1796502504443.jpg' ],
                        'ring_from'   => '#881337',
                        'ring_to'     => '#F43F5E',
                    ],
                ],
            ]
        );

        $this->end_controls_section();
    }

    protected function render() {
        $s       = $this->get_settings_for_display();
        $stories = ! empty( $s['stories'] ) && is_array( $s['stories'] ) ? $s['stories'] : [];
        $handle  = ! empty( $s['story_handle'] ) ? $s['story_handle'] : '@arkabeauty';
        ?>
        <section class="arka-stories-section" data-handle="<?php echo esc_attr( $handle ); ?>">
            <div class="arka-container">
                <div class="arka-stories-bar">
                    <?php foreach ( $stories as $idx => $st ) :
                        $img = ! empty( $st['cover_image']['url'] ) ? $st['cover_image']['url'] : ARKA_THEME_URI . '/assets/images/d3_glass_hero_serum_1796507181432.jpg';
                        $r1  = ! empty( $st['ring_from'] ) ? $st['ring_from'] : '#E11D6C';
                        $r2  = ! empty( $st['ring_to'] ) ? $st['ring_to'] : '#FBCFE8';
                        $url = ! empty( $st['cta_url']['url'] ) ? $st['cta_url']['url'] : '/shop/';
                        ?>
                        <button
                            type="button"
                            class="arka-story-btn"
                            data-story-index="<?php echo esc_attr( $idx ); ?>"
                            data-story-title="<?php echo esc_attr( $st['title'] ); ?>"
                            data-story-kicker="<?php echo esc_attr( $st['kicker'] ); ?>"
                            data-story-headline="<?php echo esc_attr( $st['headline'] ); ?>"
                            data-story-caption="<?php echo esc_attr( $st['caption'] ); ?>"
                            data-story-image="<?php echo esc_url( $img ); ?>"
                            data-story-url="<?php echo esc_url( $url ); ?>"
                        >
                            <span class="arka-story-ring" style="background: linear-gradient(135deg, <?php echo esc_attr( $r1 ); ?>, <?php echo esc_attr( $r2 ); ?>);">
                                <span class="arka-story-inner">
                                    <img src="<?php echo esc_url( $img ); ?>" alt="<?php echo esc_attr( $st['title'] ); ?>" />
                                </span>
                            </span>
                            <span class="arka-story-label"><?php echo esc_html( $st['title'] ); ?></span>
                        </button>
                    <?php endforeach; ?>
                </div>
            </div>
        </section>
        <?php
    }
}
