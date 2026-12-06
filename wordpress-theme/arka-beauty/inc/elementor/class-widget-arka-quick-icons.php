<?php
/**
 * Arka Studio Widget: Quick Icons & Category Shortcut Tiles
 *
 * @package Arka_Beauty
 */

use Elementor\Controls_Manager;
use Elementor\Repeater;
use Elementor\Widget_Base;

defined( 'ABSPATH' ) || exit;

class Arka_Widget_Quick_Icons extends Widget_Base {

    public function get_name() {
        return 'arka_quick_icons';
    }

    public function get_title() {
        return esc_html__( 'نوار آیکون و دسته‌بندی‌های سریع آرکا', 'arka-beauty' );
    }

    public function get_icon() {
        return 'eicon-gallery-grid';
    }

    public function get_categories() {
        return [ 'arka-studio' ];
    }

    protected function register_controls() {
        $this->start_controls_section(
            'section_icons',
            [
                'label' => esc_html__( 'آیتم‌های دسترسی سریع', 'arka-beauty' ),
                'tab'   => Controls_Manager::TAB_CONTENT,
            ]
        );

        $rep = new Repeater();
        $rep->add_control(
            'label',
            [
                'label'   => esc_html__( 'عنوان', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'مراقبت پوست',
            ]
        );
        $rep->add_control(
            'image',
            [
                'label'   => esc_html__( 'تصویر', 'arka-beauty' ),
                'type'    => Controls_Manager::MEDIA,
                'default' => [ 'url' => ARKA_THEME_URI . '/assets/images/hero_campaign_skin_1796501658943.jpg' ],
            ]
        );
        $rep->add_control(
            'bg_color',
            [
                'label'   => esc_html__( 'رنگ پس‌زمینه کارت', 'arka-beauty' ),
                'type'    => Controls_Manager::COLOR,
                'default' => '#FDF2F8',
            ]
        );
        $rep->add_control(
            'link',
            [
                'label'   => esc_html__( 'لینک مقصد', 'arka-beauty' ),
                'type'    => Controls_Manager::URL,
                'default' => [ 'url' => '/shop/' ],
            ]
        );

        $this->add_control(
            'items',
            [
                'label'       => esc_html__( 'لیست دسته‌ها', 'arka-beauty' ),
                'type'        => Controls_Manager::REPEATER,
                'fields'      => $rep->get_controls(),
                'title_field' => '{{{ label }}}',
                'default'     => [
                    [ 'label' => 'آرایش لب', 'bg_color' => '#FFF1F5', 'image' => [ 'url' => ARKA_THEME_URI . '/assets/images/hero_campaign_lip_1796501659288.jpg' ] ],
                    [ 'label' => 'ضدآفتاب', 'bg_color' => '#EFF6FF', 'image' => [ 'url' => ARKA_THEME_URI . '/assets/images/prod_sunscreen_cream_1796502504087.jpg' ] ],
                    [ 'label' => 'سرم و آبرسان', 'bg_color' => '#ECFDF5', 'image' => [ 'url' => ARKA_THEME_URI . '/assets/images/d3_glass_hero_serum_1796507181432.jpg' ] ],
                    [ 'label' => 'عطر و ادکلن', 'bg_color' => '#F5F3FF', 'image' => [ 'url' => ARKA_THEME_URI . '/assets/images/prod_perfume_flacon_1796502504443.jpg' ] ],
                    [ 'label' => 'آرایش چشم', 'bg_color' => '#FFF7ED', 'image' => [ 'url' => ARKA_THEME_URI . '/assets/images/hero_campaign_eye_1796501660978.jpg' ] ],
                    [ 'label' => 'مراقبت مو', 'bg_color' => '#FFF1F2', 'image' => [ 'url' => ARKA_THEME_URI . '/assets/images/prod_hair_argan_brushes_1796502504228.jpg' ] ],
                ],
            ]
        );

        $this->end_controls_section();
    }

    protected function render() {
        $s     = $this->get_settings_for_display();
        $items = ! empty( $s['items'] ) && is_array( $s['items'] ) ? $s['items'] : [];
        ?>
        <section class="arka-quick-icons-section">
            <div class="arka-container">
                <div class="arka-quick-icons-grid">
                    <?php foreach ( $items as $it ) :
                        $img = ! empty( $it['image']['url'] ) ? $it['image']['url'] : ARKA_THEME_URI . '/assets/images/hero_campaign_skin_1796501658943.jpg';
                        $bg  = ! empty( $it['bg_color'] ) ? $it['bg_color'] : '#FDF2F8';
                        $url = ! empty( $it['link']['url'] ) ? $it['link']['url'] : '#catalog';
                        ?>
                        <a href="<?php echo esc_url( $url ); ?>" class="arka-quick-tile">
                            <span class="arka-quick-tile-img" style="background-color: <?php echo esc_attr( $bg ); ?>;">
                                <img src="<?php echo esc_url( $img ); ?>" alt="<?php echo esc_attr( $it['label'] ); ?>" loading="lazy" />
                            </span>
                            <span class="arka-quick-tile-label"><?php echo esc_html( $it['label'] ); ?></span>
                        </a>
                    <?php endforeach; ?>
                </div>
            </div>
        </section>
        <?php
    }
}
