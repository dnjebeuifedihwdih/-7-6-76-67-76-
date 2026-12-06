<?php
/**
 * Arka Micro Widget #24: Single Story Circle (Move/Edit Individually)
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Single_Story_Card extends Arka_Base_Widget {
    public function get_name() { return 'arka_single_story_card'; }
    public function get_title() { return esc_html__( 'تک‌استوری دایره‌ای قابل جابه‌جایی', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-image-rollover'; }
    public function get_categories() { return [ 'arka-studio-banners', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'محتوای استوری' ] );
        $this->add_control( 'title', [ 'label' => 'عنوان دایره', 'type' => Controls_Manager::TEXT, 'default' => 'سرم پوست شیشه‌ای' ] );
        $this->add_control( 'kicker', [ 'label' => 'برچسب اسلاید', 'type' => Controls_Manager::TEXT, 'default' => 'پیشنهاد ویژه' ] );
        $this->add_control( 'headline', [ 'label' => 'تیتر تمام‌صفحه', 'type' => Controls_Manager::TEXT, 'default' => 'درخشش آینه‌ای پوست با ۵ وزن هیالورونیک' ] );
        $this->add_control( 'caption', [ 'label' => 'توضیح کوتاه', 'type' => Controls_Manager::TEXTAREA, 'default' => 'جذب سریع ۷ ثانیه‌ای با آبرسانی عمیق.' ] );
        $this->add_control( 'image', [ 'label' => 'تصویر', 'type' => Controls_Manager::MEDIA, 'default' => [ 'url' => ARKA_THEME_URI . '/assets/images/d3_glass_hero_serum_1796507181432.jpg' ] ] );
        $this->add_control( 'ring_color', [ 'label' => 'رنگ حلقه استوری', 'type' => Controls_Manager::COLOR, 'default' => '#E11D6C' ] );
        $this->add_control( 'url', [ 'label' => 'لینک مقصد', 'type' => Controls_Manager::URL, 'default' => [ 'url' => '#catalog' ] ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-story-btn', '#E11D6C' );
    }

    protected function render() {
        $s   = $this->get_settings_for_display();
        $img = ! empty( $s['image']['url'] ) ? $s['image']['url'] : ARKA_THEME_URI . '/assets/images/d3_glass_hero_serum_1796507181432.jpg';
        ?>
        <button
            type="button"
            class="arka-story-btn arka-micro-box"
            data-story-index="0"
            data-story-title="<?php echo esc_attr( $s['title'] ); ?>"
            data-story-kicker="<?php echo esc_attr( $s['kicker'] ); ?>"
            data-story-headline="<?php echo esc_attr( $s['headline'] ); ?>"
            data-story-caption="<?php echo esc_attr( $s['caption'] ); ?>"
            data-story-image="<?php echo esc_url( $img ); ?>"
            data-story-url="<?php echo esc_url( $s['url']['url'] ?? '#catalog' ); ?>"
        >
            <span class="arka-story-ring" style="background: linear-gradient(135deg, <?php echo esc_attr( $s['ring_color'] ); ?>, #FBCFE8);">
                <span class="arka-story-inner">
                    <img src="<?php echo esc_url( $img ); ?>" alt="<?php echo esc_attr( $s['title'] ); ?>" />
                </span>
            </span>
            <span class="arka-story-label"><?php echo esc_html( $s['title'] ); ?></span>
        </button>
        <?php
    }
}
