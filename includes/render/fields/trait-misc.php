<?php
if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * Port of the reference builder embed_html/route.ts field renderers (Misc group).
 * Source line ranges are listed on each method. See docs/renderer-port.md for porting rules.
 */
trait WPVFB_FP_Fields_Misc {

    /**
     * Shared preamble repeated verbatim in the TS functions of this group
     * (visibility, custom class, margin, label/description font settings).
     */
    protected function misc_common( $field, $gs ) {
        $J = 'WPVFB_JS';
        $f = function ( $p ) use ( $field ) { return WPVFB_JS::get( $field, $p ); };
        $g = function ( $p ) use ( $gs ) { return WPVFB_JS::get( $gs, $p ); };

        $should_hide = 'hidden' === $f( 'visibility' ) || 'administrative' === $f( 'visibility' ) || ( $J::truthy( $f( 'enableConditionalLogic' ) ) && ! $J::truthy( $f( 'conditionalLogicMet' ) ) );

        $label_lh_value = ! $J::is_nullish( $J::nc( $f( 'wpvfbLabelLineHeight' ), $f( 'lineHeight' ) ) ) ? $J::nc( $f( 'wpvfbLabelLineHeight' ), $f( 'lineHeight' ) ) : $J::or_( $g( 'labelLineHeight' ), $g( 'lineHeight' ), 1.5 );
        $desc_lh_value = ! $J::is_nullish( $f( 'descriptionLineHeight' ) ) ? $f( 'descriptionLineHeight' ) : $J::or_( $g( 'lineHeight' ), 20 );
        $margin = $J::or_( $f( 'margin' ), array( 'top' => 0, 'right' => 0, 'bottom' => 0, 'left' => 0 ) );

        return array(
            'visibility_style'  => $should_hide ? 'display: none;' : '',
            'custom_class'      => $J::truthy( $f( 'cssClassName' ) ) ? ' ' . $J::str( $f( 'cssClassName' ) ) : '',
            'label_font_size'   => ! $J::is_nullish( $J::nc( $f( 'wpvfbLabelFontSize' ), $f( 'fontSize' ) ) ) ? $J::nc( $f( 'wpvfbLabelFontSize' ), $f( 'fontSize' ) ) : $J::or_( $g( 'labelFontSize' ), 15 ),
            'label_line_height' => ( is_int( $label_lh_value ) || is_float( $label_lh_value ) ) ? $J::str( $label_lh_value ) . 'px' : $label_lh_value,
            'label_font_weight' => $J::defined( $field, 'labelFontWeight' ) ? $f( 'labelFontWeight' ) : $J::or_( $g( 'labelFontWeight' ), 600 ),
            'label_font_style'  => $J::or_( $f( 'labelFontStyle' ), 'normal' ),
            'desc_font_size'    => ! $J::is_nullish( $f( 'descriptionFontSize' ) ) ? $f( 'descriptionFontSize' ) : $J::or_( $g( 'descriptionFontSize' ), $g( 'fontSize' ), 14 ),
            'desc_line_height'  => ( is_int( $desc_lh_value ) || is_float( $desc_lh_value ) ) ? $J::str( $desc_lh_value ) . 'px' : $desc_lh_value,
            'desc_font_weight'  => $J::defined( $field, 'descriptionFontWeight' ) ? $f( 'descriptionFontWeight' ) : 400,
            'desc_font_style'   => $J::or_( $f( 'descriptionFontStyle' ), 'normal' ),
            'desc_color'        => $J::or_( $f( 'descriptionColor' ), $g( 'descriptionColor' ), '#9CA3AF' ),
            'margin_css'        => 'margin: ' . $J::str( $J::get( $margin, 'top' ) ) . 'px ' . $J::str( $J::get( $margin, 'right' ) ) . 'px ' . $J::str( $J::defined( $margin, 'bottom' ) ? $J::get( $margin, 'bottom' ) : 15 ) . 'px ' . $J::str( $J::get( $margin, 'left' ) ) . 'px;',
        );
    }

