<?php
if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * Port of the reference builder embed_html/route.ts field renderers (DateTime group).
 * Source line ranges are listed on each method. See docs/renderer-port.md for porting rules.
 */
trait WPVFB_FP_Fields_DateTime {

    // ------------------------------------------------------------------
    // Group-private helpers (shared fragments repeated verbatim in the TS)
    // ------------------------------------------------------------------

    /** `${visibilityStyle} margin: ...` of the outer wrapper (fieldMargin with bottom default 15). */
    protected function datetime_wrapper_style( $field, $visibility_style ) {
        $J = 'WPVFB_JS';
        $margin = $J::or_( $J::get( $field, 'margin' ), array( 'top' => 0, 'right' => 0, 'bottom' => 0, 'left' => 0 ) );
        $m_bottom = $J::defined( $margin, 'bottom' ) ? $J::get( $margin, 'bottom' ) : 15;
        return $visibility_style . ' margin: ' . $J::str( $J::get( $margin, 'top' ) ) . 'px ' . $J::str( $J::get( $margin, 'right' ) ) . 'px ' . $J::str( $m_bottom ) . 'px ' . $J::str( $J::get( $margin, 'left' ) ) . 'px;';
    }

    /** `padding: ${fieldPadding.top}px ...` (fieldPadding = field.padding || zeros). */
    protected function datetime_padding( $field ) {
        $J = 'WPVFB_JS';
        $p = $J::or_( $J::get( $field, 'padding' ), array( 'top' => 0, 'right' => 0, 'bottom' => 0, 'left' => 0 ) );
        return 'padding: ' . $J::str( $J::get( $p, 'top' ) ) . 'px ' . $J::str( $J::get( $p, 'right' ) ) . 'px ' . $J::str( $J::get( $p, 'bottom' ) ) . 'px ' . $J::str( $J::get( $p, 'left' ) ) . 'px;';
    }

    /** onfocus/onblur/onmouseover/onmouseout border-color handlers. */
    protected function datetime_handlers( $focus, $border, $hover ) {
        $fb = $this->a( $focus );
        $ib = $this->a( $border );
        $hb = $this->a( $hover );
        return 'data-wpvfb-border="' . $fb . '|' . $ib . '|' . $hb . '"';
    }

    /** Label block shared by time/name/date (hardcoded red asterisk span, as in the TS). */
    protected function datetime_label( $field, $gs, $default_name ) {
        $J = 'WPVFB_JS';
        $f = function ( $p ) use ( $field ) { return WPVFB_JS::get( $field, $p ); };
        $g = function ( $p ) use ( $gs ) { return WPVFB_JS::get( $gs, $p ); };
        if ( 'none' === $g( 'labelPlacement' ) || 'hidden' === $f( 'labelVisibility' ) ) {
            return '';
        }
        $label_font_size = ! $J::is_nullish( $J::nc( $f( 'wpvfbLabelFontSize' ), $f( 'fontSize' ) ) ) ? $J::nc( $f( 'wpvfbLabelFontSize' ), $f( 'fontSize' ) ) : $J::or_( $g( 'labelFontSize' ), 15 );
        $label_lh_value = ! $J::is_nullish( $J::nc( $f( 'wpvfbLabelLineHeight' ), $f( 'lineHeight' ) ) ) ? $J::nc( $f( 'wpvfbLabelLineHeight' ), $f( 'lineHeight' ) ) : $J::or_( $g( 'labelLineHeight' ), $g( 'lineHeight' ), 1.5 );
        $label_line_height = ( is_int( $label_lh_value ) || is_float( $label_lh_value ) ) ? $J::str( $label_lh_value ) . 'px' : $label_lh_value;
        $label_font_weight = $J::defined( $field, 'labelFontWeight' ) ? $f( 'labelFontWeight' ) : $J::or_( $g( 'labelFontWeight' ), 600 );
        $label_font_style = $J::or_( $f( 'labelFontStyle' ), 'normal' );
        $left = 'left' === $g( 'labelPlacement' );
        $lm_bottom = $J::defined( $field, 'labelMargin.bottom' ) ? $f( 'labelMargin.bottom' ) : 10;
        return '<label for="' . $this->a( $f( 'id' ) ) . '" class="block text-sm font-medium mb-1"
                      style="' . $this->a( 'color:' . $J::str( $J::or_( $f( 'labelTextColor' ), $g( 'labelTextColor' ), $g( 'primaryTextColor' ) ) ) . ';
                      font-size:' . $J::str( $label_font_size ) . 'px;
                      font-weight:' . $J::str( $label_font_weight ) . ';
                      font-style:' . $J::str( $label_font_style ) . ';
                      line-height:' . $J::str( $label_line_height ) . ';
                      letter-spacing:' . $J::str( $g( 'letterSpacing' ) ) . 'px;
                      width:' . ( $left ? '130px' : 'auto' ) . ';
                      min-width:' . ( $left ? '130px' : 'auto' ) . ';
                      max-width:' . ( $left ? '130px' : 'none' ) . ';
                      text-align:left;
                      overflow-wrap: break-word; white-space: normal;
                      margin-top: ' . $J::str( $J::or_( $f( 'labelMargin.top' ), 0 ) ) . 'px; margin-right: ' . $J::str( $J::or_( $f( 'labelMargin.right' ), 0 ) ) . 'px; margin-bottom: ' . $J::str( $lm_bottom ) . 'px; margin-left: ' . $J::str( $J::or_( $f( 'labelMargin.left' ), 0 ) ) . 'px;' ) . '">
                        ' . $this->t( $J::or_( $f( 'name' ), $default_name ) ) . ' ' . ( $J::truthy( $f( 'required' ) ) ? '<span class="text-red-500" style="color: #ef4444 !important;">*</span>' : '' ) . '
                    </label>';
    }

