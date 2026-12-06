<?php
/**
 * Arka Micro Widget #41: Texture & Swatch Studio Showcase
 */
use Elementor\Controls_Manager;
use Elementor\Repeater;
defined( 'ABSPATH' ) || exit;

class Arka_Widget_Texture_Studio extends Arka_Base_Widget {
    public function get_name() { return 'arka_texture_studio'; }
    public function get_title() { return esc_html__( 'استودیو بافت و سواتچ محصولات', 'arka-beauty' ); }
    public function get_icon() { return 'eicon-paint-brush'; }
    public function get_categories() { return [ 'arka-studio-shop', 'arka-studio' ]; }

    protected function register_controls() {
        $this->start_controls_section( 'sec', [ 'label' => 'کارت‌های بافت' ] );
        $this->add_control( 'heading', [ 'label' => 'تیتر بخش', 'type' => Controls_Manager::TEXT, 'default' => 'تجربه واقعی بافت و پیگمنت محصولات' ] );
        $rep = new Repeater();
        $rep->add_control( 'title', [ 'label' => 'نام بافت', 'type' => Controls_Manager::TEXT, 'default' => 'بافت ژل-کرم آبرسان' ] );
        $rep->add_control( 'note', [ 'label' => 'توضیح حسی', 'type' => Controls_Manager::TEXT, 'default' => 'جذب فوری بدون رد چربی و برق اضافه' ] );
        $rep->add_control( 'image', [ 'label' => 'تصویر بافت', 'type' => Controls_Manager::MEDIA, 'default' => [ 'url' => ARKA_THEME_URI . '/assets/images/d3_gloss_swatch_texture_1796573105313.jpg' ] ] );
        $this->add_control(
            'textures',
            [
                'label'       => 'بافت‌ها',
                'type'        => Controls_Manager::REPEATER,
                'fields'      => $rep->get_controls(),
                'title_field' => '{{{ title }}}',
                'default'     => [
                    [ 'title' => 'سواتچ تینت مخملی لب', 'note' => 'پیگمنت خالص و درخشش ابریشمی', 'image' => [ 'url' => ARKA_THEME_URI . '/assets/images/d3_gloss_swatch_texture_1796573105313.jpg' ] ],
                    [ 'title' => 'بافت شیشه‌ای سرم هیالورونیک', 'note' => 'نفوذ سریع به لایه‌های زیرین پوست', 'image' => [ 'url' => ARKA_THEME_URI . '/assets/images/d3_glass_hero_serum_1796507181432.jpg' ] ],
                    [ 'title' => 'کرم سبک سرامید روزانه', 'note' => 'بافت مخملی ترمیم‌کننده سد لیپیدی', 'image' => [ 'url' => ARKA_THEME_URI . '/assets/images/d3_glass_cream_jar_1796507181228.jpg' ] ],
                ],
            ]
        );
        $this->end_controls_section();
        $this->add_common_style_section( '{{WRAPPER}} .arka-texture-card', '#B8156B' );
    }

    protected function render() {
        $s    = $this->get_settings_for_display();
        $list = ! empty( $s['textures'] ) && is_array( $s['textures'] ) ? $s['textures'] : [];
        ?>
        <section class="arka-texture-section" id="texture-studio">
            <div class="arka-container">
                <div class="arka-section-head">
                    <h2 class="arka-section-title"><?php echo esc_html( $s['heading'] ); ?></h2>
                </div>
                <div class="arka-reviews-grid">
                    <?php foreach ( $list as $t ) :
                        $img = ! empty( $t['image']['url'] ) ? $t['image']['url'] : ARKA_THEME_URI . '/assets/images/d3_gloss_swatch_texture_1796573105313.jpg';
                        ?>
                        <div class="arka-texture-card arka-micro-box">
                            <div class="arka-texture-img">
                                <img src="<?php echo esc_url( $img ); ?>" alt="<?php echo esc_attr( $t['title'] ); ?>" loading="lazy" />
                            </div>
                            <div class="arka-texture-body">
                                <h3><?php echo esc_html( $t['title'] ); ?></h3>
                                <p><?php echo esc_html( $t['note'] ); ?></p>
                            </div>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>
        </section>
        <?php
    }
}
