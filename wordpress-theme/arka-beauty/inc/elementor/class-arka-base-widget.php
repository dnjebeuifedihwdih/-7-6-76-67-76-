<?php
/**
 * Base Widget Class for All 50 Arka Studio Elementor Widgets
 *
 * Provides consistent Typography, Color, Radius, Padding, and Responsive Visibility
 * controls across every micro-element so users can customize and reorder anything in Elementor.
 *
 * @package Arka_Beauty
 */

use Elementor\Controls_Manager;
use Elementor\Group_Control_Typography;
use Elementor\Widget_Base;

defined( 'ABSPATH' ) || exit;

abstract class Arka_Base_Widget extends Widget_Base {

    protected function add_common_style_section( $target_selector = '{{WRAPPER}} .arka-micro-box', $default_accent = '#B8156B' ) {
        $this->start_controls_section(
            'section_arka_micro_style',
            [
                'label' => esc_html__( 'استایل، تایپوگرافی و فاصله‌گذاری پیشرفته', 'arka-beauty' ),
                'tab'   => Controls_Manager::TAB_STYLE,
            ]
        );

        $this->add_control(
            'micro_accent_color',
            [
                'label'     => esc_html__( 'رنگ اصلی / آکسنت', 'arka-beauty' ),
                'type'      => Controls_Manager::COLOR,
                'default'   => $default_accent,
                'selectors' => [
                    $target_selector . ' .arka-accent-bg'   => 'background-color: {{VALUE}};',
                    $target_selector . ' .arka-accent-text' => 'color: {{VALUE}};',
                ],
            ]
        );

        $this->add_control(
            'micro_bg_color',
            [
                'label'     => esc_html__( 'رنگ پس‌زمینه باکس', 'arka-beauty' ),
                'type'      => Controls_Manager::COLOR,
                'selectors' => [
                    $target_selector => 'background-color: {{VALUE}};',
                ],
            ]
        );

        $this->add_group_control(
            Group_Control_Typography::get_type(),
            [
                'name'     => 'micro_typography',
                'label'    => esc_html__( 'تایپوگرافی متن', 'arka-beauty' ),
                'selector' => $target_selector,
            ]
        );

        $this->add_responsive_control(
            'micro_radius',
            [
                'label'      => esc_html__( 'گردی گوشه‌ها (Border Radius)', 'arka-beauty' ),
                'type'       => Controls_Manager::SLIDER,
                'size_units' => [ 'px', '%' ],
                'range'      => [
                    'px' => [ 'min' => 0, 'max' => 60 ],
                ],
                'selectors'  => [
                    $target_selector => 'border-radius: {{SIZE}}{{UNIT}};',
                ],
            ]
        );

        $this->add_responsive_control(
            'micro_padding',
            [
                'label'      => esc_html__( 'فاصله داخلی (Padding)', 'arka-beauty' ),
                'type'       => Controls_Manager::DIMENSIONS,
                'size_units' => [ 'px', 'em', '%' ],
                'selectors'  => [
                    $target_selector => 'padding: {{TOP}}{{UNIT}} {{RIGHT}}{{UNIT}} {{BOTTOM}}{{UNIT}} {{LEFT}}{{UNIT}};',
                ],
            ]
        );

        $this->end_controls_section();
    }
}
