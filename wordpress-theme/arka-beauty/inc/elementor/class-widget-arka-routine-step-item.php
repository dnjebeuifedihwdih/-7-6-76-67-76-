<?php
/**
 * Arka Micro Widget #37: Individual Routine Step Row
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Routine_Step_Item extends Arka_Base_Widget {
    public function get_name() { return 'arka_routine_step_item'; }
    public function get_title() { return esc_html__( 'کارت تک‌مرحله روتین پوست و مو', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-bullet-list'; }
    public function get_categories() { return [ 'arka-studio-shop', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'اطلاعات مرحله' ] );
        $this->add_control( 'step_tag', [ 'label' => 'شماره مرحله', 'type' => Controls_Manager::TEXT, 'default' => 'مرحله ۱ · پاکسازی' ] );
        $this->add_control( 'title', [ 'label' => 'عنوان محصول', 'type' => Controls_Manager::TEXT, 'default' => 'ژل شستشوی ملایم اسید آمینه' ] );
        $this->add_control( 'price', [ 'label' => 'قیمت نمایشی', 'type' => Controls_Manager::TEXT, 'default' => '۷۴۰٬۰۰۰ تومان' ] );
        $this->add_control( 'image', [ 'label' => 'تصویر', 'type' => Controls_Manager::MEDIA, 'default' => [ 'url' => ARKA_THEME_URI . '/assets/images/d3_glass_hero_serum_1796507181432.jpg' ] ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-bundle-step', '#B8156B' );
    }

    protected function render() {
        $s   = $this->get_settings_for_display();
        $img = ! empty( $s['image']['url'] ) ? $s['image']['url'] : ARKA_THEME_URI . '/assets/images/d3_glass_hero_serum_1796507181432.jpg';
        ?>
        <div class="arka-bundle-step arka-micro-box">
            <img src="<?php echo esc_url( $img ); ?>" alt="<?php echo esc_attr( $s['title'] ); ?>" />
            <div class="arka-bundle-step-info">
                <span class="arka-step-tag arka-accent-text"><?php echo esc_html( $s['step_tag'] ); ?></span>
                <strong><?php echo esc_html( $s['title'] ); ?></strong>
            </div>
            <span class="arka-bundle-step-price tabular-nums"><?php echo esc_html( $s['price'] ); ?></span>
        </div>
        <?php
    }
}
