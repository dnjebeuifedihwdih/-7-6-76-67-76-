<?php
/**
 * Arka Studio Widget: Interactive Accordion FAQ (RTL Smooth Toggle)
 *
 * @package Arka_Beauty
 */

use Elementor\Controls_Manager;
use Elementor\Repeater;
use Elementor\Widget_Base;

defined( 'ABSPATH' ) || exit;

class Arka_Widget_Faq extends Widget_Base {

    public function get_name() {
        return 'arka_faq';
    }

    public function get_title() {
        return esc_html__( 'سوالات متداول کشویی (FAQ) آرکا', 'arka-beauty' );
    }

    public function get_icon() {
        return 'eicon-accordion';
    }

    public function get_categories() {
        return [ 'arka-studio' ];
    }

    protected function register_controls() {
        $this->start_controls_section(
            'section_faq',
            [
                'label' => esc_html__( 'سوالات و پاسخ‌های متداول', 'arka-beauty' ),
                'tab'   => Controls_Manager::TAB_CONTENT,
            ]
        );

        $this->add_control(
            'heading',
            [
                'label'   => esc_html__( 'تیتر بخش', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'سوالات متداول مشتریان',
            ]
        );

        $rep = new Repeater();
        $rep->add_control(
            'question',
            [
                'label'   => esc_html__( 'متن سوال', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'آیا تمامی محصولات دارای ضمانت اصالت و بچ‌کد معتبر هستند؟',
            ]
        );
        $rep->add_control(
            'answer',
            [
                'label'   => esc_html__( 'متن پاسخ', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXTAREA,
                'default' => 'بله، تمامی محصولات عرضه‌شده در آرکا بیوتی همراه با فاکتور رسمی، بچ‌کد قابل استعلام و ضمانت ۷ روزه بازگشت وجه ارسال می‌شوند.',
            ]
        );

        $this->add_control(
            'faq_items',
            [
                'label'       => esc_html__( 'فهرست سوالات', 'arka-beauty' ),
                'type'        => Controls_Manager::REPEATER,
                'fields'      => $rep->get_controls(),
                'title_field' => '{{{ question }}}',
                'default'     => [
                    [
                        'question' => 'آیا تمامی محصولات دارای ضمانت اصالت هستند؟',
                        'answer'   => 'بله، تمامی کالاهای فروشگاه آرکا بیوتی با تاییدیه اصالت، بچ‌کد معتبر و ۷ روز ضمانت بازگشت کالا عرضه می‌شوند.',
                    ],
                    [
                        'question' => 'زمان ارسال سفارش‌ها در تهران و شهرستان چقدر است؟',
                        'answer'   => 'سفارش‌های تهران با پیک اختصاصی طی ۲ تا ۴ ساعت و سفارش‌های شهرستان با پست پیشتاز ظرف ۲ تا ۳ روز کاری تحویل می‌شوند.',
                    ],
                    [
                        'question' => 'شرایط مرجوعی کالا چگونه است؟',
                        'answer'   => 'در صورت عدم باز شدن پلمپ بهداشتی، تا ۷ روز کاری پس از تحویل امکان ثبت درخواست بازگشت کالا و استرداد وجه وجود دارد.',
                    ],
                    [
                        'question' => 'چگونه می‌توانم وضعیت سفارش خود را پیگیری کنم؟',
                        'answer'   => 'از صفحه پیگیری سفارش با وارد کردن شماره سفارش و شماره موبایل ثبت‌شده می‌توانید آخرین وضعیت بسته‌بندی و کد رهگیری پستی را ببینید.',
                    ],
                ],
            ]
        );

        $this->end_controls_section();
    }

    protected function render() {
        $s     = $this->get_settings_for_display();
        $items = ! empty( $s['faq_items'] ) && is_array( $s['faq_items'] ) ? $s['faq_items'] : [];
        ?>
        <section class="arka-faq-section" id="faq">
            <div class="arka-container">
                <?php if ( ! empty( $s['heading'] ) ) : ?>
                    <div class="arka-section-head">
                        <h2 class="arka-section-title"><?php echo esc_html( $s['heading'] ); ?></h2>
                    </div>
                <?php endif; ?>

                <div class="arka-faq-list">
                    <?php foreach ( $items as $index => $item ) : ?>
                        <div class="arka-faq-item <?php echo 0 === $index ? 'is-open' : ''; ?>">
                            <button type="button" class="arka-faq-trigger" aria-expanded="<?php echo 0 === $index ? 'true' : 'false'; ?>">
                                <span><?php echo esc_html( $item['question'] ); ?></span>
                                <span class="arka-faq-icon" aria-hidden="true">+</span>
                            </button>
                            <div class="arka-faq-panel">
                                <p><?php echo esc_html( $item['answer'] ); ?></p>
                            </div>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>
        </section>
        <?php
    }
}
