<?php
/**
 * Arka Micro Widget #45: Featured Editorial Beauty Article Banner
 */
use Elementor\Controls_Manager;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Journal_Hero_Card extends Arka_Base_Widget {
    public function get_name() { return 'arka_journal_hero_card'; }
    public function get_title() { return esc_html__( 'کارت مقاله ویژه مجله زیبایی', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-post-excerpt'; }
    public function get_categories() { return [ 'arka-studio-pages', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'محتوای مقاله ویژه' ] );
        $this->add_control( 'kicker', [ 'label' => 'برچسب', 'type' => Controls_Manager::TEXT, 'default' => 'مقاله برگزیده هفته' ] );
        $this->add_control( 'title', [ 'label' => 'عنوان مقاله', 'type' => Controls_Manager::TEXT, 'default' => 'راهنمای کامل چیدن روتین پوست شیشه‌ای در ۴ دقیقه' ] );
        $this->add_control( 'excerpt', [ 'label' => 'خلاصه', 'type' => Controls_Manager::TEXTAREA, 'default' => 'چگونه سرم هیالورونیک و کرم سرامید را بدون سنگینی و برق اضافه ترکیب کنیم؟' ] );
        $this->add_control( 'image', [ 'label' => 'تصویر', 'type' => Controls_Manager::MEDIA, 'default' => [ 'url' => ARKA_THEME_URI . '/assets/images/journal_editorial_makeup_1796501661285.jpg' ] ] );
        $this->add_control( 'url', [ 'label' => 'لینک مطالعه', 'type' => Controls_Manager::URL, 'default' => [ 'url' => '#journal' ] ] );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-journal-hero-wrap', '#B8156B' );
    }

    protected function render() {
        $s   = $this->get_settings_for_display();
        $img = ! empty( $s['image']['url'] ) ? $s['image']['url'] : ARKA_THEME_URI . '/assets/images/journal_editorial_makeup_1796501661285.jpg';
        ?>
        <div class="arka-container">
            <div class="arka-bundle-card arka-journal-hero-wrap arka-micro-box">
                <div class="arka-bundle-media">
                    <img src="<?php echo esc_url( $img ); ?>" alt="<?php echo esc_attr( $s['title'] ); ?>" loading="lazy" />
                </div>
                <div class="arka-bundle-content">
                    <span class="arka-eyebrow arka-accent-text"><?php echo esc_html( $s['kicker'] ); ?></span>
                    <h2 class="arka-bundle-title"><?php echo esc_html( $s['title'] ); ?></h2>
                    <p class="arka-bundle-sub"><?php echo esc_html( $s['excerpt'] ); ?></p>
                    <a href="<?php echo esc_url( $s['url']['url'] ?? '#journal' ); ?>" class="arka-hero-cta arka-accent-bg">مطالعه کامل مقاله</a>
                </div>
            </div>
        </div>
        <?php
    }
}