    /** Description <p> shared by time/name/date/html. */
    protected function datetime_description( $field, $gs, $where, $desc_color ) {
        $J = 'WPVFB_JS';
        if ( $where !== $J::get( $gs, 'descriptionPlacement' ) || ! $J::truthy( $J::get( $field, 'description' ) ) ) {
            return '';
        }
        return '<p class="text-sm ' . ( 'above' === $where ? 'mb-1' : 'mt-1' ) . '" style="' . $this->a( 'color:' . $J::str( $desc_color ) . ';
                        font-size:' . $J::str( $J::get( $gs, 'fontSize' ) ) . 'px;
                        line-height:' . $J::str( $J::or_( $J::get( $gs, 'labelLineHeight' ), $J::get( $gs, 'lineHeight' ) ) ) . 'px;
                        letter-spacing:' . $J::str( $J::get( $gs, 'letterSpacing' ) ) . 'px;' ) . '">
                        ' . $this->t( $J::get( $field, 'description' ) ) . '
                      </p>';
    }

    /** Absolutely positioned field icon <i>. */
    protected function datetime_icon( $field, $icon_position, $icon_color, $left_css, $right_css, $top ) {
        return '<i class="' . $this->a( WPVFB_JS::get( $field, 'fieldIcon' ) ) . '" style="' . $this->a( '
        position: absolute;
        ' . ( 'left' === $icon_position ? $left_css : $right_css ) . '
        top: ' . $top . ';
        transform: translateY(-50%);
        color: ' . WPVFB_JS::str( $icon_color ) . ';
        z-index: 10;
        pointer-events: none;
        font-size: 14px;
      ' ) . '"></i>';
    }

    /** String.prototype.replace(string, string): first occurrence only. */
    protected function datetime_replace_first( $search, $replace, $subject ) {
        $pos = strpos( $subject, $search );
        return false === $pos ? $subject : substr_replace( $subject, $replace, $pos, strlen( $search ) );
    }

    protected function datetime_should_hide( $field ) {
        $J = 'WPVFB_JS';
        $v = $J::get( $field, 'visibility' );
        return 'hidden' === $v || 'administrative' === $v || ( $J::truthy( $J::get( $field, 'enableConditionalLogic' ) ) && ! $J::truthy( $J::get( $field, 'conditionalLogicMet' ) ) );
    }

    // ------------------------------------------------------------------

    /** renderTimeField — route.ts lines 5337-5561 */
    public function render_time_field( $field, $gs ) {
        $J = 'WPVFB_JS';
        $f = function ( $p ) use ( $field ) { return WPVFB_JS::get( $field, $p ); };
        $g = function ( $p ) use ( $gs ) { return WPVFB_JS::get( $gs, $p ); };

        $visibility_style = $this->datetime_should_hide( $field ) ? 'display: none;' : '';
        $custom_class = $J::truthy( $f( 'cssClassName' ) ) ? ' ' . $J::str( $f( 'cssClassName' ) ) : '';
        $label_class = 'left' === $g( 'labelPlacement' ) ? 'flex items-start space-x-4 w-full' : 'flex flex-col';

        $input_border_color = $J::or_( $f( 'inputBorderColor' ), $g( 'inputBorderColor' ), '#D1D5DB' );
        $hover_border_color = $J::or_( $f( 'hoverBorderColor' ), $g( 'hoverBorderColor' ), '#6B7280' );
        $focus_border_color = $J::or_( $f( 'focusBorderColor' ), $g( 'focusBorderColor' ), '#3B82F6' );
        $input_background_color = $J::or_( $f( 'inputBackgroundColor' ), $g( 'inputBackgroundColor' ), '#F9FAFB' );
        $placeholder_text_color = $J::or_( $f( 'placeholderTextColor' ), $g( 'placeholderTextColor' ), '#9CA3AF' );
        $description_color = $J::or_( $f( 'descriptionColor' ), $g( 'descriptionColor' ), '#9CA3AF' );
        $text_color = $J::or_( $f( 'textColor' ), $g( 'inputTextColor' ), $g( 'primaryTextColor' ), '#000000' );

        $time_format = $J::or_( $f( 'timeFormat' ), '12hour' );
        $is12 = '12hour' === $time_format;

        $has_icon = $J::truthy( $f( 'fieldIcon' ) ) && 'none' !== $f( 'fieldIcon' );
        $icon_position = $J::or_( $f( 'iconPosition' ), 'left' );
        $icon_color = $J::or_( $f( 'iconColor' ), '#6B7280' );

        $hour_placeholder = $J::or_( $f( 'subfields.hour.placeholder' ), 'HH' );
        $minute_placeholder = $J::or_( $f( 'subfields.minute.placeholder' ), 'MM' );

        $hour_value = $f( 'defaultValues.hour' ); // `?? undefined`: nullish → omitted
        $minute_value = $f( 'defaultValues.minute' );
        $ampm_value = $is12 ? $J::or_( $f( 'defaultValues.ampm' ), '' ) : '';

        $input_styles = '
    background-color: ' . $J::str( $input_background_color ) . ';
    border-color: ' . $J::str( $input_border_color ) . ';
    border-width: ' . $J::str( $J::or_( $g( 'inputSettings.borderWidth' ), 1 ) ) . 'px;
    border-radius: ' . $J::str( $J::or_( $g( 'inputSettings.borderRadius' ), 4 ) ) . 'px;
    border-style: solid !important;
    font-family: inherit !important;
    color: ' . $J::str( $text_color ) . ';
    font-size: ' . $J::str( $g( 'fontSize' ) ) . 'px;
    line-height: ' . $J::str( $g( 'lineHeight' ) ) . 'px;
    letter-spacing: ' . $J::str( $g( 'letterSpacing' ) ) . 'px;
    padding: 8px;
    transition: border-color 0.2s ease-in-out, background-color 0.2s ease-in-out;
    text-align: center;
    width: 100%;
  ';

        $id_css = $this->css( $f( 'id' ) );
        $ph = $this->css( $placeholder_text_color );
        $placeholder_styles = '
    input[id^="' . $id_css . '"]::placeholder {
      color: ' . $ph . ' !important;
      opacity: 1;
    }
    input[id^="' . $id_css . '"]:-ms-input-placeholder {
      color: ' . $ph . ' !important;
    }
    input[id^="' . $id_css . '"]::-ms-input-placeholder {
      color: ' . $ph . ' !important;
    }
  ';

        $width = $J::str( $J::or_( $f( 'width' ), '100%' ) );
        $time_grid_styles = '
    display: grid;
    grid-template-columns: ' . ( $is12 ? '1fr auto 1fr 1fr' : '1fr auto 1fr' ) . ';
    gap: 8px;
    align-items: center;
    width: ' . ( $has_icon ? 'calc(' . $width . ' - 24px)' : $width ) . ';
    ' . ( $has_icon ? 'margin-left: 24px;' : '' ) . '
  ';

        $handlers = $this->datetime_handlers( $focus_border_color, $input_border_color, $hover_border_color );
        $required_attr = $J::truthy( $f( 'required' ) ) ? 'data-required="true"' : '';
        $id = $J::str( $f( 'id' ) );

        $hour_input_html = '
    <input type="number" id="' . $this->a( $id . '-hour' ) . '" name="' . $this->a( $this->name_attr( $field, '[hour]' ) ) . '"
      placeholder="' . $this->a( $hour_placeholder ) . '"
      ' . ( ! $J::is_nullish( $hour_value ) ? 'value="' . $this->a( $hour_value ) . '"' : '' ) . '
      ' . $required_attr . '
      style="' . $this->a( $input_styles ) . '"
      class="rounded-md border transition-all"
      min="' . ( $is12 ? 1 : 0 ) . '"
      max="' . ( $is12 ? 12 : 23 ) . '"
      ' . $handlers . '
      data-wpvfb-clamp="1"
    />
  ';

        $colon_html = '
    <span style="' . $this->a( 'font-size: 20px; color: ' . $J::str( $text_color ) . '; text-align: center;' ) . '">:</span>
  ';

        $minute_input_html = '
    <input type="number" id="' . $this->a( $id . '-minute' ) . '" name="' . $this->a( $this->name_attr( $field, '[minute]' ) ) . '"
      placeholder="' . $this->a( $minute_placeholder ) . '"
      ' . ( ! $J::is_nullish( $minute_value ) ? 'value="' . $this->a( $minute_value ) . '"' : '' ) . '
      ' . $required_attr . '
      style="' . $this->a( $input_styles ) . '"
      class="rounded-md border transition-all"
      min="0"
      max="59"
      ' . $handlers . '
      data-wpvfb-clamp="1"
    />
  ';

        $ampm_input_html = $is12 ? '
    <select id="' . $this->a( $id . '-ampm' ) . '" name="' . $this->a( $this->name_attr( $field, '[ampm]' ) ) . '"
      ' . $required_attr . '
      style="' . $this->a( $input_styles ) . '"
      class="rounded-md border transition-all"
      ' . $handlers . '
    >
      <option value="">--</option>
      <option value="AM" ' . ( 'AM' === $ampm_value ? 'selected' : '' ) . '>AM</option>
      <option value="PM" ' . ( 'PM' === $ampm_value ? 'selected' : '' ) . '>PM</option>
    </select>
  ' : '';

        $time_input_html = '
    <div class="relative" style="' . $this->a( 'width: ' . $width . ';' ) . '">
      ' . ( $has_icon ? $this->datetime_icon( $field, $icon_position, $icon_color, 'left: 0;', 'right: 0;', '50%' ) : '' ) . '
      <div style="' . $this->a( $time_grid_styles ) . '">
        ' . $hour_input_html . '
        ' . $colon_html . '
        ' . $minute_input_html . '
        ' . $ampm_input_html . '
      </div>
    </div>
  ';

        return '
    <div class="relative' . $this->a( $custom_class ) . '" style="' . $this->a( $this->datetime_wrapper_style( $field, $visibility_style ) ) . '" data-time-format="' . $this->a( $time_format ) . '">
      ' . $this->add_inline_css( $placeholder_styles ) . '
      <div class="flex items-center relative transition-all duration-200 group border-transparent">
        <div class="w-full">
          <div class="relative cursor-default">
            <div class="' . $label_class . '">
              ' . $this->datetime_label( $field, $gs, 'Time' ) . '
              <div class="flex flex-col w-full">
                ' . $this->datetime_description( $field, $gs, 'above', $description_color ) . '
                ' . $time_input_html . '
                ' . $this->datetime_description( $field, $gs, 'below', $description_color ) . '
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  ';
    }

    /** renderHtmlField — route.ts lines 5562-5638 */
    public function render_html_field( $field, $gs ) {
        $J = 'WPVFB_JS';
        $f = function ( $p ) use ( $field ) { return WPVFB_JS::get( $field, $p ); };
        $g = function ( $p ) use ( $gs ) { return WPVFB_JS::get( $gs, $p ); };

        $visibility_style = $this->datetime_should_hide( $field ) ? 'display: none;' : '';
        $custom_class = $J::truthy( $f( 'cssClassName' ) ) ? ' ' . $J::str( $f( 'cssClassName' ) ) : '';
        $left = 'left' === $g( 'labelPlacement' );
        $label_class = $left ? 'flex items-start space-x-4' : 'flex flex-col';
        $description_color = $J::or_( $f( 'descriptionColor' ), $g( 'descriptionColor' ), '#9CA3AF' );

        $html_content_styles = '
    .html-content-wrapper,
    .html-content-wrapper * {
      font-size: 14px;
      width: ' . $this->css( $J::or_( $f( 'width' ), '100%' ) ) . ';
    }
  ';

        $label_html = '';
        if ( 'none' !== $g( 'labelPlacement' ) && 'hidden' !== $f( 'labelVisibility' ) ) {
            $lm_bottom = $J::defined( $field, 'labelMargin.bottom' ) ? $f( 'labelMargin.bottom' ) : 10;
            $label_html = '<label for="' . $this->a( $f( 'id' ) ) . '" class="block text-sm font-medium mb-1"
                      style="' . $this->a( 'color:' . $J::str( $J::or_( $f( 'labelTextColor' ), $g( 'labelTextColor' ), $g( 'primaryTextColor' ) ) ) . ';
                      font-size:' . $J::str( $g( 'fontSize' ) ) . 'px;
                      line-height:' . $J::str( $J::or_( $g( 'labelLineHeight' ), $g( 'lineHeight' ) ) ) . 'px;
                      letter-spacing:' . $J::str( $g( 'letterSpacing' ) ) . 'px;
                      width:' . ( $left ? '130px' : 'auto' ) . ';
                      min-width:' . ( $left ? '130px' : 'auto' ) . ';
                      max-width:' . ( $left ? '130px' : 'none' ) . ';
                      text-align:left;
                      overflow-wrap: break-word; white-space: normal;
                      margin-top: ' . $J::str( $J::or_( $f( 'labelMargin.top' ), 0 ) ) . 'px; margin-right: ' . $J::str( $J::or_( $f( 'labelMargin.right' ), 0 ) ) . 'px; margin-bottom: ' . $J::str( $lm_bottom ) . 'px; margin-left: ' . $J::str( $J::or_( $f( 'labelMargin.left' ), 0 ) ) . 'px;' ) . '">
                        ' . $this->t( $J::or_( $f( 'name' ), 'HTML Field' ) ) . '
                    </label>';
        }

        return '
    <div class="relative' . $this->a( $custom_class ) . '" style="' . $this->a( $this->datetime_wrapper_style( $field, $visibility_style ) ) . '">
      ' . $this->add_inline_css( $html_content_styles ) . '
      <div class="flex items-center relative transition-all duration-200 group border-transparent">
        <div class="w-full">
          <div class="relative cursor-default">
            <div class="' . $label_class . '">
              ' . $label_html . '
              <div class="flex flex-col w-full ' . ( $left ? 'justify-center' : '' ) . '">
                <div class="w-full html-content-wrapper">
                  ' . $this->h( $J::or_( $f( 'htmlContent' ), '<p>Enter your HTML content</p>' ) ) . '
                </div>

                ' . $this->datetime_description( $field, $gs, 'below', $description_color ) . '
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  ';
    }

    /** renderSectionField — route.ts lines 5639-5743 */
    public function render_section_field( $field, $gs ) {
        $J = 'WPVFB_JS';
        $f = function ( $p ) use ( $field ) { return WPVFB_JS::get( $field, $p ); };
        $g = function ( $p ) use ( $gs ) { return WPVFB_JS::get( $gs, $p ); };

        if ( $this->datetime_should_hide( $field ) ) {
            return '';
        }

        $custom_class = $J::truthy( $f( 'cssClassName' ) ) ? ' ' . $J::str( $f( 'cssClassName' ) ) : '';
        $label_class = 'left' === $g( 'labelPlacement' ) ? 'flex items-start space-x-4' : 'flex flex-col';
        $description_color = $J::or_( $f( 'descriptionColor' ), $g( 'descriptionColor' ), '#9CA3AF' );

        // TS interpolates field.headingFormat raw as the tag name; only allow real heading/block tags.
        $heading_tag = $J::str( $J::or_( $f( 'headingFormat' ), 'h3' ) );
        if ( ! in_array( $heading_tag, array( 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'div' ), true ) ) {
            $heading_tag = 'h3';
        }

        $heading_font_size = ! $J::is_nullish( $J::nc( $f( 'wpvfbLabelFontSize' ), $f( 'fontSize' ) ) )
            ? $J::nc( $f( 'wpvfbLabelFontSize' ), $f( 'fontSize' ) )
            : $J::or_( $g( 'headingFontSettings.headingFontSizes.' . $heading_tag ), $g( 'fontSize' ) );
        $heading_lh_value = ! $J::is_nullish( $J::nc( $f( 'wpvfbLabelLineHeight' ), $f( 'lineHeight' ) ) )
            ? $J::nc( $f( 'wpvfbLabelLineHeight' ), $f( 'lineHeight' ) )
            : $J::or_( $g( 'headingFontSettings.headingLineHeight' ), $g( 'lineHeight' ), 1.5 );
        $heading_line_height = ( is_int( $heading_lh_value ) || is_float( $heading_lh_value ) ) ? $J::str( $heading_lh_value ) . 'px' : $heading_lh_value;
        $font_weight = $J::defined( $field, 'labelFontWeight' ) ? $f( 'labelFontWeight' ) : 400;
        $label_font_style = $J::or_( $f( 'labelFontStyle' ), 'normal' );

        $heading_styles = '
    color: ' . $J::str( $J::or_( $f( 'labelTextColor' ), $g( 'labelTextColor' ), $g( 'primaryTextColor' ) ) ) . ';
    font-family: ' . $J::str( $J::or_( $f( 'fontFamily' ), $g( 'fontFamily' ) ) ) . ', sans-serif;
    font-size: ' . $J::str( $heading_font_size ) . 'px;
    line-height: ' . $J::str( $heading_line_height ) . ';
    letter-spacing: ' . $J::str( $J::or_( $g( 'headingFontSettings.headingLetterSpacing' ), $g( 'letterSpacing' ) ) ) . 'px;
    font-weight: ' . $J::str( $font_weight ) . ' !important;
    font-style: ' . $J::str( $label_font_style ) . ';
  ';

        $section_styles = '
    margin-bottom: 16px;
    width: ' . $J::str( $J::or_( $f( 'width' ), '100%' ) ) . ';
  ';

        $desc = function ( $where ) use ( $J, $f, $g, $description_color ) {
            if ( $where !== $g( 'descriptionPlacement' ) || ! $J::truthy( $f( 'description' ) ) ) {
                return '';
            }
            return '<p class="text-sm ' . ( 'above' === $where ? 'mb-2' : 'mt-2' ) . '" style="' . $this->a( 'color:' . $J::str( $description_color ) . ';
              font-size:' . $J::str( $g( 'fontSize' ) ) . 'px;
              line-height:' . $J::str( $g( 'lineHeight' ) ) . 'px;
              letter-spacing:' . $J::str( $g( 'letterSpacing' ) ) . 'px;' ) . '">
              ' . $this->t( $f( 'description' ) ) . '
            </p>';
        };

        $heading_html = 'hidden' !== $f( 'labelVisibility' )
            ? '<' . $heading_tag . ' style="' . $this->a( $heading_styles ) . '">
                ' . $this->t( $J::or_( $f( 'name' ), 'Section Heading' ) ) . '
              </' . $heading_tag . '>'
            : '';

        return '
    <div class="relative' . $this->a( $custom_class ) . '" style="' . $this->a( $section_styles ) . '">
      ' . $desc( 'above' ) . '

      <div class="' . $label_class . '">
        ' . $heading_html . '
      </div>

      <div class="w-full border-t border-gray-300 my-2" style="border-top: 1px solid #D1D5DB; margin-top: 8px; margin-bottom: 8px; display: block !important;"></div>

      ' . $desc( 'below' ) . '
    </div>
  ';
    }

    /** renderNameField — route.ts lines 5744-6083 */
    public function render_name_field( $field, $gs ) {
        $J = 'WPVFB_JS';
        $f = function ( $p ) use ( $field ) { return WPVFB_JS::get( $field, $p ); };
        $g = function ( $p ) use ( $gs ) { return WPVFB_JS::get( $gs, $p ); };

        $visibility_style = $this->datetime_should_hide( $field ) ? 'display: none;' : '';
        $custom_class = $J::truthy( $f( 'cssClassName' ) ) ? ' ' . $J::str( $f( 'cssClassName' ) ) : '';
        $label_class = 'left' === $g( 'labelPlacement' ) ? 'flex items-start space-x-4 w-full' : 'flex flex-col';

        $input_border_color = $J::or_( $f( 'inputBorderColor' ), $g( 'inputBorderColor' ), '#D1D5DB' );
        $hover_border_color = $J::or_( $f( 'hoverBorderColor' ), $g( 'hoverBorderColor' ), '#6B7280' );
        $focus_border_color = $J::or_( $f( 'focusBorderColor' ), $g( 'focusBorderColor' ), '#3B82F6' );
        $input_background_color = $J::or_( $f( 'inputBackgroundColor' ), $g( 'inputBackgroundColor' ), '#F9FAFB' );
        $placeholder_text_color = $J::or_( $f( 'placeholderTextColor' ), $g( 'placeholderTextColor' ), '#9CA3AF' );
        $description_color = $J::or_( $f( 'descriptionColor' ), $g( 'descriptionColor' ), '#9CA3AF' );
        $text_color = $J::or_( $f( 'textColor' ), $g( 'inputTextColor' ), $g( 'primaryTextColor' ), '#000000' );

        $has_icon = $J::truthy( $f( 'fieldIcon' ) ) && 'none' !== $f( 'fieldIcon' );
        $icon_position = $J::or_( $f( 'iconPosition' ), 'left' );
        $icon_color = $J::or_( $f( 'iconColor' ), '#6B7280' );

        $input_padding = $has_icon
            ? ( 'left' === $icon_position ? '8px 8px 8px 32px' : '8px 32px 8px 8px' )
            : '8px';

        $input_styles = '
    background-color: ' . $J::str( $input_background_color ) . ';
    border-color: ' . $J::str( $input_border_color ) . ';
    border-width: ' . $J::str( $J::or_( $g( 'inputSettings.borderWidth' ), 1 ) ) . 'px;
    border-radius: ' . $J::str( $J::or_( $g( 'inputSettings.borderRadius' ), 4 ) ) . 'px;
    border-style: solid !important;
    font-family: inherit !important;
    color: ' . $J::str( $text_color ) . ';
    font-size: ' . $J::str( $g( 'fontSize' ) ) . 'px;
    line-height: ' . $J::str( $g( 'lineHeight' ) ) . 'px;
    letter-spacing: ' . $J::str( $g( 'letterSpacing' ) ) . 'px;
    width: 100%;
    box-sizing: border-box !important;
    padding: ' . $input_padding . ';
    transition: border-color 0.2s ease-in-out, background-color 0.2s ease-in-out;
  ';

        $sid = '#' . $this->css( $f( 'id' ) );
        $ph = $this->css( $placeholder_text_color );
        $sel = function ( $pseudo ) use ( $sid ) {
            $out = array();
            foreach ( array( 'prefix', 'first', 'middle', 'last', 'suffix' ) as $k ) {
                $out[] = $sid . '-' . $k . $pseudo;
            }
            return implode( ",\n    ", $out );
        };
        $placeholder_styles = '
    ' . $sel( '::placeholder' ) . ' {
      color: ' . $ph . ' !important;
      opacity: 1;
    }
    ' . $sel( ':-ms-input-placeholder' ) . ' {
      color: ' . $ph . ' !important;
    }
    ' . $sel( '::-ms-input-placeholder' ) . ' {
      color: ' . $ph . ' !important;
    }
  ';

        $sub_label_styles = '
    font-size: 12px;
    line-height: 16px;
    color: #6B7280;
    font-family: inherit !important;
  ';

        $subfields = $f( 'subfields' );
        $visible_count = 0;
        if ( is_array( $subfields ) ) {
            foreach ( $subfields as $sub ) {
                if ( $J::truthy( $J::nc( $J::get( $sub, 'isVisible' ), false ) ) ) {
                    $visible_count++;
                }
            }
        }
        $visible_subfields_count = max( $visible_count, 2 );

        $grid_styles = '
    display: grid;
    grid-template-columns: repeat(' . $visible_subfields_count . ', minmax(0, 1fr));
    grid-template-areas: none;
    gap: 8px;
    width: ' . $J::str( $J::or_( $f( 'width' ), '100%' ) ) . ';
    min-width: 0;
  ';

        $name_field_responsive_styles = '
    @media (max-width: 768px) {
      .name-field-grid {
        grid-template-columns: 1fr !important;
        gap: 8px !important;
      }
    }
  ';

        $prefix_default_value = $J::or_( $f( 'defaultPrefix' ), '' );
        $prefix_options_html = '';
        foreach ( $J::arr( $f( 'prefixOptions' ) ) as $option ) {
            $ov = $J::get( $option, 'value' );
            $prefix_options_html .= '<option value="' . $this->a( $ov ) . '" ' . ( $J::eq( $ov, $prefix_default_value ) ? 'selected' : '' ) . '>' . $this->t( $J::get( $option, 'label' ) ) . '</option>';
        }

        $handlers = $this->datetime_handlers( $focus_border_color, $input_border_color, $hover_border_color );
        $required_attr = $J::truthy( $f( 'required' ) ) ? 'data-required="true"' : '';
        $id = $J::str( $f( 'id' ) );
        $icon_html = $has_icon ? $this->datetime_icon( $field, $icon_position, $icon_color, 'left: 12px;', 'right: 12px;', '18px' ) : '';
        $sub_label = function ( $key, $default ) use ( $J, $f, $sub_label_styles ) {
            return '<span class="block mt-1" style="' . $this->a( $sub_label_styles ) . '">' . $this->t( $J::or_( $f( 'subfields.' . $key . '.label' ), $default ) ) . '</span>';
        };
        $text_input = function ( $key, $placeholder_default, $label_default ) use ( $J, $f, $field, $id, $required_attr, $input_styles, $handlers, $icon_html, $sub_label ) {
            if ( ! $J::truthy( $f( 'subfields.' . $key . '.isVisible' ) ) ) {
                return '';
            }
            return '
      <div class="relative w-full" style="position: relative; width: 100%; box-sizing: border-box;">
        ' . $icon_html . '
        <input type="text"
          id="' . $this->a( $id . '-' . $key ) . '"
          name="' . $this->a( $this->name_attr( $field, '[' . $key . ']' ) ) . '"
          ' . $required_attr . '
          placeholder="' . $this->a( $J::or_( $f( 'subfields.' . $key . '.placeholder' ), $placeholder_default ) ) . '"
          value="' . $this->a( $J::or_( $f( 'subfields.' . $key . '.defaultValue' ), '' ) ) . '"
          style="' . $this->a( $input_styles ) . '"
          class="w-full rounded-md border transition-all"
          ' . $handlers . '
        />
        ' . $sub_label( $key, $label_default ) . '
      </div>
    ';
        };

        $subfields_html = '';
        if ( $J::truthy( $f( 'subfields.prefix.isVisible' ) ) ) {
            $subfields_html .= '
      <div class="relative w-full" style="position: relative; width: 100%; box-sizing: border-box;">
        ' . $icon_html . '
        <select id="' . $this->a( $id . '-prefix' ) . '"
          name="' . $this->a( $this->name_attr( $field, '[prefix]' ) ) . '"
          ' . $required_attr . '
          style="' . $this->a( $input_styles ) . '"
          class="w-full rounded-md border transition-all"
          ' . $handlers . '
        >
          <option value="">' . $this->t( $J::or_( $f( 'subfields.prefix.placeholder' ), 'Select Prefix' ) ) . '</option>
          ' . $prefix_options_html . '
        </select>
        ' . $sub_label( 'prefix', 'Prefix' ) . '
      </div>
    ';
        }
        $subfields_html .= $text_input( 'first', 'First Name', 'First' );
        $subfields_html .= $text_input( 'middle', 'Middle', 'Middle' );
        $subfields_html .= $text_input( 'last', 'Last Name', 'Last' );
        $subfields_html .= $text_input( 'suffix', 'Suffix', 'Suffix' );

        return '
    <div class="relative' . $this->a( $custom_class ) . '" style="' . $this->a( $this->datetime_wrapper_style( $field, $visibility_style ) ) . '">
      ' . $this->add_inline_css( $placeholder_styles ) . '
      <div class="flex items-center relative transition-all duration-200 group border-transparent" style="' . $this->a( '
        ' . $this->datetime_padding( $field ) . '
      ' ) . '">
        <div class="w-full">
          <div class="relative cursor-default">
            <div class="' . $label_class . '">
              ' . $this->datetime_label( $field, $gs, 'Name' ) . '
              <div class="flex flex-col w-full">
                ' . $this->datetime_description( $field, $gs, 'above', $description_color ) . '
                ' . $this->add_inline_css( $name_field_responsive_styles ) . '
                <div class="grid gap-2 relative w-full name-field-grid" style="' . $this->a( $grid_styles ) . '">
                  ' . $subfields_html . '
                </div>
                ' . $this->datetime_description( $field, $gs, 'below', $description_color ) . '
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  ';
    }

    /** renderDateField — route.ts lines 6084-6448 */
    public function render_date_field( $field, $gs ) {
        $J = 'WPVFB_JS';
        $f = function ( $p ) use ( $field ) { return WPVFB_JS::get( $field, $p ); };
        $g = function ( $p ) use ( $gs ) { return WPVFB_JS::get( $gs, $p ); };

        $visibility_style = $this->datetime_should_hide( $field ) ? 'display: none;' : '';
        $custom_class = $J::truthy( $f( 'cssClassName' ) ) ? ' ' . $J::str( $f( 'cssClassName' ) ) : '';
        $label_class = 'left' === $g( 'labelPlacement' ) ? 'flex items-start space-x-4 w-full' : 'flex flex-col';

        $input_border_color = $J::or_( $f( 'inputBorderColor' ), $g( 'inputBorderColor' ), '#D1D5DB' );
        $hover_border_color = $J::or_( $f( 'hoverBorderColor' ), $g( 'hoverBorderColor' ), '#6B7280' );
        $focus_border_color = $J::or_( $f( 'focusBorderColor' ), $g( 'focusBorderColor' ), '#3B82F6' );
        $input_background_color = $J::or_( $f( 'inputBackgroundColor' ), $g( 'inputBackgroundColor' ), '#F9FAFB' );
        $placeholder_text_color = $J::or_( $f( 'placeholderTextColor' ), $g( 'placeholderTextColor' ), '#9CA3AF' );
        $description_color = $J::or_( $f( 'descriptionColor' ), $g( 'descriptionColor' ), '#9CA3AF' );
        $text_color = $J::or_( $f( 'textColor' ), $g( 'inputTextColor' ), $g( 'primaryTextColor' ), '#000000' );

        $date_input_type = $J::or_( $f( 'dateInputType' ), 'date-field' );
        $date_format = $J::str( $J::or_( $f( 'dateFormat' ), 'mm/dd/yyyy' ) );
        $placeholders = preg_split( '/[-\/.]/', $this->datetime_replace_first( 'yyyy', 'YYYY', $this->datetime_replace_first( 'dd', 'DD', $this->datetime_replace_first( 'mm', 'MM', $date_format ) ) ) );

        $has_icon = $J::truthy( $f( 'fieldIcon' ) ) && 'none' !== $f( 'fieldIcon' );
        $icon_position = $J::or_( $f( 'iconPosition' ), 'left' );
        $icon_color = $J::or_( $f( 'iconColor' ), '#6B7280' );

        $width = $J::str( $J::or_( $f( 'width' ), '100%' ) );
        $input_styles = '
    background-color: ' . $J::str( $input_background_color ) . ';
    border-color: ' . $J::str( $input_border_color ) . ';
    border-width: ' . $J::str( $J::or_( $g( 'inputSettings.borderWidth' ), 1 ) ) . 'px;
    border-radius: ' . $J::str( $J::or_( $g( 'inputSettings.borderRadius' ), 4 ) ) . 'px;
    border-style: solid !important;
    font-family: inherit !important;
    color: ' . $J::str( $text_color ) . ';
    font-size: ' . $J::str( $g( 'fontSize' ) ) . 'px;
    line-height: ' . $J::str( $g( 'lineHeight' ) ) . 'px;
    letter-spacing: ' . $J::str( $g( 'letterSpacing' ) ) . 'px;
    padding: 8px;
    transition: border-color 0.2s ease-in-out, background-color 0.2s ease-in-out;
    width: ' . ( 'date-picker' === $date_input_type ? $width : '100%' ) . ';
  ';

        $ph = $this->css( $placeholder_text_color );
        $placeholder_styles = '
    ::placeholder {
      color: ' . $ph . ' !important;
      opacity: 1;
    }
    :-ms-input-placeholder {
      color: ' . $ph . ' !important;
    }
    ::-ms-input-placeholder {
      color: ' . $ph . ' !important;
    }
  ';

        $default_month = $J::or_( $f( 'defaultValues.month' ), '' );
        $default_day = $J::or_( $f( 'defaultValues.day' ), '' );
        $default_year = $J::or_( $f( 'defaultValues.year' ), '' );

        // Note: the stray "OI" before `width:` is in the the reference builder source (route.ts line 6158); kept for parity.
        $grid_styles = '
    display: flex;
    gap: 8px;
OI    width: ' . ( $has_icon ? 'calc(' . $width . ' - 24px)' : $width ) . ';
    ' . ( $has_icon ? 'margin-left: 24px;' : '' ) . '
  ';

        $handlers = $this->datetime_handlers( $focus_border_color, $input_border_color, $hover_border_color );
        $required_attr = $J::truthy( $f( 'required' ) ) ? 'data-required="true"' : '';
        $id = $J::str( $f( 'id' ) );
        $part_key = function ( $part ) {
            $l = strtolower( $part );
            return 'mm' === $l ? 'month' : ( 'dd' === $l ? 'day' : 'year' );
        };
        $default_for = function ( $key ) use ( $default_month, $default_day, $default_year ) {
            return 'month' === $key ? $default_month : ( 'day' === $key ? $default_day : $default_year );
        };
        $icon_outside = $has_icon ? $this->datetime_icon( $field, $icon_position, $icon_color, 'left: 0;', 'right: 0;', '50%' ) : '';

        // Date field (manual text inputs)
        $parts_html = '';
        foreach ( $placeholders as $part ) {
            $key = $part_key( $part );
            $max_length = 'year' === $key ? 4 : 2;
            $parts_html .= '
            <input type="text"
              id="' . $this->a( $id . '-' . $key ) . '"
              name="' . $this->a( $this->name_attr( $field, '[' . $key . ']' ) ) . '"
              ' . $required_attr . '
              placeholder="' . $this->a( $part ) . '"
              maxlength="' . $max_length . '"
              value="' . $this->a( $default_for( $key ) ) . '"
              style="' . $this->a( $input_styles . ' text-align: center;' ) . '"
              class="w-full px-2 py-1 rounded-md border transition-all"
              ' . $handlers . '
            />
          ';
        }
        $date_field_html = '
    <div class="relative" style="' . $this->a( 'width: ' . $width . ';' ) . '">
      ' . $icon_outside . '
      <div style="' . $this->a( $grid_styles ) . '">
        ' . $parts_html . '
      </div>
    </div>
  ';

        // Date picker (Flatpickr)
        $flatpickr_format = $this->datetime_replace_first( 'dd', 'd', $this->datetime_replace_first( 'mm', 'm', $this->datetime_replace_first( 'yyyy', 'Y', $date_format ) ) );
        $default_date = '';
        if ( $J::truthy( $f( 'defaultValues' ) ) ) {
            $day = $f( 'defaultValues.day' );
            $month = $f( 'defaultValues.month' );
            $year = $f( 'defaultValues.year' );
            if ( $J::truthy( $month ) && $J::truthy( $day ) && $J::truthy( $year ) ) {
                $d = $J::str( $day );
                $mo = $J::str( $month );
                $y = $J::str( $year );
                if ( 'mm/dd/yyyy' === $date_format ) {
                    $default_date = "{$mo}/{$d}/{$y}";
                } elseif ( 'dd/mm/yyyy' === $date_format ) {
                    $default_date = "{$d}/{$mo}/{$y}";
                } elseif ( 'yyyy-mm-dd' === $date_format ) {
                    $default_date = "{$y}-{$mo}-{$d}";
                } elseif ( 'dd-mm-yyyy' === $date_format ) {
                    $default_date = "{$d}-{$mo}-{$y}";
                } elseif ( 'yyyy/mm/dd' === $date_format ) {
                    $default_date = "{$y}/{$mo}/{$d}";
                }
            }
        }

        $c = function ( $v ) { return $this->css( $v ); };
        $date_picker_styles = '
    .flatpickr-wrapper {
      position: relative;
      width: ' . $c( $width ) . ';
    }
    .flatpickr-input {
      background-color: ' . $c( $input_background_color ) . ' !important;
      border-color: ' . $c( $input_border_color ) . ' !important;
      border-width: ' . $c( $J::or_( $g( 'inputSettings.borderWidth' ), 1 ) ) . 'px !important;
      border-radius: ' . $c( $J::or_( $g( 'inputSettings.borderRadius' ), 4 ) ) . 'px !important;
      color: ' . $c( $text_color ) . ' !important;
      font-size: ' . $c( $g( 'fontSize' ) ) . 'px !important;
      padding: 8px ' . ( 'no-icon' !== $f( 'datePickerIcon' ) ? '32px' : '8px' ) . ' 8px 8px !important;
      transition: border-color 0.2s ease-in-out;
      width: 100%;
    }
    .flatpickr-input:hover {
      border-color: ' . $c( $hover_border_color ) . ' !important;
    }
    .flatpickr-input:focus {
      border-color: ' . $c( $focus_border_color ) . ' !important;
      outline: none !important;
      box-shadow: none !important;
    }
    .flatpickr-input::placeholder {
      color: ' . $c( $placeholder_text_color ) . ' !important;
      opacity: 1 !important;
    }
    .flatpickr-calendar {
      font-family: ' . $c( $g( 'fontFamily' ) ) . ', sans-serif;
      font-size: ' . $c( $g( 'fontSize' ) ) . 'px;
      color: ' . $c( $text_color ) . ';
      font-size: 12px !important;
    }
    .flatpickr-day {
      font-size: 12px !important;
    }
    .flatpickr-yearDropdown {
      font-size: 12px !important;
    }
    .flatpickr-monthDropdown-months {
      font-size: 16px !important;
    }
    .flatpickr-time input {
      font-size: 12px !important;
    }
    .flatpickr-icon {
      font-size: 14px !important;
    }
  ';

        $placeholder = $f( 'placeholder' );
        $picker_placeholder = ( $J::truthy( $placeholder ) && '' !== trim( $J::str( $placeholder ) ) ) ? $placeholder : $date_format;
        $booking = $J::truthy( $f( 'bookingMode' ) );
        $blackout_days = $J::is_array( $f( 'bookingBlackoutDays' ) ) ? $J::str( $f( 'bookingBlackoutDays' ) ) : '0,6';
        $icon_pad = $has_icon ? ( 'left' === $icon_position ? 'padding-left: 32px !important;' : 'padding-right: 32px !important;' ) : '';

        $date_picker_html = '
    <div class="flatpickr-wrapper relative">
      ' . ( $has_icon ? $this->datetime_icon( $field, $icon_position, $icon_color, 'left: 12px;', 'right: 12px;', '50%' ) : '' ) . '
      <input type="text"
        id="' . $this->a( $id ) . '"
        name="' . $this->a( $this->name_attr( $field ) ) . '"
        ' . $required_attr . '
        placeholder="' . $this->a( $picker_placeholder ) . '"
        value="' . $this->a( $default_date ) . '"
        style="' . $this->a( $input_styles . ' ' . $icon_pad ) . '"
        class="flatpickr-input rounded-md border transition-all"
        data-flatpickr
        data-date-format="' . $this->a( $flatpickr_format ) . '"
        data-default-value="' . $this->a( $default_date ) . '"
        ' . ( $booking ? 'data-booking-mode="true"' : '' ) . '
        ' . ( $booking ? 'data-booking-slot-duration="' . $this->a( $J::or_( $f( 'bookingSlotDuration' ), 30 ) ) . '"' : '' ) . '
        ' . ( $booking ? 'data-booking-capacity="' . $this->a( $J::or_( $f( 'bookingCapacityPerSlot' ), 1 ) ) . '"' : '' ) . '
        ' . ( $booking ? 'data-booking-start-time="' . $this->a( $J::or_( $f( 'bookingStartTime' ), '09:00' ) ) . '"' : '' ) . '
        ' . ( $booking ? 'data-booking-end-time="' . $this->a( $J::or_( $f( 'bookingEndTime' ), '17:00' ) ) . '"' : '' ) . '
        ' . ( $booking ? 'data-booking-blackout-days="' . $this->a( $blackout_days ) . '"' : '' ) . '
        ' . ( $booking ? 'data-booking-blackout-dates="' . $this->a( $J::or_( $f( 'bookingBlackoutDates' ), '' ) ) . '"' : '' ) . '
        ' . $handlers . '
      />
      ' . ( 'no-icon' !== $f( 'datePickerIcon' )
            ? '<i class="fa fa-calendar absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 flatpickr-icon pointer-events-none"></i>'
            : '' ) . '
    </div>
    ' . ( $booking ? '
    <div class="wpvfb-booking-timeslot-container" id="' . $this->a( 'booking-slots-' . $id ) . '" style="display: none; margin-top: 12px;">
      <div style="font-size: 12px; font-weight: 600; color: #475569; margin-bottom: 8px; display: flex; align-items: center; justify-content: space-between;">
        <span>Select Available Timeslot:</span>
        <span class="wpvfb-booking-selected-date" style="color: #6366F1; font-weight: 700;"></span>
      </div>
      <div class="wpvfb-booking-slots-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(105px, 1fr)); gap: 8px;"></div>
    </div>
    ' : '' ) . '
  ';

        // Date dropdown
        $months = array( 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December' );
        $current_year = (int) gmdate( 'Y' );
        $selects_html = '';
        foreach ( $placeholders as $part ) {
            $key = $part_key( $part );
            $dv = $default_for( $key );
            $sel = function ( $v ) use ( $dv ) {
                return ( is_string( $dv ) && $dv === (string) $v ) ? 'selected' : '';
            };
            $options = '';
            if ( 'month' === $key ) {
                for ( $m = 0; $m < 12; $m++ ) {
                    $options .= '<option value="' . ( $m + 1 ) . '" ' . $sel( $m + 1 ) . '>' . $months[ $m ] . '</option>';
                }
            } elseif ( 'day' === $key ) {
                for ( $d = 0; $d < 31; $d++ ) {
                    $options .= '<option value="' . ( $d + 1 ) . '" ' . $sel( $d + 1 ) . '>' . ( $d + 1 ) . '</option>';
                }
            } else {
                for ( $i = 0; $i < 100; $i++ ) {
                    $yr = $current_year - $i;
                    $options .= '<option value="' . $yr . '" ' . $sel( $yr ) . '>' . $yr . '</option>';
                }
            }
            $selects_html .= '
            <select
              id="' . $this->a( $id . '-' . $key ) . '"
              name="' . $this->a( $this->name_attr( $field, '[' . $key . ']' ) ) . '"
              ' . $required_attr . '
              style="' . $this->a( $input_styles . ' text-align: center;' ) . '"
              class="w-full px-2 py-1 rounded-md border transition-all"
              ' . $handlers . '
            >
              <option value="">' . $this->t( $part ) . '</option>
              ' . $options . '
            </select>
          ';
        }
        // The TS leaves the outer .relative div unclosed here; kept as-is for parity.
        $date_dropdown_html = '
    <div class="relative" style="' . $this->a( 'width: ' . $width . ';' ) . '">
      ' . $icon_outside . '
      <div style="' . $this->a( $grid_styles ) . '">
        ' . $selects_html . '
    </div>
  ';

        $date_input_html = 'date-field' === $date_input_type
            ? $date_field_html
            : ( 'date-picker' === $date_input_type ? $date_picker_html : $date_dropdown_html );

        return '
    <div class="relative' . $this->a( $custom_class ) . '" style="' . $this->a( $this->datetime_wrapper_style( $field, $visibility_style ) ) . '">
      ' . $this->add_inline_css( $placeholder_styles . ( 'date-picker' === $date_input_type ? $date_picker_styles : '' ) ) . '
      <div class="flex items-center relative transition-all duration-200 group border-transparent" style="' . $this->a( '
        ' . $this->datetime_padding( $field ) . '
      ' ) . '">
        <div class="w-full">
          <div class="relative cursor-default">
            <div class="' . $label_class . '">
              ' . $this->datetime_label( $field, $gs, 'Date Field' ) . '
              <div class="flex flex-col w-full">
                ' . $this->datetime_description( $field, $gs, 'above', $description_color ) . '
                ' . $date_input_html . '
                ' . $this->datetime_description( $field, $gs, 'below', $description_color ) . '
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  ';
    }

}
