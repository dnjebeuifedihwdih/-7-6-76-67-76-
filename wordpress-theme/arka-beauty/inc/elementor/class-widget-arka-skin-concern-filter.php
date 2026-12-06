<?php
/**
 * Arka Micro Widget #40: Skin Concern Filter Bar
 */
use Elementor\Controls_Manager;
use Elementor\Repeater;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Skin_Concern_Filter extends Arka_Base_Widget {
    public function get_name() { return 'arka_skin_concern_filter'; }
    public function get_title() { return esc_html__( 'فیلتر دغدغه‌های پوست و مو', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-filter'; }
    public function get_categories() { return [ 'arka-studio-shop', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'گزینه‌های نیاز پوست' ] );
        $this->add_control( 'heading', [ 'label' => 'تیتر بخش', 'type' => Controls_Manager::TEXT, 'default' => 'انتخاب محصول بر اساس نیاز پوست و مو' ] );
        $rep = new Repeater();
        $rep->add_control( 'title', [ 'label' => 'نیاز پوستی', 'type' => Controls_Manager::TEXT, 'default' => 'ضدلک و روشن‌کننده' ] );
        $rep->add_control( 'sub', [ 'label' => 'ترکیب پیشنهادی', 'type' => Controls_Manager::TEXT, 'default' => 'ویتامین C + زعفران' ] );
        $rep->add_control( 'url', [ 'label' => 'لینک محصولات', 'type' => Controls_Manager::URL, 'default' => [ 'url' => '#catalog' ] ] );
        $this->add_control(
            'concerns',
            [
                'label'       => 'دغدغه‌ها',
                'type'        => Controls_Manager::REPEATER,
                'fields'      => $rep->get_controls(),
                'title_field' => '{{{ title }}}',
                'default'     => [
                    [ 'title' => 'ضدلک و روشن‌کننده', 'sub' => 'نیاسینامید + عصاره زعفران' ],
                    [ 'title' => 'آبرسان عمقی و دهیدراته', 'sub' => 'هیالورونیک اسید ۵ وزن' ],
                    [ 'title' => 'کنترل منافذ و جوش', 'sub' => 'سالیسیلیک + نیاسینامید' ],
                    [ 'title' => 'ترمیم و ضدریزش مو', 'sub' => 'روغن آرگان + کافئین' ],
                ],
            ]
        );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-concern-pill', '#C81E3D' );
    }

    protected function render() {
        $s    = $this->get_settings_for_display();
        $list = ! empty( $s['concerns'] ) && is_array( $s['concerns'] ) ? $s['concerns'] : [];
        ?>
        <section class="arka-concerns-section" id="concerns">
            <div class="arka-container">
                <div class="arka-section-head">
                    <h2 class="arka-section-title"><?php echo esc_html( $s['heading'] ); ?></h2>
                </div>
                <div class="arka-concerns-grid">
                    <?php foreach ( $list as $c ) : ?>
                        <a href="<?php echo esc_url( $c['url']['url'] ?? '#catalog' ); ?>" class="arka-concern-pill arka-micro-box">
                            <strong class="arka-accent-text"><?php echo esc_html( $c['title'] ); ?></strong>
                            <span><?php echo esc_html( $c['sub'] ); ?></span>
                        </a>
                    <?php endforeach; ?>
                </div>
            </div>
        </section>
        <?php
    }
}
