<?php
/**
 * Arka Studio Widget: Contact Form + Live WooCommerce Order Tracking
 *
 * @package Arka_Beauty
 */

use Elementor\Controls_Manager;
use Elementor\Widget_Base;

defined( 'ABSPATH' ) || exit;

class Arka_Widget_Contact_Form extends Widget_Base {

    public function get_name() {
        return 'arka_contact_form';
    }

    public function get_title() {
        return esc_html__( 'فرم تماس با ما و رهگیری سفارش ووکامرس', 'arka-beauty' );
    }

    public function get_icon() {
        return 'eicon-form-horizontal';
    }

    public function get_categories() {
        return [ 'arka-studio' ];
    }

    protected function register_controls() {
        $this->start_controls_section(
            'section_mode',
            [
                'label' => esc_html__( 'حالت نمایش و اطلاعات تماس', 'arka-beauty' ),
                'tab'   => Controls_Manager::TAB_CONTENT,
            ]
        );

        $this->add_control(
            'form_mode',
            [
                'label'   => esc_html__( 'نوع ابزارک', 'arka-beauty' ),
                'type'    => Controls_Manager::SELECT,
                'default' => 'contact',
                'options' => [
                    'contact'     => esc_html__( 'فرم تماس با ما + اطلاعات شعب', 'arka-beauty' ),
                    'track_order' => esc_html__( 'سیستم رهگیری زنده سفارش ووکامرس', 'arka-beauty' ),
                ],
            ]
        );

        $this->add_control(
            'heading',
            [
                'label'   => esc_html__( 'عنوان بخش', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'ارتباط با پشتیبانی و مشاوره تخصصی پوست',
            ]
        );

        $this->add_control(
            'address',
            [
                'label'   => esc_html__( 'نشانی فروشگاه مرکزی', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXTAREA,
                'default' => 'تهران، بلوار جردن، خیابان گلستان، پلاک ۲۴، طبقه سوم — ساختمان آرکا بیوتی',
            ]
        );

        $this->add_control(
            'phone',
            [
                'label'   => esc_html__( 'شماره تماس', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => '۰۲۱-۲۲۶۵۴۹۱۰',
            ]
        );

        $this->add_control(
            'hours',
            [
                'label'   => esc_html__( 'ساعات پاسخگویی', 'arka-beauty' ),
                'type'    => Controls_Manager::TEXT,
                'default' => 'شنبه تا پنج‌شنبه · ساعت ۹ الی ۲۱',
            ]
        );

        $this->end_controls_section();
    }

    protected function render() {
        $s    = $this->get_settings_for_display();
        $mode = ! empty( $s['form_mode'] ) ? $s['form_mode'] : 'contact';
        ?>
        <section class="arka-form-section">
            <div class="arka-container">
                <div class="arka-form-layout">
                    <div class="arka-form-info-card">
                        <h2><?php echo esc_html( $s['heading'] ); ?></h2>
                        <div class="arka-info-rows">
                            <div class="arka-info-row">
                                <strong>نشانی دفتر مرکزی</strong>
                                <p><?php echo esc_html( $s['address'] ); ?></p>
                            </div>
                            <div class="arka-info-row">
                                <strong>تلفن پشتیبانی</strong>
                                <p dir="ltr" style="text-align:right;"><?php echo esc_html( $s['phone'] ); ?></p>
                            </div>
                            <div class="arka-info-row">
                                <strong>ساعات پاسخگویی</strong>
                                <p><?php echo esc_html( $s['hours'] ); ?></p>
                            </div>
                        </div>
                    </div>

                    <div class="arka-form-box-card">
                        <?php if ( 'track_order' === $mode ) : ?>
                            <form class="arka-ajax-track-form">
                                <h3>رهگیری لحظه‌ای سفارش</h3>
                                <p class="arka-form-note">شماره سفارش و ایمیل یا موبایلی که هنگام ثبت سفارش وارد کرده‌اید را بنویسید.</p>
                                <div class="arka-field-group">
                                    <label>شماره سفارش ووکامرس</label>
                                    <input type="text" name="order_id" required placeholder="مثال: 1042" />
                                </div>
                                <div class="arka-field-group">
                                    <label>ایمیل یا شماره موبایل صورتحساب</label>
                                    <input type="text" name="contact" required placeholder="مثال: 09120000000 یا email@domain.com" />
                                </div>
                                <button type="submit" class="arka-btn-primary">استعلام وضعیت سفارش</button>
                                <div class="arka-form-feedback" aria-live="polite"></div>
                            </form>
                        <?php else : ?>
                            <form class="arka-ajax-contact-form">
                                <h3>ارسال مستقیم پیام به تیم آرکا</h3>
                                <div class="arka-fields-row">
                                    <div class="arka-field-group">
                                        <label>نام و نام خانوادگی</label>
                                        <input type="text" name="name" required placeholder="نام شما" />
                                    </div>
                                    <div class="arka-field-group">
                                        <label>شماره تماس</label>
                                        <input type="text" name="phone" placeholder="0912..." />
                                    </div>
                                </div>
                                <div class="arka-fields-row">
                                    <div class="arka-field-group">
                                        <label>ایمیل</label>
                                        <input type="email" name="email" placeholder="example@mail.com" />
                                    </div>
                                    <div class="arka-field-group">
                                        <label>موضوع پیام</label>
                                        <input type="text" name="subject" placeholder="مشاوره محصول / پیگیری ارسال" />
                                    </div>
                                </div>
                                <div class="arka-field-group">
                                    <label>متن پیام</label>
                                    <textarea name="message" rows="4" required placeholder="پیام خود را بنویسید..."></textarea>
                                </div>
                                <button type="submit" class="arka-btn-primary">ارسال پیام</button>
                                <div class="arka-form-feedback" aria-live="polite"></div>
                            </form>
                        <?php endif; ?>
                    </div>
                </div>
            </div>
        </section>
        <?php
    }
}
