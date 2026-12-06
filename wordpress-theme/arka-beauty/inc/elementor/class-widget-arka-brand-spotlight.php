<?php
/**
 * Arka Studio Widget: Brand Spotlight Strip + Show All Card
 *
 * @package Arka_Beauty
 */

use Elementor\Controls_Manager;
use Elementor\Repeater;
use Elementor\Widget_Base;

defined( 'ABSPATH' ) || exit;

class Arka_Widget_Brand_Spotlight extends Widget_Base {

    public function get_name() {
        return 'arka_brand_spotlight';
    }

    public function get_title() {
        return esc_html__( 'نوار برندهای منتخب و ویترین برند', 'arka-beauty' );
    }

    public function get_icon() {
        return 'eicon-logo';
    }

    public function get_categories() {
        return [ 'arka-studio' ];
    }

    protected function register_controls() {
        $this->start_controls_section(
            'section_brands',
            [
                'label' => esc_html__( 'لیست برندها', 'arka-beauty' ),
                'tab'   => Controls_Manager::TAB_CONTENT,
            ]
        );

        $this->add_control(
            'title',
            [
                'label'   => esc_html__( 'عنوان بخش', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'محبوب‌ترین برندهای فروشگاه',
            ]
        );

        $rep = new Repeater();
        $rep->add_control(
            'brand_fa',
            [
                'label'   => esc_html__( 'نام فارسی برند', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'سروین',
            ]
        );
        $rep->add_control(
            'brand_en',
            [
                'label'   => esc_html__( 'نام لاتین برند', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'SARVIN',
            ]
        );
        $rep->add_control(
            'accent',
            [
                'label'   => esc_html__( 'رنگ برند', 'arka-beauty' ),
                'type'    => Controls_Manager::COLOR,
                'default' => '#B8156B',
            ]
        );
        $rep->add_control(
            'link',
            [
                'label'   => esc_html__( 'لینک آرشیو برند', 'arka-beauty' ),
                'type'    => Controls_Manager::URL,
                'default' => [ 'url' => '/shop/' ],
            ]
        );

        $this->add_control(
            'brands',
            [
                'label'       => esc_html__( 'برندها', 'arka-beauty' ),
                'type'        => Controls_Manager::REPEATER,
                'fields'      => $rep->get_controls(),
                'title_field' => '{{{ brand_fa }}}',
                'default'     => [
                    [ 'brand_fa' => 'سروین', 'brand_en' => 'SARVIN', 'accent' => '#C81E3D' ],
                    [ 'brand_fa' => 'نیلوفر لاب', 'brand_en' => 'NILOUFAR LAB', 'accent' => '#B8156B' ],
                    [ 'brand_fa' => 'آریا رز', 'brand_en' => 'ARIA ROSE', 'accent' => '#E11D6C' ],
                    [ 'brand_fa' => 'کاشان بوستانیکال', 'brand_en' => 'KASHAN BOTANICAL', 'accent' => '#0F766E' ],
                    [ 'brand_fa' => 'شاینا پپتاید', 'brand_en' => 'SHAINA LAB', 'accent' => '#7C3AED' ],
                    [ 'brand_fa' => 'آتلیه نوآر', 'brand_en' => 'ATELIER NOIR', 'accent' => '#1E141B' ],
                ],
            ]
        );

        $this->end_controls_section();
    }

    protected function render() {
        $s      = $this->get_settings_for_display();
        $brands = ! empty( $s['brands'] ) && is_array( $s['brands'] ) ? $s['brands'] : [];
        ?>
        <section class="arka-brands-section" id="brands">
            <div class="arka-container">
                <?php if ( ! empty( $s['title'] ) ) : ?>
                    <div class="arka-section-head">
                        <h2 class="arka-section-title"><?php echo esc_html( $s['title'] ); ?></h2>
                    </div>
                <?php endif; ?>

                <div class="arka-brands-grid">
                    <?php foreach ( $brands as $b ) : ?>
                        <a href="<?php echo esc_url( $b['link']['url'] ?? '/shop/' ); ?>" class="arka-brand-tile">
                            <span class="arka-brand-en" style="color: <?php echo esc_attr( $b['accent'] ?? '#B8156B' ); ?>;" dir="ltr">
                                <?php echo esc_html( $b['brand_en'] ); ?>
                            </span>
                            <span class="arka-brand-fa"><?php echo esc_html( $b['brand_fa'] ); ?></span>
                        </a>
                    <?php endforeach; ?>
                </div>
            </div>
        </section>
        <?php
    }
}