    /** `margin-top: …; margin-right: …; margin-bottom: …; margin-left: …;` from field.labelMargin. */
    protected function misc_label_margin( $field ) {
        $J = 'WPVFB_JS';
        $lm_bottom = $J::defined( $field, 'labelMargin.bottom' ) ? $J::get( $field, 'labelMargin.bottom' ) : 10;
        return 'margin-top: ' . $J::str( $J::or_( $J::get( $field, 'labelMargin.top' ), 0 ) ) . 'px; margin-right: ' . $J::str( $J::or_( $J::get( $field, 'labelMargin.right' ), 0 ) ) . 'px; margin-bottom: ' . $J::str( $lm_bottom ) . 'px; margin-left: ' . $J::str( $J::or_( $J::get( $field, 'labelMargin.left' ), 0 ) ) . 'px;';
    }

    /** The full description <p> (font size/line-height/weight/style + margin) used by most fields. */
    protected function misc_desc_p( $field, $gs, $c, $above, $p_class ) {
        $J = 'WPVFB_JS';
        return '<p class="' . $p_class . '" style="' . $this->a( 'color:' . $J::str( $c['desc_color'] ) . ';
                        font-size:' . $J::str( $c['desc_font_size'] ) . 'px;
                        line-height:' . $J::str( $c['desc_line_height'] ) . ';
                        font-weight:' . $J::str( $c['desc_font_weight'] ) . ';
                        font-style:' . $J::str( $c['desc_font_style'] ) . ';
                        letter-spacing:' . $J::str( $J::get( $gs, 'letterSpacing' ) ) . 'px;
                        margin: ' . ( $above ? '0 0 4px 0' : '4px 0 0 0' ) . ';
                        padding: 0;' ) . '">
                        ' . $this->t( $J::get( $field, 'description' ) ) . '
                      </p>';
    }

    /** The short description <p> (global font size / label line-height) used by url/email. */
    protected function misc_desc_p_short( $field, $gs, $desc_color, $p_class ) {
        $J = 'WPVFB_JS';
        return '<p class="' . $p_class . '" style="' . $this->a( 'color:' . $J::str( $desc_color ) . ';
                        font-size:' . $J::str( $J::get( $gs, 'fontSize' ) ) . 'px;
                        line-height:' . $J::str( $J::or_( $J::get( $gs, 'labelLineHeight' ), $J::get( $gs, 'lineHeight' ) ) ) . 'px;
                        letter-spacing:' . $J::str( $J::get( $gs, 'letterSpacing' ) ) . 'px;' ) . '">
                      ' . $this->t( $J::get( $field, 'description' ) ) . '
                    </p>';
    }

    /** Label style block shared by url/email and add-on fields (without color / margins). */
    protected function misc_label_style( $gs, $color, $c ) {
        $J = 'WPVFB_JS';
        $left = 'left' === $J::get( $gs, 'labelPlacement' );
        return 'color:' . $J::str( $color ) . ';
                    font-size:' . $J::str( $c['label_font_size'] ) . 'px;
                    font-weight:' . $J::str( $c['label_font_weight'] ) . ';
                    font-style:' . $J::str( $c['label_font_style'] ) . ';
                    line-height:' . $J::str( $c['label_line_height'] ) . ';
                    letter-spacing:' . $J::str( $J::get( $gs, 'letterSpacing' ) ) . 'px;
                    width:' . ( $left ? '130px' : 'auto' ) . ';
                    min-width:' . ( $left ? '130px' : 'auto' ) . ';
                    max-width:' . ( $left ? '130px' : 'none' ) . ';
                    text-align:left;
                    overflow-wrap: break-word; white-space: normal;';
    }

    /** Hardcoded red asterisk used by url/captcha and add-on fields (they do not call renderRequiredAsterisk). */
    protected function misc_red_asterisk( $field ) {
        return WPVFB_JS::truthy( WPVFB_JS::get( $field, 'required' ) ) ? '<span class="text-red-500" style="color: #ef4444 !important;">*</span>' : '';
    }

    /** Global (unscoped) placeholder styles of url/email. */
    protected function misc_placeholder_styles( $color ) {
        $ph = $this->css( $color );
        return "
    ::placeholder {
      color: {$ph} !important;
    }
    :-ms-input-placeholder {
      color: {$ph} !important;
    }
    ::-ms-input-placeholder {
      color: {$ph} !important;
    }
  ";
    }

    protected function misc_icon_html( $field ) {
        $J = 'WPVFB_JS';
        $has_icon = $J::truthy( $J::get( $field, 'fieldIcon' ) ) && 'none' !== $J::get( $field, 'fieldIcon' );
        if ( ! $has_icon ) {
            return '';
        }
        $icon_position = $J::or_( $J::get( $field, 'iconPosition' ), 'left' );
        $icon_color = $J::or_( $J::get( $field, 'iconColor' ), '#6B7280' );
        return '<i class="' . $this->a( $J::get( $field, 'fieldIcon' ) ) . '" style="' . $this->a( '
                      position: absolute;
                      ' . ( 'left' === $icon_position ? 'left: 12px;' : 'right: 12px;' ) . '
                      top: 50%;
                      transform: translateY(-50%);
                      color: ' . $J::str( $icon_color ) . ';
                      z-index: 10;
                      pointer-events: none;
                      font-size: 14px;
                    ' ) . '"></i>';
    }

    /** renderUrlField — route.ts lines 1695-1861 */
    public function render_url_field( $field, $gs ) {
        $J = 'WPVFB_JS';
        $f = function ( $p ) use ( $field ) { return WPVFB_JS::get( $field, $p ); };
        $g = function ( $p ) use ( $gs ) { return WPVFB_JS::get( $gs, $p ); };
        $c = $this->misc_common( $field, $gs );

        $input_border_color = $J::or_( $f( 'inputBorderColor' ), $g( 'inputBorderColor' ), '#D1D5DB' );
        $hover_border_color = $J::or_( $f( 'hoverBorderColor' ), $g( 'hoverBorderColor' ), '#6B7280' );
        $focus_border_color = $J::or_( $f( 'focusBorderColor' ), $g( 'focusBorderColor' ), '#3B82F6' );
        $input_background_color = $J::or_( $f( 'inputBackgroundColor' ), $g( 'inputBackgroundColor' ), '#F9FAFB' );
        $placeholder_text_color = $J::or_( $f( 'placeholderTextColor' ), $g( 'placeholderTextColor' ), '#9CA3AF' );
        $text_color = $J::or_( $f( 'textColor' ), $g( 'inputTextColor' ), $g( 'primaryTextColor' ), '#000000' );
        $desc_color = $c['desc_color'];

        $label_class = 'left' === $g( 'labelPlacement' ) ? 'flex items-start space-x-4 w-full' : 'flex flex-col';

        $has_icon = $J::truthy( $f( 'fieldIcon' ) ) && 'none' !== $f( 'fieldIcon' );
        $icon_position = $J::or_( $f( 'iconPosition' ), 'left' );
        $input_padding = $has_icon ? ( 'left' === $icon_position ? '8px 8px 8px 32px' : '8px 32px 8px 8px' ) : '8px';

        $input_style = '
    background-color: ' . $J::str( $J::or_( $f( 'inputBackgroundColor' ), $input_background_color ) ) . ';
    border-color: ' . $J::str( $input_border_color ) . ';
    border-width: ' . $J::str( $J::or_( $g( 'inputSettings.borderWidth' ), 1 ) ) . 'px;
    border-radius: ' . $J::str( $J::or_( $g( 'inputSettings.borderRadius' ), 4 ) ) . 'px;
    border-style: solid !important;
    font-family: inherit !important;
    color: ' . $J::str( $text_color ) . ';
    font-size: ' . $J::str( $g( 'fontSize' ) ) . 'px;
    line-height: ' . $J::str( $g( 'lineHeight' ) ) . 'px;
    letter-spacing: ' . $J::str( $g( 'letterSpacing' ) ) . 'px;
    padding: ' . $input_padding . ';
    width: ' . $J::str( $J::or_( $f( 'width' ), '100%' ) ) . ';
    outline: none;
    box-shadow: none;
    transition: border-color 0.2s ease-in-out, background-color 0.2s ease-in-out;
  ';

        $label_html = '';
        if ( 'none' !== $g( 'labelPlacement' ) && 'hidden' !== $f( 'labelVisibility' ) ) {
            $label_html = '<label for="' . $this->a( $f( 'id' ) ) . '" class="block text-sm font-medium mb-1"
                      style="' . $this->a( $this->misc_label_style( $gs, $J::or_( $f( 'labelTextColor' ), $text_color ), $c ) . '
                      ' . $this->misc_label_margin( $field ) ) . '">
                      ' . $this->t( $J::or_( $f( 'name' ), 'Website' ) ) . ' ' . $this->misc_red_asterisk( $field ) . '
                   </label>';
        }

        $has_desc = $J::truthy( $f( 'description' ) );
        $desc_above = ( 'above' === $g( 'descriptionPlacement' ) && $has_desc ) ? $this->misc_desc_p_short( $field, $gs, $desc_color, 'text-sm mb-2' ) : '';
        $desc_below = ( 'below' === $g( 'descriptionPlacement' ) && $has_desc ) ? $this->misc_desc_p( $field, $gs, $c, false, 'text-sm mt-1' ) : '';

        $fb = $this->a( $focus_border_color );
        $ib = $this->a( $input_border_color );
        $hb = $this->a( $hover_border_color );

        return '
    <div class="relative' . $this->a( $c['custom_class'] ) . '" style="' . $this->a( $c['visibility_style'] . ' ' . $c['margin_css'] ) . '">
      ' . $this->add_inline_css( $this->misc_placeholder_styles( $placeholder_text_color ) ) . '
      <div class="flex items-center relative transition-all duration-200 group border-transparent">
        <div class="w-full">
          <div class="relative cursor-default">
            <div class="' . $label_class . '">
              ' . $label_html . '

              <div class="flex flex-col w-full justify-center">
                ' . $desc_above . '

                <div class="input-wrapper" style="position: relative;">
                  <div class="relative w-full">
                    ' . $this->misc_icon_html( $field ) . '
                    <input
                      type="url"
                      id="' . $this->a( $f( 'id' ) ) . '"
                      name="' . $this->a( $this->name_attr( $field ) ) . '"
                      ' . ( $J::truthy( $f( 'required' ) ) ? 'data-required="true"' : '' ) . '
                      value="' . $this->a( $J::or_( $f( 'defaultValue' ), '' ) ) . '"
                      placeholder="' . $this->a( $J::or_( $f( 'placeholder' ), 'http://' ) ) . '"
                      style="' . $this->a( $input_style ) . '"
                      class="w-full rounded-md border transition-all"
                      data-wpvfb-border="' . $fb . '|' . $ib . '|' . $hb . '"
                    />
                  </div>
                </div>

                ' . $desc_below . '
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  ';
    }

    /** renderEmailField — route.ts lines 1862-2043 */
    public function render_email_field( $field, $gs ) {
        $J = 'WPVFB_JS';
        $f = function ( $p ) use ( $field ) { return WPVFB_JS::get( $field, $p ); };
        $g = function ( $p ) use ( $gs ) { return WPVFB_JS::get( $gs, $p ); };
        $c = $this->misc_common( $field, $gs );

        $input_border_color = $J::or_( $f( 'inputBorderColor' ), $g( 'inputBorderColor' ), '#D1D5DB' );
        $hover_border_color = $J::or_( $f( 'hoverBorderColor' ), $g( 'hoverBorderColor' ), '#6B7280' );
        $focus_border_color = $J::or_( $f( 'focusBorderColor' ), $g( 'focusBorderColor' ), '#3B82F6' );
        $input_background_color = $J::or_( $f( 'inputBackgroundColor' ), $g( 'inputBackgroundColor' ), '#F9FAFB' );
        $placeholder_text_color = $J::or_( $f( 'placeholderTextColor' ), $g( 'placeholderTextColor' ), '#9CA3AF' );
        $text_color = $J::or_( $f( 'textColor' ), $g( 'inputTextColor' ), $g( 'primaryTextColor' ), '#000000' );
        $desc_color = $c['desc_color'];

        $label_class = 'left' === $g( 'labelPlacement' ) ? 'flex items-start space-x-4 w-full' : 'flex flex-col';

        $has_icon = $J::truthy( $f( 'fieldIcon' ) ) && 'none' !== $f( 'fieldIcon' );
        $icon_position = $J::or_( $f( 'iconPosition' ), 'left' );

        $is_inside_button = 'inside' === $f( 'buttonPlacement' ) || true === $f( 'inlineSubmitArrow' );
        $pad_ok = function ( $side ) use ( $J, $f ) {
            return $J::truthy( $f( 'padding' ) ) && $J::defined( $f( 'padding' ), $side ) && $J::to_number( $f( 'padding.' . $side ) ) > 0;
        };
        $pad_top = $pad_ok( 'top' ) ? $f( 'padding.top' ) : ( $is_inside_button ? 12 : 8 );
        $pad_bottom = $pad_ok( 'bottom' ) ? $f( 'padding.bottom' ) : ( $is_inside_button ? 12 : 8 );
        $pad_left = ( $has_icon && 'left' === $icon_position ) ? 40 : ( $pad_ok( 'left' ) ? $f( 'padding.left' ) : ( $is_inside_button ? 16 : 12 ) );
        $pad_right = $is_inside_button ? 46 : ( ( $has_icon && 'right' === $icon_position ) ? 40 : ( $pad_ok( 'right' ) ? $f( 'padding.right' ) : 12 ) );
        $input_padding = $J::str( $pad_top ) . 'px ' . $J::str( $pad_right ) . 'px ' . $J::str( $pad_bottom ) . 'px ' . $J::str( $pad_left ) . 'px';

        $radius = $J::defined( $field, 'borderRadius' ) ? $f( 'borderRadius' ) : $J::or_( $g( 'inputSettings.borderRadius' ), 4 );
        $font_family = $J::truthy( $f( 'fontFamily' ) )
            ? 'font-family: ' . preg_replace( '/^[\'"]|[\'"]$/', '', $J::str( $f( 'fontFamily' ) ) ) . ' !important;'
            : 'font-family: inherit !important;';
        $line_height = $J::truthy( $f( 'lineHeight' ) ) ? $J::str( $f( 'lineHeight' ) ) . 'px' : $J::str( $J::or_( $g( 'lineHeight' ), 20 ) ) . 'px';

        $input_style = '
    background-color: ' . $J::str( $J::or_( $f( 'inputBackgroundColor' ), $input_background_color ) ) . ';
    border-color: ' . $J::str( $input_border_color ) . ';
    border-width: ' . $J::str( $J::or_( $g( 'inputSettings.borderWidth' ), 1 ) ) . 'px;
    border-radius: ' . $J::str( $radius ) . 'px;
    border-style: solid !important;
    color: ' . $J::str( $text_color ) . ';
    font-size: ' . $J::str( $g( 'fontSize' ) ) . 'px;
    ' . $font_family . '
    line-height: ' . $line_height . ';
    letter-spacing: ' . $J::str( $g( 'letterSpacing' ) ) . 'px;
    padding: ' . $input_padding . ';
    width: ' . $J::str( $J::or_( $f( 'width' ), '100%' ) ) . ';
    outline: none;
    box-shadow: none;
    box-sizing: border-box;
    transition: border-color 0.2s ease-in-out, background-color 0.2s ease-in-out;
  ';

        $label_html = '';
        if ( 'none' !== $g( 'labelPlacement' ) && 'hidden' !== $f( 'labelVisibility' ) ) {
            $label_color = $J::or_( $f( 'labelTextColor' ), $g( 'labelTextColor' ), $text_color );
            $label_html = '<label for="' . $this->a( $f( 'id' ) ) . '" class="block text-sm font-medium mb-1"
                      style="' . $this->a( $this->misc_label_style( $gs, $label_color, $c ) . '
                      ' . $this->misc_label_margin( $field ) ) . '">
                      ' . $this->t( $J::or_( $f( 'name' ), 'Email' ) ) . ' ' . $this->required_asterisk( $field, $gs ) . '
                   </label>';
        }

        $has_desc = $J::truthy( $f( 'description' ) );
        $desc_above = ( 'above' === $g( 'descriptionPlacement' ) && $has_desc ) ? $this->misc_desc_p( $field, $gs, $c, true, 'text-sm mb-2' ) : '';
        $desc_below = ( 'below' === $g( 'descriptionPlacement' ) && $has_desc ) ? $this->misc_desc_p_short( $field, $gs, $desc_color, 'text-sm mt-1' ) : '';

        $inside_btn = $is_inside_button ? '
                    <div style="position: absolute; right: 10px; top: 50%; transform: translateY(-50%); display: flex; align-items: center; z-index: 10;">
                      <button type="submit" aria-label="Submit" style="background: transparent; border: none; cursor: pointer; padding: 6px; display: flex; align-items: center; justify-content: center; color: #4B5563; transition: color 0.15s ease;" class="wpvfb-inline-submit">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                          <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                      </button>
                    </div>' : '';

        $fb = $this->a( $focus_border_color );
        $ib = $this->a( $input_border_color );
        $hb = $this->a( $hover_border_color );

        return '
    <div class="relative' . $this->a( $c['custom_class'] ) . '" style="' . $this->a( $c['visibility_style'] . ' ' . $c['margin_css'] ) . '">
      ' . $this->add_inline_css( $this->misc_placeholder_styles( $placeholder_text_color ) ) . '
      <div class="flex items-center relative transition-all duration-200 group border-transparent" style="
        padding: 0px;
      ">
        <div class="w-full">
          <div class="relative cursor-default">
            <div class="' . $label_class . '">
              ' . $label_html . '

              <div class="flex flex-col w-full justify-center">
                ' . $desc_above . '

                <div class="input-wrapper" style="position: relative;">
                  <div class="relative w-full">
                    ' . $this->misc_icon_html( $field ) . '
                    <input
                      type="email"
                      id="' . $this->a( $f( 'id' ) ) . '"
                      name="' . $this->a( $this->name_attr( $field ) ) . '"
                      ' . ( $J::truthy( $f( 'required' ) ) ? 'data-required="true"' : '' ) . '
                      value="' . $this->a( $J::or_( $f( 'defaultValue' ), '' ) ) . '"
                      placeholder="' . $this->a( $J::or_( $f( 'placeholder' ), 'Enter email address' ) ) . '"
                      style="' . $this->a( $input_style ) . '"
                      class="w-full rounded-md border transition-all"
                      data-wpvfb-border="' . $fb . '|' . $ib . '|' . $hb . '"
                    />
                    ' . $inside_btn . '
                  </div>
                </div>

                ' . $desc_below . '
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  ';
    }

    /** renderCaptchaField — route.ts lines 2044-2124 */
    public function render_captcha_field( $field, $gs ) {
        $J = 'WPVFB_JS';
        $f = function ( $p ) use ( $field ) { return WPVFB_JS::get( $field, $p ); };
        $g = function ( $p ) use ( $gs ) { return WPVFB_JS::get( $gs, $p ); };
        $c = $this->misc_common( $field, $gs );

        $label_color = $J::or_( $f( 'labelTextColor' ), $g( 'labelTextColor' ), $g( 'primaryTextColor' ), '#000000' );
        $desc_color = $c['desc_color'];
        $left = 'left' === $g( 'labelPlacement' );
        $label_class = $left ? 'flex items-start space-x-4' : 'flex flex-col';

        $is_v3 = 'v3' === $f( 'captchaType' );
        $is_invisible = 'invisible' === $f( 'captchaType' );
        $field_id = 'g-recaptcha-' . $J::str( $f( 'id' ) );

        $label_html = '';
        if ( 'none' !== $g( 'labelPlacement' ) && 'hidden' !== $f( 'labelVisibility' ) && ! $is_v3 ) {
            $label_html = '<label class="block text-sm font-medium mb-1"
                      style="' . $this->a( 'color:' . $J::str( $label_color ) . ';
                      font-size:' . $J::str( $g( 'fontSize' ) ) . 'px;
                      line-height:' . $J::str( $J::or_( $g( 'labelLineHeight' ), $g( 'lineHeight' ) ) ) . 'px;
                      letter-spacing:' . $J::str( $g( 'letterSpacing' ) ) . 'px;
                      width:' . ( $left ? '130px' : 'auto' ) . ';
                      text-align:left; white-space:normal;' ) . '">
                        ' . $this->t( $J::or_( $f( 'name' ), 'reCAPTCHA' ) ) . ' ' . $this->misc_red_asterisk( $field ) . '
                    </label>';
        }

        $has_desc = $J::truthy( $f( 'description' ) );
        $desc = function ( $cls ) use ( $J, $g, $f, $desc_color ) {
            return '<p class="' . $cls . '" style="' . $this->a( 'color:' . $J::str( $desc_color ) . '; font-size:' . $J::str( $g( 'fontSize' ) ) . 'px;' ) . '">
                        ' . $this->t( $f( 'description' ) ) . '
                      </p>';
        };
        $desc_above = ( 'above' === $g( 'descriptionPlacement' ) && $has_desc ) ? $desc( 'text-sm mb-2' ) : '';
        $desc_below = ( 'below' === $g( 'descriptionPlacement' ) && $has_desc ) ? $desc( 'text-sm mt-2' ) : '';

        $captcha_html = $is_v3
            ? '<input type="hidden" name="g-recaptcha-response" id="' . $this->a( $field_id ) . '" data-sitekey="' . $this->a( $f( 'siteKey' ) ) . '" data-type="v3" />'
            : '
                      <div
                        class="g-recaptcha"
                        id="' . $this->a( $field_id ) . '"
                        data-sitekey="' . $this->a( $f( 'siteKey' ) ) . '"
                        data-size="' . ( $is_invisible ? 'invisible' : 'normal' ) . '"
                        data-type="v2"
                      ></div>
                      <input type="hidden" name="g-recaptcha-response" />
                    ';

        return '
    <div class="relative' . $this->a( $c['custom_class'] ) . '" style="' . $this->a( $c['visibility_style'] . ' ' . $c['margin_css'] ) . '">
      <div class="flex items-center relative transition-all duration-200 group border-transparent">
        <div class="w-full">
          <div class="relative cursor-default">
            <div class="' . $label_class . '">
              ' . $label_html . '

              <div class="flex flex-col w-full ' . ( $left ? 'justify-center' : '' ) . '">
                ' . $desc_above . '

                ' . $captcha_html . '

                ' . $desc_below . '
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  ';
    }

}
