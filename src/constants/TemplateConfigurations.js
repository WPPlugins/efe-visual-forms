// Bundled form templates (extensions add more with registerTemplates()).
// Each template includes fields, styling, and preview information

export const TEMPLATE_CONFIGURATIONS = {
  blank: {
    name: "Blank Form",
    description: "Start from scratch with a clean slate and build your form from the ground up",
    category: "blank",
    preview: "bg-gradient-to-br from-blue-100 via-indigo-50 to-purple-100",
    icon: "fas fa-file",

    // Empty fields array for blank template
    fields: [],

    // Default styling for blank template
    styling: {
      colors: {
        primaryColor: "#3B82F6",
        backgroundColor: "#FFFFFF",
        backgroundImageUrl: "",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#F9FAFB",
        inputBorderColor: "#D1D5DB",
        hoverBorderColor: "#6B7280",
        focusBorderColor: "#3B82F6",
        primaryTextColor: "#1F2937",
        inputTextColor: "#1F2937",
        labelTextColor: "#1F2937",
        placeholderTextColor: "#9CA3AF",
        descriptionColor: "#6B7280",
        submitTextColor: "#FFFFFF",
        submitBackgroundColor: "#3B82F6",
        selectedValueColor: "#1F2937",
        disabledBackgroundColor: "#E5E7EB",
        disabledTextColor: "#9CA3AF"
      },
      typography: {
        fontFamily: "Inter",
        fontSize: 14,
        lineHeight: 20,
        letterSpacing: 0,
        headingFontSizes: { h1: 32, h2: 28, h3: 24, h4: 20 },
        headingLineHeight: 36,
        headingLetterSpacing: 0,
        labelFontSize: 14,
        labelFontWeight: 500,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 8
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "600px",
        wrapperMaxWidthUnit: "px",
        formPadding: { top: 25, right: 20, bottom: 20, left: 20 },
        formBorderRadius: 0,
        formBorderWidth: 1,
        formBorderColor: "#E5E7EB"
      }
    }
  },
  "contact-style-1": {
    name: "Split Contact Form",
    description: "Professional split layout with blue hero panel and clean modern form design",
    category: "contact",
    preview: "bg-gradient-to-br from-blue-500 to-blue-700",
    previewImage: "/images/template/template-style-1.webp",
    icon: "fas fa-envelope",

    fields: [
      {
        "id": "21fe2863-85ee-4a52-a43e-9d1eddd524bf",
        "type": "grid",
        "width": "100%",
        "columns": {
          "column1": [
            {
              "id": "cd3792dc-afa4-43e0-a6df-362bf56080c8",
              "name": "Brand Logo",
              "type": "image",
              "label": "Brand Logo",
              "options": [],
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 15
              },
              "imageUrl": "/images/template/your-logo.svg",
              "required": false,
              "fieldIcon": "none",
              "iconColor": "#6B7280",
              "imageSize": "custom",
              "description": "",
              "placeholder": "",
              "defaultValue": "",
              "iconPosition": "left",
              "imageAltText": "Your logo",
              "imageAlignment": "left",
              "imageBoxShadow": "none",
              "labelVisibility": "hidden",
              "imageBorderColor": "transparent",
              "imageBorderWidth": 0,
              "imageCustomWidth": 50,
              "imageBorderRadius": 0,
              "imageCustomHeight": 50,
              "noMarginForOuterDiv": false,
              "imageBackgroundColor": "transparent",
              "backgroundImageHeight": 300,
              "enableBackgroundHeight": false,
              "imageBorderRadiusTopLeft": 0,
              "imageBorderRadiusTopRight": 0,
              "imageBorderRadiusBottomLeft": 0,
              "imageBorderRadiusBottomRight": 0
            },
            {
              "id": "cb63b3ad-4b76-48ca-91e1-7990d0eb65f7",
              "name": "Brand Name",
              "type": "static-content",
              "index": 1,
              "label": "Brand Name",
              "content": "Your Brand",
              "options": [],
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 65
              },
              "fontSize": 24,
              "listIcon": "fas fa-circle",
              "required": false,
              "fieldIcon": "none",
              "iconColor": "#6B7280",
              "isEditing": true,
              "textAlign": "left",
              "textColor": "#FFFFFF",
              "textStyle": {
                "bold": true,
                "italic": false,
                "underline": false
              },
              "lineHeight": 1.2,
              "contentType": "paragraph",
              "description": "",
              "placeholder": "",
              "defaultValue": "",
              "iconPosition": "left",
              "listIconColor": "#6B7280",
              "backgroundColor": "transparent",
              "labelVisibility": "visible",
              "socialIconsSize": 24,
              "socialIconsUrls": {},
              "listIconPosition": "left",
              "socialIconsColor": "#6B7280",
              "useOriginalColors": false,
              "socialIconsGridGap": 12,
              "selectedSocialIcons": [],
              "socialIconsGridWidth": 100,
              "socialIconsGridColumns": 3
            },
            {
              "id": "48a3e62c-fd1d-4ad6-9b57-575ef53fc154",
              "name": "Main Heading",
              "type": "static-content",
              "index": 2,
              "label": "Main Heading",
              "content": "Reach us",
              "options": [],
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 30
              },
              "fontSize": 48,
              "listIcon": "fas fa-circle",
              "required": false,
              "fieldIcon": "none",
              "iconColor": "#6B7280",
              "isEditing": true,
              "textAlign": "left",
              "textColor": "#FFFFFF",
              "textStyle": {
                "bold": true,
                "italic": false,
                "underline": false
              },
              "lineHeight": 1.2,
              "contentType": "heading1",
              "description": "",
              "placeholder": "",
              "defaultValue": "",
              "iconPosition": "left",
              "listIconColor": "#6B7280",
              "backgroundColor": "transparent",
              "labelVisibility": "visible",
              "socialIconsSize": 24,
              "socialIconsUrls": {},
              "listIconPosition": "left",
              "socialIconsColor": "#6B7280",
              "useOriginalColors": false,
              "socialIconsGridGap": 12,
              "selectedSocialIcons": [],
              "socialIconsGridWidth": 100,
              "socialIconsGridColumns": 3
            },
            {
              "id": "af47a703-c7ab-4605-b06a-0211d649a3c3",
              "name": "Subtitle",
              "type": "static-content",
              "label": "Subtitle",
              "content": "Feel free to send us any message at any give time",
              "options": [],
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "fontSize": 18,
              "listIcon": "fas fa-circle",
              "required": false,
              "fieldIcon": "none",
              "iconColor": "#6B7280",
              "textAlign": "left",
              "textColor": "#FFFFFF",
              "textStyle": {
                "bold": false,
                "italic": false,
                "underline": false
              },
              "lineHeight": 1.2,
              "contentType": "paragraph",
              "description": "",
              "placeholder": "",
              "defaultValue": "",
              "iconPosition": "left",
              "listIconColor": "#6B7280",
              "backgroundColor": "transparent",
              "labelVisibility": "visible",
              "socialIconsSize": 24,
              "socialIconsUrls": {},
              "listIconPosition": "left",
              "socialIconsColor": "#6B7280",
              "useOriginalColors": false,
              "socialIconsGridGap": 12,
              "selectedSocialIcons": [],
              "socialIconsGridWidth": 100,
              "socialIconsGridColumns": 3
            }
          ],
          "column2": [
            {
              "id": "29566fe8-ca02-415b-b211-c46f863e7fda",
              "name": "Name",
              "type": "name",
              "label": "Name",
              "options": [],
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 16,
                "left": 0,
                "right": 0,
                "bottom": 31
              },
              "required": true,
              "fieldIcon": "fas fa-user",
              "iconColor": "#6B7280",
              "subfields": {
                "last": {
                  "label": "Last",
                  "isVisible": true,
                  "defaultLabel": "Last"
                },
                "first": {
                  "label": "First",
                  "isVisible": true,
                  "defaultLabel": "First"
                },
                "middle": {
                  "label": "Middle",
                  "isVisible": false,
                  "defaultLabel": "Middle"
                },
                "prefix": {
                  "label": "Prefix",
                  "isVisible": false,
                  "defaultLabel": "Prefix"
                },
                "suffix": {
                  "label": "Suffix",
                  "isVisible": false,
                  "defaultLabel": "Suffix"
                }
              },
              "description": "",
              "placeholder": "John Doe",
              "defaultValue": "",
              "iconPosition": "left",
              "labelVisibility": "visible"
            },
            {
              "id": "2560e434-0181-40d0-9d91-7d7f4e0ea6b3",
              "name": "Email",
              "type": "email",
              "label": "Email",
              "options": [],
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 31
              },
              "required": true,
              "fieldIcon": "fas fa-envelope",
              "iconColor": "#6B7280",
              "description": "",
              "placeholder": "example@email.com",
              "defaultValue": "",
              "iconPosition": "left",
              "labelVisibility": "visible"
            },
            {
              "id": "89cae4dc-1203-4d9b-8d15-41c0aa3dfd03",
              "name": "Message",
              "type": "textarea",
              "label": "Message",
              "options": [],
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 39
              },
              "required": true,
              "fieldIcon": "fas fa-comment",
              "iconColor": "#6B7280",
              "description": "",
              "placeholder": "Hi there...write your message here",
              "defaultValue": "",
              "iconPosition": "left",
              "labelVisibility": "visible"
            },
            {
              "id": "e736b83d-6091-4278-a342-d97b4bb2c34c",
              "name": "Submit",
              "type": "submit",
              "label": "send",
              "options": [],
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 47
              },
              "required": false,
              "fieldIcon": "none",
              "iconColor": "#6B7280",
              "description": "",
              "placeholder": "",
              "defaultValue": "",
              "iconPosition": "left",
              "labelVisibility": "visible",
              "fieldBorderRadius": 0,
              "noMarginForOuterDiv": false
            }
          ]
        },
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "required": false,
        "fieldIcon": null,
        "iconColor": "#6B7280",
        "textColor": "#000000",
        "fontFamily": "Arial",
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "transparent",
        "borderWidth": 0,
        "columnCount": 2,
        "description": "",
        "placeholder": "",
        "borderRadius": 0,
        "columnWidths": "equal",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "columnPaddings": {
          "column1": {
            "top": 48,
            "left": 32,
            "right": 32,
            "bottom": 48
          },
          "column2": {
            "top": 32,
            "left": 32,
            "right": 32,
            "bottom": 32
          }
        },
        "dropShadowBlur": 25,
        "backgroundColor": "transparent",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "dropShadowColor": "#bdbdbd",
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderRadiusScope": "column1",
        "borderWidthBottom": 1,
        "columnBackgrounds": {
          "column1": {
            "backgroundColor": "#4680dd",
            "backgroundImageUrl": "",
            "backgroundImageSize": "cover",
            "backgroundImageRepeat": "no-repeat",
            "backgroundImagePosition": "center"
          },
          "column2": {
            "backgroundColor": "#ffffff",
            "backgroundImageUrl": "",
            "backgroundImageSize": "cover",
            "backgroundImageRepeat": "no-repeat",
            "backgroundImagePosition": "center"
          }
        },
        "columnDropShadows": {
          "column1": {
            "dropShadowBlur": 0,
            "dropShadowColor": "transparent",
            "dropShadowOffsetX": 0,
            "dropShadowOffsetY": 0
          },
          "column2": {
            "dropShadowBlur": 0,
            "dropShadowColor": "transparent",
            "dropShadowOffsetX": 0,
            "dropShadowOffsetY": 0
          }
        },
        "dropShadowOffsetX": -2,
        "dropShadowOffsetY": 1,
        "useRichTextEditor": false,
        "backgroundImageUrl": "",
        "borderRadiusBottom": 0,
        "columnBorderRadius": {
          "column1": {
            "topLeft": 0,
            "topRight": 0,
            "bottomLeft": 0,
            "bottomRight": 0
          },
          "column2": {
            "topLeft": 0,
            "topRight": 0,
            "bottomLeft": 0,
            "bottomRight": 0
          }
        },
        "backgroundImageSize": "cover",
        "conditionalLogicMet": true,
        "backgroundImageRepeat": "no-repeat",
        "enableConditionalLogic": false,
        "backgroundImagePosition": "center"
      }
    ],

    styling: {
      colors: {
        primaryColor: "#3B82F6",
        backgroundColor: "transparent",
        backgroundImageUrl: "",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#FFFFFF",
        inputBorderColor: "#CBD5E1",
        hoverBorderColor: "#94A3B8",
        focusBorderColor: "#3B82F6",
        primaryTextColor: "#1E293B",
        inputTextColor: "#1E293B",
        labelTextColor: "#1E293B",
        placeholderTextColor: "#64748B",
        descriptionColor: "#64748B",
        submitTextColor: "#FFFFFF",
        submitBackgroundColor: "#3B82F6",
        selectedValueColor: "#1E293B",
        disabledBackgroundColor: "#F1F5F9",
        disabledTextColor: "#94A3B8"
      },
      typography: {
        fontFamily: "Inter",
        fontSize: 14,
        lineHeight: 20,
        letterSpacing: 0,
        headingFontSizes: { h1: 32, h2: 28, h3: 24, h4: 20 },
        headingLineHeight: 36,
        headingLetterSpacing: 0,
        labelFontSize: 14,
        labelFontWeight: 500,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 8
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "800px",
        wrapperMaxWidthUnit: "px",
        wrapperMaxHeight: "auto",
        formPadding: { top: 0, left: 0, right: 0, bottom: 0 },
        formBorderRadius: 0,
        previewShadow: {
          color: "transparent",
          offsetX: 0,
          offsetY: 0,
          blur: 0
        },
        globalColorScheme: {
          primaryColor: "#3B82F6",
          inputTextColor: "#1E293B",
          labelTextColor: "#1E293B",
          backgroundColor: "transparent",
          submitTextColor: "#FFFFFF",
          descriptionColor: "#64748B",
          focusBorderColor: "#3B82F6",
          hoverBorderColor: "#94A3B8",
          inputBorderColor: "#CBD5E1",
          primaryTextColor: "#1E293B",
          disabledTextColor: "#94A3B8",
          backgroundImageUrl: "",
          selectedValueColor: "#1E293B",
          backgroundImageSize: "cover",
          inputBackgroundColor: "#FFFFFF",
          placeholderTextColor: "#64748B",
          backgroundImageRepeat: "no-repeat",
          submitBackgroundColor: "#3B82F6",
          backgroundImagePosition: "center",
          disabledBackgroundColor: "#F1F5F9"
        }
      }
    }
  },
  "contact-style-2": {
    name: "Clean Contact Form",
    description: "Professional contact form with clean layout and modern styling design",
    category: "contact",
    preview: "bg-gradient-to-br from-blue-500 to-blue-700",
    previewImage: "/images/template/template-style-2.webp",
    icon: "fas fa-address-card",

    fields: [
      {
        "id": "0a8eca66-2495-4257-a5d1-2186721d5cb1",
        "name": "Header Title",
        "type": "static-content",
        "width": "100%",
        "content": "Get In Touch",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "fontSize": 29,
        "required": false,
        "fieldIcon": "none",
        "iconColor": "#6B7280",
        "textAlign": "left",
        "textColor": "#000000",
        "textStyle": {
          "bold": true,
          "italic": false,
          "underline": false
        },
        "fontFamily": "Arial",
        "lineHeight": 1.2,
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "#000000",
        "contentType": "heading1",
        "description": "",
        "placeholder": "",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "backgroundColor": "transparent",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderWidthBottom": 1,
        "useRichTextEditor": false,
        "borderRadiusBottom": 0,
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      },
      {
        "id": "adf6de5c-4c02-4de3-8a99-074576ea26be",
        "name": "Header Subtitle",
        "type": "static-content",
        "width": "100%",
        "content": "You can reach us any time",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 20,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "fontSize": 14,
        "required": false,
        "fieldIcon": "none",
        "iconColor": "#6B7280",
        "textAlign": "left",
        "textColor": "#000000",
        "textStyle": {
          "bold": false,
          "italic": false,
          "underline": false
        },
        "fontFamily": "Arial",
        "lineHeight": 1.2,
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "#000000",
        "contentType": "paragraph",
        "description": "",
        "placeholder": "",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "backgroundColor": "transparent",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderWidthBottom": 1,
        "useRichTextEditor": false,
        "borderRadiusBottom": 0,
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      },
      {
        "id": "e1e0c4f9-953c-45d1-90ec-0aadef2100cb",
        "name": "Name",
        "type": "name",
        "width": "100%",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 30,
          "left": 0,
          "right": 0,
          "bottom": 15
        },
        "required": false,
        "fieldIcon": "fas fa-user",
        "iconColor": "#6B7280",
        "subfields": {
          "last": {
            "label": "Last",
            "isVisible": true,
            "defaultLabel": "Last"
          },
          "first": {
            "label": "First",
            "isVisible": true,
            "defaultLabel": "First"
          },
          "middle": {
            "label": "Middle",
            "isVisible": false,
            "defaultLabel": "Middle"
          },
          "prefix": {
            "label": "Prefix",
            "isVisible": false,
            "defaultLabel": "Prefix"
          },
          "suffix": {
            "label": "Suffix",
            "isVisible": false,
            "defaultLabel": "Suffix"
          }
        },
        "textColor": "#000000",
        "fontFamily": "Arial",
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "#000000",
        "description": "",
        "placeholder": "",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "defaultPrefix": "",
        "prefixOptions": [],
        "borderWidthTop": 1,
        "backgroundColor": "#ffffff",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderWidthBottom": 1,
        "useRichTextEditor": false,
        "borderRadiusBottom": 0,
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      },
      {
        "id": "15313866-3501-4dce-b533-42d4cabb8ad9",
        "name": "Email",
        "type": "email",
        "width": "100%",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 15
        },
        "required": false,
        "fieldIcon": "fas fa-envelope",
        "iconColor": "#6B7280",
        "textColor": "#000000",
        "fontFamily": "Arial",
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "#000000",
        "description": "",
        "placeholder": "",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "backgroundColor": "#ffffff",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderWidthBottom": 1,
        "useRichTextEditor": false,
        "borderRadiusBottom": 0,
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      },
      {
        "id": "853b3f2c-43ad-49e6-96d0-cad03f7fc460",
        "name": "Phone",
        "type": "tel",
        "width": "100%",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 15
        },
        "required": false,
        "fieldIcon": "fas fa-phone",
        "iconColor": "#6B7280",
        "textColor": "#000000",
        "fontFamily": "Arial",
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "#000000",
        "description": "",
        "placeholder": "",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "backgroundColor": "#ffffff",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderWidthBottom": 1,
        "useRichTextEditor": false,
        "borderRadiusBottom": 0,
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      },
      {
        "id": "e4d30e61-45b7-423a-8e0f-ed5878be5f58",
        "name": "Message",
        "label": "Message",
        "type": "textarea",
        "width": "100%",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 15
        },
        "required": false,
        "fieldIcon": "fas fa-comment",
        "iconColor": "#6B7280",
        "textColor": "#000000",
        "fontFamily": "Arial",
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "#000000",
        "description": "",
        "placeholder": "Please let us know",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "textareaHeight": 100,
        "backgroundColor": "#ffffff",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderWidthBottom": 1,
        "useRichTextEditor": false,
        "borderRadiusBottom": 0,
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      },
      {
        "id": "292cd57c-1357-438e-b1a2-d6b23ab290a8",
        "name": "Submit",
        "type": "submit",
        "width": "100%",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 15
        },
        "required": false,
        "fieldIcon": "none",
        "iconColor": "#6B7280",
        "textColor": "#ffffff",
        "fontFamily": "Arial",
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "#000000",
        "description": "",
        "placeholder": "",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "backgroundColor": "#007bff",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderWidthBottom": 1,
        "fieldBorderRadius": 20,
        "useRichTextEditor": false,
        "borderRadiusBottom": 0,
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      },
      {
        "id": "ea9c3b72-b84f-4c41-a053-4e360c66a818",
        "name": "Legal Text",
        "type": "static-content",
        "width": "100%",
        "content": "By contacting us, you agree to our <b>Terms of service</b> and <b>Privacy Policy</b>",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 20,
          "left": 30,
          "right": 30,
          "bottom": 15
        },
        "fontSize": 14,
        "required": false,
        "fieldIcon": "none",
        "iconColor": "#6B7280",
        "textAlign": "center",
        "textColor": "#000000",
        "textStyle": {
          "bold": false,
          "italic": false,
          "underline": false
        },
        "fontFamily": "Arial",
        "lineHeight": 1.2,
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "#000000",
        "contentType": "paragraph",
        "description": "",
        "placeholder": "",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "backgroundColor": "transparent",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderWidthBottom": 1,
        "useRichTextEditor": false,
        "borderRadiusBottom": 0,
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      }
    ],

    styling: {
      colors: {
        primaryColor: "#3B82F6",
        backgroundColor: "#ffffff",
        backgroundImageUrl: "",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#F9FAFB",
        inputBorderColor: "#D1D5DB",
        hoverBorderColor: "#6B7280",
        focusBorderColor: "#3B82F6",
        primaryTextColor: "#1F2937",
        inputTextColor: "#1F2937",
        labelTextColor: "#1F2937",
        placeholderTextColor: "#9CA3AF",
        descriptionColor: "#6B7280",
        submitTextColor: "#FFFFFF",
        submitBackgroundColor: "#3B82F6",
        selectedValueColor: "#1F2937",
        disabledBackgroundColor: "#E5E7EB",
        disabledTextColor: "#9CA3AF"
      },
      typography: {
        fontFamily: "Inter",
        fontSize: 14,
        lineHeight: 20,
        letterSpacing: 0,
        headingFontSizes: { h1: 32, h2: 28, h3: 24, h4: 20 },
        headingLineHeight: 36,
        headingLetterSpacing: 0,
        labelFontSize: 14,
        labelFontWeight: 500,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 20
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "520px",
        wrapperMaxWidthUnit: "px",
        wrapperMaxHeight: "none",
        formPadding: { top: 40, left: 30, right: 30, bottom: 30 },
        formBorderRadius: 14,
        previewShadow: {
          color: "#bababa",
          offsetX: -2,
          offsetY: 2,
          blur: 20
        },
        globalColorScheme: {
          primaryColor: "#3B82F6",
          inputTextColor: "#1F2937",
          labelTextColor: "#1F2937",
          backgroundColor: "#ffffff",
          submitTextColor: "#FFFFFF",
          descriptionColor: "#6B7280",
          focusBorderColor: "#3B82F6",
          hoverBorderColor: "#6B7280",
          inputBorderColor: "#D1D5DB",
          primaryTextColor: "#1F2937",
          disabledTextColor: "#9CA3AF",
          backgroundImageUrl: "",
          selectedValueColor: "#1F2937",
          backgroundImageSize: "cover",
          inputBackgroundColor: "#F9FAFB",
          placeholderTextColor: "#9CA3AF",
          backgroundImageRepeat: "no-repeat",
          submitBackgroundColor: "#3B82F6",
          backgroundImagePosition: "center",
          disabledBackgroundColor: "#E5E7EB"
        }
      }
    }
  },
  "contact-style-3": {
    name: "Modern Project Inquiry Form",
    description: "Professional two-column layout with dark form panel and architectural imagery design",
    category: "contact",
    preview: "bg-transparent",
    previewImage: "/images/template/template-style-3.webp",
    icon: "fas fa-building",

    fields: [
      {
        type: "grid",
        columnCount: 2,
        width: "100%",
        backgroundColor: "transparent",
        borderColor: "transparent",
        borderRadius: 0,
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        dropShadowColor: "transparent",
        dropShadowOffsetX: 0,
        dropShadowOffsetY: 0,
        dropShadowBlur: 0,
        columnDropShadows: {
          column1: {
            dropShadowColor: "transparent",
            dropShadowOffsetX: 0,
            dropShadowOffsetY: 0,
            dropShadowBlur: 0
          },
          column2: {
            dropShadowColor: "transparent",
            dropShadowOffsetX: 0,
            dropShadowOffsetY: 0,
            dropShadowBlur: 0
          }
        },
        columnBackgrounds: {
          column1: {
            backgroundColor: "#1a1a1a",
            backgroundImageUrl: "",
            backgroundImageSize: "cover",
            backgroundImagePosition: "center",
            backgroundImageRepeat: "no-repeat"
          },
          column2: {
            backgroundColor: "transparent",
            backgroundImageUrl: "/images/template/modern-mesh-bg.webp",
            backgroundImageSize: "cover",
            backgroundImagePosition: "center",
            backgroundImageRepeat: "no-repeat"
          }
        },
        columnPaddings: {
          column1: {
            top: 48,
            right: 48,
            bottom: 48,
            left: 48
          },
          column2: {
            top: 0,
            right: 0,
            bottom: 0,
            left: 0
          }
        },
        columns: {
          column1: [
            {
              type: "static-content",
              label: "Main Heading",
              content: "Let's build an awesome project together!",
              contentType: "heading1",
              textStyle: {
                bold: true,
                italic: false,
                underline: false,
              },
              textColor: "#FFFFFF",
              backgroundColor: "transparent",
              textAlign: "left",
              fontSize: 32,
              lineHeight: 1.2,
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 0, bottom: 47, left: 0 }
            },
            {
              type: "name",
              name: "Your name",
              label: "Your name",
              required: true,
              placeholder: "Enter name",
              fieldIcon: "fas fa-user",
              iconPosition: "left",
              iconColor: "#ffffff",
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 0, bottom: 31, left: 0 }
            },
            {
              type: "email",
              name: "Your email",
              label: "Your email",
              required: true,
              placeholder: "Enter email",
              fieldIcon: "fas fa-envelope",
              iconPosition: "left",
              iconColor: "#ffffff",
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 0, bottom: 31, left: 0 }
            },
            {
              type: "text",
              name: "Your company",
              label: "Your company",
              required: false,
              placeholder: "Company name",
              fieldIcon: "fas fa-building",
              iconPosition: "left",
              iconColor: "#ffffff",
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 0, bottom: 31, left: 0 }
            },
            {
              type: "text",
              name: "Budget Range",
              label: "Budget Range",
              required: false,
              placeholder: "In USD",
              fieldIcon: "fas fa-dollar-sign",
              iconPosition: "left",
              iconColor: "#ffffff",
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 0, bottom: 31, left: 0 }
            },
            {
              type: "textarea",
              name: "Message",
              label: "Message",
              required: true,
              placeholder: "Message...",
              fieldIcon: "fas fa-comment",
              iconPosition: "left",
              iconColor: "#ffffff",
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 0, bottom: 39, left: 0 },
              textareaHeight: 120,
              maxLength: 250
            },
            {
              type: "submit",
              name: "Submit",
              label: "Send",
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 0, bottom: 15, left: 0 }
            }
          ],
          column2: []
        }
      }
    ],

    styling: {
      colors: {
        primaryColor: "#FFFFFF",
        backgroundColor: "transparent",
        backgroundImageUrl: "",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#2a2a2a",
        inputBorderColor: "#404040",
        hoverBorderColor: "#606060",
        focusBorderColor: "#FFFFFF",
        primaryTextColor: "#FFFFFF",
        inputTextColor: "#FFFFFF",
        labelTextColor: "#FFFFFF",
        placeholderTextColor: "#a0a0a0",
        descriptionColor: "#a0a0a0",
        submitTextColor: "#000000",
        submitBackgroundColor: "#FFFFFF",
        selectedValueColor: "#FFFFFF",
        disabledBackgroundColor: "#404040",
        disabledTextColor: "#606060"
      },
      typography: {
        fontFamily: "Inter",
        fontSize: 14,
        lineHeight: 20,
        letterSpacing: 0,
        headingFontSizes: { h1: 32, h2: 28, h3: 24, h4: 20 },
        headingLineHeight: 36,
        headingLetterSpacing: 0,
        labelFontSize: 14,
        labelFontWeight: 500,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 8
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "800px",
        wrapperMaxWidthUnit: "px",
        formPadding: {
          top: 0,
          left: 0,
          right: 0,
          bottom: 0
        },
        previewShadow: {
          color: "transparent",
          offsetX: 0,
          offsetY: 0,
          blur: 0
        }
      }
    }
  },
  "contact-style-4": {
    name: "Nature-Inspired Contact Form",
    description: "Two-column layout with natural landscape background and bright, organic color scheme",
    category: "contact",
    preview: "bg-transparent",
    previewImage: "/images/template/template-style-4.webp",
    icon: "fas fa-leaf",

    fields: [
      {
        type: "grid",
        columnCount: 2,
        width: "100%",
        backgroundColor: "transparent",
        borderColor: "transparent",
        borderRadius: 0,
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        dropShadowColor: "transparent",
        dropShadowOffsetX: 0,
        dropShadowOffsetY: 0,
        dropShadowBlur: 0,
        columnDropShadows: {
          column1: {
            dropShadowColor: "transparent",
            dropShadowOffsetX: 0,
            dropShadowOffsetY: 0,
            dropShadowBlur: 0
          },
          column2: {
            dropShadowColor: "transparent",
            dropShadowOffsetX: 0,
            dropShadowOffsetY: 0,
            dropShadowBlur: 0
          }
        },
        columnBackgrounds: {
          column1: {
            backgroundColor: "#065F46",
            backgroundImageUrl: "",
            backgroundImageSize: "cover",
            backgroundImagePosition: "center",
            backgroundImageRepeat: "no-repeat"
          },
          column2: {
            backgroundColor: "transparent",
            backgroundImageUrl: "/images/template/modern-mesh-bg.webp",
            backgroundImageSize: "cover",
            backgroundImagePosition: "center",
            backgroundImageRepeat: "no-repeat"
          }
        },
        columnPaddings: {
          column1: {
            top: 48,
            right: 48,
            bottom: 48,
            left: 48
          },
          column2: {
            top: 0,
            right: 0,
            bottom: 0,
            left: 0
          }
        },
        columns: {
          column1: [
            {
              type: "static-content",
              label: "Main Heading",
              content: "Let's create something beautiful together!",
              contentType: "heading1",
              textStyle: {
                bold: true,
                italic: false,
                underline: false,
              },
              textColor: "#FFFFFF",
              backgroundColor: "transparent",
              textAlign: "left",
              fontSize: 32,
              lineHeight: 1.2,
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 0, bottom: 47, left: 0 }
            },
            {
              type: "name",
              name: "Your name",
              label: "Your name",
              required: true,
              placeholder: "Enter name",
              fieldIcon: "fas fa-user",
              iconPosition: "left",
              iconColor: "#000000",
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 0, bottom: 31, left: 0 }
            },
            {
              type: "email",
              name: "Your email",
              label: "Your email",
              required: true,
              placeholder: "Enter email",
              fieldIcon: "fas fa-envelope",
              iconPosition: "left",
              iconColor: "#000000",
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 0, bottom: 31, left: 0 }
            },
            {
              type: "text",
              name: "Your company",
              label: "Your company",
              required: false,
              placeholder: "Company name",
              fieldIcon: "fas fa-building",
              iconPosition: "left",
              iconColor: "#000000",
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 0, bottom: 31, left: 0 }
            },
            {
              type: "textarea",
              name: "Message",
              label: "Tell us about your project",
              required: true,
              placeholder: "Share your vision with us...",
              fieldIcon: "fas fa-leaf",
              iconPosition: "left",
              iconColor: "#000000",
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 0, bottom: 39, left: 0 },
              textareaHeight: 120,
              maxLength: 500
            },
            {
              type: "submit",
              name: "Submit",
              label: "Send Message",
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 0, bottom: 15, left: 0 }
            }
          ],
          column2: []
        }
      }
    ],

    styling: {
      colors: {
        primaryColor: "#10B981",
        backgroundColor: "transparent",
        backgroundImageUrl: "",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#FFFFFF",
        inputBorderColor: "#D1FAE5",
        hoverBorderColor: "#6EE7B7",
        focusBorderColor: "#10B981",
        primaryTextColor: "#000000",
        inputTextColor: "#000000",
        labelTextColor: "#FFFFFF",
        placeholderTextColor: "#9CA3AF",
        descriptionColor: "#E5E7EB",
        submitTextColor: "#FFFFFF",
        submitBackgroundColor: "#92400E",
        selectedValueColor: "#000000",
        disabledBackgroundColor: "#F3F4F6",
        disabledTextColor: "#9CA3AF"
      },
      typography: {
        fontFamily: "Inter",
        fontSize: 14,
        lineHeight: 20,
        letterSpacing: 0,
        headingFontSizes: { h1: 32, h2: 28, h3: 24, h4: 20 },
        headingLineHeight: 36,
        headingLetterSpacing: 0,
        labelFontSize: 14,
        labelFontWeight: 500,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 8
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "800px",
        wrapperMaxWidthUnit: "px",
        formPadding: {
          top: 0,
          left: 0,
          right: 0,
          bottom: 0
        },
        previewShadow: {
          color: "transparent",
          offsetX: 0,
          offsetY: 0,
          blur: 0
        }
      }
    }
  },
  "contact-style-5": {
    name: "Vibrant Abstract Contact Form",
    description: "Two-column layout with abstract colorful background and vibrant, modern color scheme",
    category: "contact",
    preview: "bg-transparent",
    previewImage: "/images/template/template-style-5.webp",
    icon: "fas fa-palette",

    fields: [
      {
        type: "grid",
        columnCount: 2,
        width: "100%",
        backgroundColor: "transparent",
        borderColor: "transparent",
        borderRadius: 0,
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        dropShadowColor: "transparent",
        dropShadowOffsetX: 0,
        dropShadowOffsetY: 0,
        dropShadowBlur: 0,
        columnDropShadows: {
          column1: {
            dropShadowColor: "transparent",
            dropShadowOffsetX: 0,
            dropShadowOffsetY: 0,
            dropShadowBlur: 0
          },
          column2: {
            dropShadowColor: "transparent",
            dropShadowOffsetX: 0,
            dropShadowOffsetY: 0,
            dropShadowBlur: 0
          }
        },
        columnBackgrounds: {
          column1: {
            backgroundColor: "#8B5CF6",
            backgroundImageUrl: "",
            backgroundImageSize: "cover",
            backgroundImagePosition: "center",
            backgroundImageRepeat: "no-repeat"
          },
          column2: {
            backgroundColor: "transparent",
            backgroundImageUrl: "/images/template/modern-mesh-bg.webp",
            backgroundImageSize: "cover",
            backgroundImagePosition: "center",
            backgroundImageRepeat: "no-repeat"
          }
        },
        columnPaddings: {
          column1: {
            top: 48,
            right: 48,
            bottom: 48,
            left: 48
          },
          column2: {
            top: 0,
            right: 0,
            bottom: 0,
            left: 0
          }
        },
        columns: {
          column1: [
            {
              type: "static-content",
              label: "Main Heading",
              content: "Let's create something amazing together!",
              contentType: "heading1",
              textStyle: {
                bold: true,
                italic: false,
                underline: false,
              },
              textColor: "#FFFFFF",
              backgroundColor: "transparent",
              textAlign: "left",
              fontSize: 32,
              lineHeight: 1.2,
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 0, bottom: 47, left: 0 }
            },
            {
              type: "name",
              name: "Your name",
              label: "Your name",
              required: true,
              placeholder: "Enter name",
              fieldIcon: "fas fa-user",
              iconPosition: "left",
              iconColor: "#000000",
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 0, bottom: 31, left: 0 }
            },
            {
              type: "email",
              name: "Your email",
              label: "Your email",
              required: true,
              placeholder: "Enter email",
              fieldIcon: "fas fa-envelope",
              iconPosition: "left",
              iconColor: "#000000",
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 0, bottom: 31, left: 0 }
            },
            {
              type: "text",
              name: "Your company",
              label: "Your company",
              required: false,
              placeholder: "Company name",
              fieldIcon: "fas fa-building",
              iconPosition: "left",
              iconColor: "#000000",
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 0, bottom: 31, left: 0 }
            },
            {
              type: "textarea",
              name: "Message",
              label: "Tell us about your project",
              required: true,
              placeholder: "Share your vision with us...",
              fieldIcon: "fas fa-palette",
              iconPosition: "left",
              iconColor: "#000000",
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 0, bottom: 39, left: 0 },
              textareaHeight: 120,
              maxLength: 500
            },
            {
              type: "submit",
              name: "Submit",
              label: "Send Message",
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 0, bottom: 15, left: 0 }
            }
          ],
          column2: []
        }
      }
    ],

    styling: {
      colors: {
        primaryColor: "#EC4899",
        backgroundColor: "transparent",
        backgroundImageUrl: "",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#FFFFFF",
        inputBorderColor: "#FCE7F3",
        hoverBorderColor: "#F9A8D4",
        focusBorderColor: "#EC4899",
        primaryTextColor: "#000000",
        inputTextColor: "#000000",
        labelTextColor: "#FFFFFF",
        placeholderTextColor: "#9CA3AF",
        descriptionColor: "#E5E7EB",
        submitTextColor: "#FFFFFF",
        submitBackgroundColor: "#EC4899",
        selectedValueColor: "#000000",
        disabledBackgroundColor: "#F3F4F6",
        disabledTextColor: "#9CA3AF"
      },
      typography: {
        fontFamily: "Inter",
        fontSize: 14,
        lineHeight: 20,
        letterSpacing: 0,
        headingFontSizes: { h1: 32, h2: 28, h3: 24, h4: 20 },
        headingLineHeight: 36,
        headingLetterSpacing: 0,
        labelFontSize: 14,
        labelFontWeight: 500,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 8
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "800px",
        wrapperMaxWidthUnit: "px",
        formPadding: {
          top: 0,
          left: 0,
          right: 0,
          bottom: 0
        },
        previewShadow: {
          color: "transparent",
          offsetX: 0,
          offsetY: 0,
          blur: 0
        }
      }
    }
  },
  "contact-style-6": {
    name: "Let's Talk Contact Form",
    description: "Professional contact form with hero section, social links, and modern teal design",
    category: "contact",
    preview: "bg-gradient-to-br from-teal-600 to-teal-800",
    previewImage: "/images/template/lets-talk-contact-form.webp",
    icon: "fas fa-comments",

    fields: [
      {
        type: "grid",
        columnCount: 2,
        width: "100%",
        backgroundColor: "transparent",
        borderColor: "transparent",
        borderRadius: 0,
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        dropShadowColor: "#7d7d7d",
        dropShadowOffsetX: -3,
        dropShadowOffsetY: 3,
        dropShadowBlur: 10,
        columnDropShadows: {
          column1: {
            dropShadowColor: "transparent",
            dropShadowOffsetX: 0,
            dropShadowOffsetY: 0,
            dropShadowBlur: 0
          },
          column2: {
            dropShadowColor: "transparent",
            dropShadowOffsetX: 0,
            dropShadowOffsetY: 0,
            dropShadowBlur: 0
          }
        },
        columnPaddings: {
          column1: {
            top: 80,
            left: 24,
            right: 24,
            bottom: 80
          },
          column2: {
            top: 0,
            left: 0,
            right: 0,
            bottom: 0
          }
        },
        columnBackgrounds: {
          column1: {
            backgroundColor: "#043B4C",
            backgroundImageUrl: "/images/template/modern-mesh-bg.webp",
            backgroundImageSize: "cover",
            backgroundImagePosition: "right",
            backgroundImageRepeat: "no-repeat"
          },
          column2: {
            backgroundColor: "#FFFFFF",
            backgroundImageUrl: "",
            backgroundImageSize: "cover",
            backgroundImagePosition: "center",
            backgroundImageRepeat: "no-repeat"
          }
        },
        columns: {
          column1: [
            {
              type: "static-content",
              label: "Hero Content",
              content: "Let's talk on something <span style=\"color:#66cfc9\">great</span> together",
              contentType: "paragraph",
              textStyle: {
                bold: true,
                italic: false,
                underline: false,
              },
              textColor: "#FFFFFF",
              backgroundColor: "transparent",
              textAlign: "left",
              fontSize: 32,
              lineHeight: 1.2,
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 12, bottom: 55, left: 30 }
            },
            {
              type: "static-content",
              label: "Contact Info",
              content: "support@example.com",
              contentType: "list-item",
              textStyle: {
                bold: false,
                italic: false,
                underline: false,
              },
              textColor: "#FFFFFF",
              backgroundColor: "transparent",
              textAlign: "left",
              fontSize: 16,
              lineHeight: 1.2,
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 0, bottom: 15, left: 30 },
              listIcon: "fas fa-envelope",
              listIconColor: "#66cfc9",
              listIconPosition: "left"
            },
            {
              type: "static-content",
              label: "Phone Info",
              content: "+34 123 456 789",
              contentType: "list-item",
              textStyle: {
                bold: false,
                italic: false,
                underline: false,
              },
              textColor: "#FFFFFF",
              backgroundColor: "transparent",
              textAlign: "left",
              fontSize: 16,
              lineHeight: 1.2,
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 0, bottom: 15, left: 30 },
              listIcon: "fas fa-phone",
              listIconColor: "#66cfc9",
              listIconPosition: "left"
            },
            {
              type: "static-content",
              label: "Address Info",
              content: "123 Street 487 House",
              contentType: "list-item",
              textStyle: {
                bold: false,
                italic: false,
                underline: false,
              },
              textColor: "#FFFFFF",
              backgroundColor: "transparent",
              textAlign: "left",
              fontSize: 16,
              lineHeight: 1.2,
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 0, bottom: 15, left: 30 },
              listIcon: "fas fa-map-marker-alt",
              listIconColor: "#66cfc9",
              listIconPosition: "left"
            },
            {
              type: "static-content",
              label: "Social Icons",
              content: "Enter your content here",
              contentType: "social-network-icons",
              textStyle: {
                bold: false,
                italic: false,
                underline: false,
              },
              textColor: "#000000",
              backgroundColor: "transparent",
              textAlign: "left",
              fontSize: 11,
              lineHeight: 1.2,
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 40, right: 0, bottom: 15, left: 30 },
              selectedSocialIcons: ["facebook", "twitter", "linkedin", "instagram"],
              socialIconsUrls: {
                twitter: "https://twitter.com/yourprofile",
                facebook: "https://facebook.com/yourprofile",
                linkedin: "https://linkedin.com/in/yourprofile",
                instagram: "https://instagram.com/yourprofile"
              },
              socialIconsColor: "#66cfc9",
              useOriginalColors: false,
              socialIconsGridGap: 15,
              socialIconsGridColumns: 4,
              socialIconsGridWidth: 40,
              socialIconsSize: 20
            }
          ],
          column2: [
            {
              type: "checkbox",
              name: "I'm interested in:",
              label: "I'm interested in:",
              required: false,
              options: [
                { label: "UX/UI Design", value: "uxui-design" },
                { label: "Web Design", value: "web-design" },
                { label: "Graphic Design", value: "graphic-design" },
                { label: "Design System", value: "design-system" }
              ],
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 80, right: 0, bottom: 35, left: 30 }
            },
            {
              type: "text",
              name: "Your name",
              label: "Your name",
              required: true,
              placeholder: "Jhon Smith",
              fieldIcon: "fas fa-user",
              iconPosition: "left",
              iconColor: "#043b4c",
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 30, bottom: 31, left: 30 }
            },
            {
              type: "text",
              name: "Your email",
              label: "Your email",
              required: true,
              placeholder: "email@gmail.com",
              fieldIcon: "fas fa-envelope",
              iconPosition: "left",
              iconColor: "#043b4c",
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 30, bottom: 31, left: 30 }
            },
            {
              type: "textarea",
              name: "Your message",
              label: "Your message",
              required: true,
              placeholder: "Your message",
              fieldIcon: "fas fa-comment",
              iconPosition: "left",
              iconColor: "#0F766E",
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 30, bottom: 39, left: 30 }
            },
            {
              type: "submit",
              name: "Submit",
              label: "Send message",
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 30, bottom: 45, left: 30 },
              fieldBorderRadius: 0
            }
          ]
        }
      }
    ],

    styling: {
      colors: {
        primaryColor: "#0F766E",
        backgroundColor: "transparent",
        backgroundImageUrl: "",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#FFFFFF",
        inputBorderColor: "#9dbfc3",
        hoverBorderColor: "#0F766E",
        focusBorderColor: "#0F766E",
        primaryTextColor: "#374151",
        inputTextColor: "#374151",
        labelTextColor: "#033b4c",
        placeholderTextColor: "#9CA3AF",
        descriptionColor: "#6B7280",
        submitTextColor: "#66cfc9",
        submitBackgroundColor: "#043b4c",
        selectedValueColor: "#374151",
        disabledBackgroundColor: "#F3F4F6",
        disabledTextColor: "#9CA3AF"
      },
      typography: {
        fontFamily: "Raleway",
        fontSize: 14,
        lineHeight: 20,
        letterSpacing: 0,
        headingFontSizes: { h1: 32, h2: 28, h3: 24, h4: 20 },
        headingLineHeight: 36,
        headingLetterSpacing: 0,
        labelFontSize: 15,
        labelFontWeight: 600,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 8
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "800px",
        wrapperMaxWidthUnit: "px",
        formPadding: {
          top: 0,
          left: 0,
          right: 0,
          bottom: 0
        },
        previewShadow: {
          color: "transparent",
          offsetX: 0,
          offsetY: 0,
          blur: 0
        }
      }
    }
  },
  "contact-style-7": {
    name: "Dark Abstract Contact Form",
    description: "Modern dark-themed contact form with vibrant abstract header and rounded design",
    category: "contact",
    preview: "bg-gradient-to-br from-gray-900 to-black",
    previewImage: "/images/template/dark-abstract-contact-form.webp",
    icon: "fas fa-paint-brush",

    fields: [
      {
        "id": "92f43e21-58cd-4b01-b4ea-fb7f739d736a",
        "name": "Abstract Header",
        "type": "image",
        "width": "100%",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 35
        },
        "imageUrl": "/images/template/modern-mesh-bg.webp",
        "required": false,
        "fieldIcon": "none",
        "iconColor": "#6B7280",
        "imageSize": "full",
        "textColor": "#000000",
        "fontFamily": "Arial",
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "#000000",
        "description": "",
        "placeholder": "",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "imageAltText": "Colorful abstract background",
        "imageCaption": "",
        "imageMaxWidth": 400,
        "borderWidthTop": 1,
        "imageAlignment": "left",
        "imageBoxShadow": "none",
        "imageMaxHeight": 400,
        "backgroundColor": "#ffffff",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "labelVisibility": "hidden",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "imageBorderColor": "transparent",
        "imageBorderWidth": 0,
        "borderRadiusRight": 0,
        "borderWidthBottom": 1,
        "imageBorderRadius": 0,
        "useRichTextEditor": false,
        "borderRadiusBottom": 0,
        "conditionalLogicMet": true,
        "noMarginForOuterDiv": true,
        "imageBackgroundColor": "transparent",
        "backgroundImageHeight": 100,
        "enableBackgroundHeight": true,
        "enableConditionalLogic": false,
        "imageBorderRadiusTopLeft": 0,
        "imageBorderRadiusTopRight": 0,
        "imageBorderRadiusBottomLeft": 0,
        "imageBorderRadiusBottomRight": 0
      },
      {
        "id": "f95413ac-80dc-4ef6-bb9f-10621f8d2faa",
        "name": "Form Title",
        "type": "static-content",
        "width": "100%",
        "content": "Leave us a message",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 12,
          "left": 12,
          "right": 12,
          "bottom": 27
        },
        "fontSize": 27,
        "required": false,
        "fieldIcon": "none",
        "iconColor": "#6B7280",
        "textAlign": "center",
        "textColor": "#FFFFFF",
        "textStyle": {
          "bold": true,
          "italic": false,
          "underline": false
        },
        "fontFamily": "Arial",
        "lineHeight": 1.2,
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "#000000",
        "contentType": "heading3",
        "description": "",
        "placeholder": "",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "backgroundColor": "transparent",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderWidthBottom": 1,
        "useRichTextEditor": false,
        "borderRadiusBottom": 0,
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      },
      {
        "id": "a1497a98-1154-49b2-8abd-a55547fdf2f4",
        "name": "Your Name",
        "label": "Your Name",
        "type": "text",
        "width": "100%",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 60,
          "right": 60,
          "bottom": 15
        },
        "required": false,
        "fieldIcon": "fas fa-user",
        "iconColor": "#6B7280",
        "textColor": "#000000",
        "fontFamily": "Arial",
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "#000000",
        "description": "",
        "placeholder": "Enter your name",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "backgroundColor": "#ffffff",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderWidthBottom": 1,
        "useRichTextEditor": false,
        "borderRadiusBottom": 0,
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      },
      {
        "id": "ec77f79c-bedb-4410-a9e1-dd1753bd9a58",
        "name": "Email",
        "type": "email",
        "width": "100%",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 60,
          "right": 60,
          "bottom": 15
        },
        "required": false,
        "fieldIcon": "fas fa-envelope",
        "iconColor": "#6B7280",
        "textColor": "#000000",
        "fontFamily": "Arial",
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "#000000",
        "description": "",
        "placeholder": "Enter your email",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "backgroundColor": "#ffffff",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderWidthBottom": 1,
        "useRichTextEditor": false,
        "borderRadiusBottom": 0,
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      },
      {
        "id": "100fa231-e713-4d38-8ebb-8c617a2fef36",
        "name": "Phone",
        "label": "Phone",
        "type": "tel",
        "width": "100%",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 60,
          "right": 60,
          "bottom": 15
        },
        "required": false,
        "fieldIcon": "fas fa-phone",
        "iconColor": "#6B7280",
        "textColor": "#000000",
        "fontFamily": "Arial",
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "#000000",
        "description": "",
        "placeholder": "Enter your phone",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "backgroundColor": "#ffffff",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderWidthBottom": 1,
        "useRichTextEditor": false,
        "borderRadiusBottom": 0,
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      },
      {
        "id": "89c87a71-94a5-4140-98a4-093ae765302e",
        "name": "Message",
        "label": "Message",
        "type": "textarea",
        "width": "100%",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 60,
          "right": 60,
          "bottom": 35
        },
        "required": false,
        "fieldIcon": "fas fa-comment",
        "iconColor": "#6B7280",
        "textColor": "#000000",
        "fontFamily": "Arial",
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "#000000",
        "description": "",
        "placeholder": "Enter your message",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "textareaHeight": 100,
        "backgroundColor": "#ffffff",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderWidthBottom": 1,
        "useRichTextEditor": false,
        "borderRadiusBottom": 0,
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      },
      {
        "id": "730bf48a-5cf6-4d31-8fc2-670bc4c32e5d",
        "name": "Contact Us",
        "type": "submit",
        "width": "100%",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 15
        },
        "required": false,
        "fieldIcon": "none",
        "iconColor": "#6B7280",
        "textColor": "#ffffff",
        "fontFamily": "Arial",
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "#000000",
        "description": "",
        "placeholder": "",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "backgroundColor": "#007bff",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderWidthBottom": 1,
        "fieldBorderRadius": 0,
        "useRichTextEditor": false,
        "borderRadiusBottom": 0,
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      }
    ],

    styling: {
      colors: {
        primaryColor: "#3B82F6",
        backgroundColor: "#000000",
        backgroundImageUrl: "",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#000000",
        inputBorderColor: "#696969",
        hoverBorderColor: "#b8b8b8",
        focusBorderColor: "#adadad",
        primaryTextColor: "#1F2937",
        inputTextColor: "#FFFFFF",
        labelTextColor: "#E0E0E0",
        placeholderTextColor: "#787878",
        descriptionColor: "#6B7280",
        submitTextColor: "#FFFFFF",
        submitBackgroundColor: "#B65020",
        selectedValueColor: "#1F2937",
        disabledBackgroundColor: "#E5E7EB",
        disabledTextColor: "#9CA3AF"
      },
      typography: {
        fontFamily: "Montserrat",
        fontSize: 14,
        lineHeight: 20,
        letterSpacing: 0,
        headingFontSizes: { h1: 32, h2: 28, h3: 24, h4: 20 },
        headingLineHeight: 36,
        headingLetterSpacing: 0,
        labelFontSize: 14,
        labelFontWeight: 600,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 8
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "520px",
        wrapperMaxWidthUnit: "px",
        wrapperMaxHeight: "none",
        formPadding: { top: 0, left: 0, right: 0, bottom: 0 },
        formBorderRadius: 18,
        previewShadow: {
          color: "#858585",
          offsetX: -2,
          offsetY: 2,
          blur: 15
        },
        globalColorScheme: {
          primaryColor: "#3B82F6",
          inputTextColor: "#FFFFFF",
          labelTextColor: "#E0E0E0",
          backgroundColor: "#000000",
          submitTextColor: "#FFFFFF",
          descriptionColor: "#6B7280",
          focusBorderColor: "#adadad",
          hoverBorderColor: "#b8b8b8",
          inputBorderColor: "#696969",
          primaryTextColor: "#1F2937",
          disabledTextColor: "#9CA3AF",
          backgroundImageUrl: "",
          selectedValueColor: "#1F2937",
          backgroundImageSize: "cover",
          inputBackgroundColor: "#000000",
          placeholderTextColor: "#787878",
          backgroundImageRepeat: "no-repeat",
          submitBackgroundColor: "#B65020",
          backgroundImagePosition: "center",
          disabledBackgroundColor: "#E5E7EB"
        }
      }
    }
  },
  "contact-style-8": {
    name: "Modern Split Contact Form",
    description: "Clean split layout with professional contact form and background image",
    category: "contact",
    preview: "bg-gradient-to-br from-gray-100 to-gray-200",
    previewImage: "/images/template/modern-split-contact-form.webp",
    icon: "fas fa-phone",

    fields: [
      {
        "id": "be54baa9-a289-4b9b-b39d-410dc8aba9b5",
        "type": "static-content",
        "width": "100%",
        "content": "Get In Touch",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 12,
          "left": 0,
          "right": 12,
          "bottom": 35
        },
        "fontSize": 36,
        "required": false,
        "fieldIcon": "none",
        "iconColor": "#6B7280",
        "textAlign": "left",
        "textColor": "#000000",
        "textStyle": {
          "bold": true,
          "italic": false,
          "underline": false
        },
        "fontFamily": "Arial",
        "lineHeight": 1.2,
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "#000000",
        "contentType": "heading3",
        "description": "",
        "placeholder": "",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "backgroundColor": "transparent",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderWidthBottom": 1,
        "useRichTextEditor": false,
        "borderRadiusBottom": 0,
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      },
      {
        "id": "22c32396-fff7-4f59-a7be-e82d8e6bd070",
        "type": "name",
        "width": "100%",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 15
        },
        "required": true,
        "fieldIcon": "fas fa-user",
        "iconColor": "#6B7280",
        "subfields": {
          "last": {
            "label": "Last",
            "isVisible": true,
            "defaultLabel": "Last"
          },
          "first": {
            "label": "First",
            "isVisible": true,
            "defaultLabel": "First"
          },
          "middle": {
            "label": "Middle",
            "isVisible": false,
            "defaultLabel": "Middle"
          },
          "prefix": {
            "label": "Prefix",
            "isVisible": false,
            "defaultLabel": "Prefix"
          },
          "suffix": {
            "label": "Suffix",
            "isVisible": false,
            "defaultLabel": "Suffix"
          }
        },
        "textColor": "#000000",
        "fontFamily": "Arial",
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "#000000",
        "description": "",
        "placeholder": "",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "defaultPrefix": "",
        "prefixOptions": [],
        "borderWidthTop": 1,
        "backgroundColor": "#ffffff",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderWidthBottom": 1,
        "useRichTextEditor": false,
        "borderRadiusBottom": 0,
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      },
      {
        "id": "b953de12-c57e-4a00-84b3-82781bc9205f",
        "type": "tel",
        "width": "100%",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 15
        },
        "required": true,
        "fieldIcon": "fas fa-phone",
        "iconColor": "#6B7280",
        "textColor": "#000000",
        "fontFamily": "Arial",
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "#000000",
        "description": "",
        "placeholder": "",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "backgroundColor": "#ffffff",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderWidthBottom": 1,
        "useRichTextEditor": false,
        "borderRadiusBottom": 0,
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      },
      {
        "id": "bb3c9d48-7886-47c1-bf83-b20f4946a529",
        "type": "email",
        "width": "100%",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 15
        },
        "required": true,
        "fieldIcon": "fas fa-envelope",
        "iconColor": "#6B7280",
        "textColor": "#000000",
        "fontFamily": "Arial",
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "#000000",
        "description": "",
        "placeholder": "",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "backgroundColor": "#ffffff",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderWidthBottom": 1,
        "useRichTextEditor": false,
        "borderRadiusBottom": 0,
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      },
      {
        "id": "28d6de9c-5c7a-40d7-a664-c3ccf652cc17",
        "type": "submit",
        "width": "100%",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 15
        },
        "required": false,
        "fieldIcon": "none",
        "iconColor": "#6B7280",
        "textColor": "#000000",
        "fontFamily": "Arial",
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "#000000",
        "description": "",
        "placeholder": "",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "backgroundColor": "#ffffff",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderWidthBottom": 1,
        "fieldBorderRadius": 8,
        "useRichTextEditor": false,
        "borderRadiusBottom": 0,
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      },
      {
        "id": "14d8168e-e77a-4ced-8d37-4b912b92e117",
        "type": "static-content",
        "width": "100%",
        "content": "Enter your content here",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 20,
          "left": 0,
          "right": 12,
          "bottom": 27
        },
        "fontSize": 14,
        "required": false,
        "fieldIcon": "none",
        "iconColor": "#6B7280",
        "textAlign": "left",
        "textColor": "#000000",
        "textStyle": {
          "bold": false,
          "italic": false,
          "underline": false
        },
        "fontFamily": "Arial",
        "lineHeight": 1.2,
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "#000000",
        "contentType": "social-network-icons",
        "description": "",
        "placeholder": "",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "backgroundColor": "transparent",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "labelVisibility": "visible",
        "logicConditions": [],
        "socialIconsSize": 24,
        "socialIconsUrls": {},
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "socialIconsColor": "#6B7280",
        "borderRadiusRight": 0,
        "borderWidthBottom": 1,
        "useOriginalColors": false,
        "useRichTextEditor": false,
        "borderRadiusBottom": 0,
        "socialIconsGridGap": 8,
        "conditionalLogicMet": true,
        "selectedSocialIcons": [
          "facebook",
          "twitter",
          "linkedin",
          "instagram"
        ],
        "socialIconsGridWidth": 40,
        "enableConditionalLogic": false,
        "socialIconsGridColumns": 4
      }
    ],

    styling: {
      colors: {
        primaryColor: "#3B82F6",
        backgroundColor: "#E1E5E6",
        backgroundImageUrl: "/images/template/modern-split-woman-only.webp",
        backgroundImageSize: "contain",
        backgroundImagePosition: "right",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#F9FAFB",
        inputBorderColor: "#D1D5DB",
        hoverBorderColor: "#6B7280",
        focusBorderColor: "#3B82F6",
        primaryTextColor: "#1F2937",
        inputTextColor: "#1F2937",
        labelTextColor: "#1F2937",
        placeholderTextColor: "#9CA3AF",
        descriptionColor: "#6B7280",
        submitTextColor: "#FFFFFF",
        submitBackgroundColor: "#3B82F6",
        selectedValueColor: "#1F2937",
        disabledBackgroundColor: "#E5E7EB",
        disabledTextColor: "#9CA3AF"
      },
      typography: {
        fontFamily: "Playfair Display",
        fontSize: 14,
        lineHeight: 20,
        letterSpacing: 0,
        headingFontSizes: { h1: 32, h2: 28, h3: 24, h4: 20 },
        headingLineHeight: 36,
        headingLetterSpacing: 0,
        labelFontSize: 14,
        labelFontWeight: 500,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 8
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "687px",
        wrapperMaxWidthUnit: "px",
        wrapperMaxHeight: "550px",
        formPadding: { top: 40, left: 30, right: 290, bottom: 20 },
        formBorderRadius: 17,
        previewShadow: {
          color: "#c7c7c7",
          offsetX: -3,
          offsetY: 2,
          blur: 20
        },
        globalColorScheme: {
          primaryColor: "#3B82F6",
          inputTextColor: "#1F2937",
          labelTextColor: "#1F2937",
          backgroundColor: "#E1E5E6",
          submitTextColor: "#FFFFFF",
          descriptionColor: "#6B7280",
          focusBorderColor: "#3B82F6",
          hoverBorderColor: "#6B7280",
          inputBorderColor: "#D1D5DB",
          primaryTextColor: "#1F2937",
          disabledTextColor: "#9CA3AF",
          backgroundImageUrl: "/images/template/modern-split-woman-only.webp",
          selectedValueColor: "#1F2937",
          backgroundImageSize: "contain",
          backgroundImagePosition: "right",
          backgroundImageRepeat: "no-repeat",
          inputBackgroundColor: "#F9FAFB",
          placeholderTextColor: "#9CA3AF",
          backgroundImageRepeat: "no-repeat",
          submitBackgroundColor: "#3B82F6",
          backgroundImagePosition: "center",
          disabledBackgroundColor: "#E5E7EB"
        }
      }
    }
  },
  "contact-style-9": {
    name: "Newsletter Subscription Form",
    description: "Professional newsletter signup with team collaboration header image and clean design",
    category: "contact",
    preview: "bg-gradient-to-br from-blue-50 to-indigo-50",
    previewImage: "/images/template/newsletter-subscription-form.webp",
    icon: "fas fa-newspaper",

    fields: [
      {
        "id": "8c8f70c6-b967-4662-879e-36accc5ea55e",
        "name": "Team Header",
        "type": "image",
        "width": "100%",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "imageUrl": "/images/template/modern-mesh-bg.webp",
        "required": false,
        "fieldIcon": "none",
        "iconColor": "#6B7280",
        "imageSize": "full",
        "textColor": "#000000",
        "fontFamily": "Arial",
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "#000000",
        "description": "",
        "placeholder": "",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "imageAltText": "Team collaboration meeting",
        "imageCaption": "",
        "imageMaxWidth": 400,
        "borderWidthTop": 1,
        "imageAlignment": "left",
        "imageBoxShadow": "none",
        "imageMaxHeight": 400,
        "backgroundColor": "#ffffff",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "labelVisibility": "hidden",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "imageBorderColor": "transparent",
        "imageBorderWidth": 0,
        "borderRadiusRight": 0,
        "borderWidthBottom": 1,
        "imageBorderRadius": 0,
        "useRichTextEditor": false,
        "borderRadiusBottom": 0,
        "conditionalLogicMet": true,
        "noMarginForOuterDiv": true,
        "imageBackgroundColor": "transparent",
        "backgroundImageHeight": 150,
        "enableBackgroundHeight": true,
        "enableConditionalLogic": false,
        "imageBorderRadiusTopLeft": 0,
        "imageBorderRadiusTopRight": 0,
        "imageBorderRadiusBottomLeft": 0,
        "imageBorderRadiusBottomRight": 0
      },
      {
        "id": "19f3dacf-3c5c-417b-86f2-40e567974d22",
        "name": "Newsletter Header",
        "type": "static-content",
        "width": "100%",
        "content": "SUBSCRIBE TO OUR NEWSLETTER",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 30,
          "left": 30,
          "right": 12,
          "bottom": 35
        },
        "fontSize": 12,
        "required": false,
        "fieldIcon": "none",
        "iconColor": "#6B7280",
        "textAlign": "left",
        "textColor": "#a3a3a3",
        "textStyle": {
          "bold": true,
          "italic": false,
          "underline": false
        },
        "fontFamily": "Arial",
        "lineHeight": 1.2,
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "#000000",
        "contentType": "heading4",
        "description": "",
        "placeholder": "",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "backgroundColor": "transparent",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderWidthBottom": 1,
        "useRichTextEditor": false,
        "borderRadiusBottom": 0,
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      },
      {
        "id": "b24e8e63-de0b-4d7c-8d90-1de57d026f2e",
        "name": "Main Title",
        "type": "static-content",
        "width": "100%",
        "content": "Let's Keep In Touch",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 30,
          "right": 12,
          "bottom": 35
        },
        "fontSize": 30,
        "required": false,
        "fieldIcon": "none",
        "iconColor": "#6B7280",
        "textAlign": "left",
        "textColor": "#000000",
        "textStyle": {
          "bold": true,
          "italic": false,
          "underline": false
        },
        "fontFamily": "Arial",
        "lineHeight": 1.2,
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "#000000",
        "contentType": "heading3",
        "description": "",
        "placeholder": "",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "backgroundColor": "transparent",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderWidthBottom": 1,
        "useRichTextEditor": false,
        "borderRadiusBottom": 0,
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      },
      {
        "id": "e73507f5-f9f5-4cd1-8404-3d258638e530",
        "name": "Description",
        "type": "static-content",
        "width": "100%",
        "content": "Stay updated on our news and events! Signup to receive newsletter.",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 30,
          "right": 30,
          "bottom": 35
        },
        "fontSize": 14,
        "required": false,
        "fieldIcon": "none",
        "iconColor": "#6B7280",
        "textAlign": "left",
        "textColor": "#000000",
        "textStyle": {
          "bold": false,
          "italic": false,
          "underline": false
        },
        "fontFamily": "Arial",
        "lineHeight": 1.2,
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "#000000",
        "contentType": "paragraph",
        "description": "",
        "placeholder": "",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "backgroundColor": "transparent",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderWidthBottom": 1,
        "useRichTextEditor": false,
        "borderRadiusBottom": 0,
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      },
      {
        "id": "a8b2cccf-d4bb-401f-92d4-35715388d4aa",
        "type": "grid",
        "width": "100%",
        "columns": {
          "column1": [
            {
              "id": "66575b8b-9881-4e0b-86ff-3468d2fec7b2",
              "name": "Email",
              "type": "email",
              "index": 0,
              "label": "Email",
              "options": [],
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 15
              },
              "required": true,
              "fieldIcon": "fas fa-envelope",
              "iconColor": "#3e8fca",
              "isEditing": true,
              "description": "",
              "placeholder": "Enter email address",
              "defaultValue": "",
              "iconPosition": "left",
              "labelVisibility": "hidden"
            }
          ],
          "column2": [
            {
              "id": "ecb205d9-cb19-45f2-8b0b-90103f1c5692",
              "name": "Submit",
              "type": "submit",
              "label": "Submit",
              "options": [],
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 15
              },
              "required": false,
              "fieldIcon": "none",
              "iconColor": "#6B7280",
              "description": "",
              "placeholder": "",
              "defaultValue": "",
              "iconPosition": "left",
              "labelVisibility": "visible",
              "fieldBorderRadius": 0,
              "noMarginForOuterDiv": false
            }
          ]
        },
        "padding": {
          "top": 0,
          "left": 30,
          "right": 30,
          "bottom": 0
        },
        "required": false,
        "fieldIcon": null,
        "iconColor": "#6B7280",
        "textColor": "#000000",
        "fontFamily": "Arial",
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "transparent",
        "borderWidth": 0,
        "columnCount": 2,
        "description": "",
        "placeholder": "",
        "borderRadius": 0,
        "columnWidths": "wide-narrow",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "columnPaddings": {
          "column1": {
            "top": 0,
            "left": 0,
            "right": 12,
            "bottom": 0
          },
          "column2": {
            "top": 0,
            "left": 0,
            "right": 0,
            "bottom": 0
          }
        },
        "dropShadowBlur": 0,
        "backgroundColor": "transparent",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "dropShadowColor": "transparent",
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderRadiusScope": "entire",
        "borderWidthBottom": 1,
        "columnBackgrounds": {
          "column1": {
            "backgroundColor": "transparent",
            "backgroundImageUrl": "",
            "backgroundImageSize": "cover",
            "backgroundImageRepeat": "no-repeat",
            "backgroundImagePosition": "center"
          },
          "column2": {
            "backgroundColor": "transparent",
            "backgroundImageUrl": "",
            "backgroundImageSize": "cover",
            "backgroundImageRepeat": "no-repeat",
            "backgroundImagePosition": "center"
          }
        },
        "columnDropShadows": {
          "column1": {
            "dropShadowBlur": 0,
            "dropShadowColor": "transparent",
            "dropShadowOffsetX": 0,
            "dropShadowOffsetY": 0
          },
          "column2": {
            "dropShadowBlur": 0,
            "dropShadowColor": "transparent",
            "dropShadowOffsetX": 0,
            "dropShadowOffsetY": 0
          }
        },
        "dropShadowOffsetX": 0,
        "dropShadowOffsetY": 0,
        "useRichTextEditor": false,
        "backgroundImageUrl": "",
        "borderRadiusBottom": 0,
        "columnBorderRadius": {
          "column1": {
            "topLeft": 0,
            "topRight": 0,
            "bottomLeft": 0,
            "bottomRight": 0
          },
          "column2": {
            "topLeft": 0,
            "topRight": 0,
            "bottomLeft": 0,
            "bottomRight": 0
          }
        },
        "backgroundImageSize": "cover",
        "conditionalLogicMet": true,
        "backgroundImageRepeat": "no-repeat",
        "enableConditionalLogic": false,
        "backgroundImagePosition": "center"
      },
      {
        "id": "11a22e77-4738-46a4-b60a-0d987b295feb",
        "name": "Privacy Notice",
        "type": "static-content",
        "width": "100%",
        "content": "We respect your privacy",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 10,
          "left": 30,
          "right": 12,
          "bottom": 35
        },
        "fontSize": 14,
        "required": false,
        "fieldIcon": "none",
        "iconColor": "#6B7280",
        "textAlign": "left",
        "textColor": "#000000",
        "textStyle": {
          "bold": false,
          "italic": false,
          "underline": false
        },
        "fontFamily": "Arial",
        "lineHeight": 1.2,
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "#000000",
        "contentType": "paragraph",
        "description": "",
        "placeholder": "",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "backgroundColor": "transparent",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderWidthBottom": 1,
        "useRichTextEditor": false,
        "borderRadiusBottom": 0,
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      }
    ],

    styling: {
      colors: {
        primaryColor: "#3B82F6",
        backgroundColor: "#FFFFFF",
        backgroundImageUrl: "",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#F9FAFB",
        inputBorderColor: "#D1D5DB",
        hoverBorderColor: "#6B7280",
        focusBorderColor: "#3B82F6",
        primaryTextColor: "#1F2937",
        inputTextColor: "#1F2937",
        labelTextColor: "#1F2937",
        placeholderTextColor: "#9CA3AF",
        descriptionColor: "#6B7280",
        submitTextColor: "#FFFFFF",
        submitBackgroundColor: "#3e8fca",
        selectedValueColor: "#1F2937",
        disabledBackgroundColor: "#E5E7EB",
        disabledTextColor: "#9CA3AF"
      },
      typography: {
        fontFamily: "Nunito",
        fontSize: 14,
        lineHeight: 20,
        letterSpacing: 0,
        headingFontSizes: { h1: 32, h2: 28, h3: 24, h4: 20 },
        headingLineHeight: 36,
        headingLetterSpacing: 0,
        labelFontSize: 14,
        labelFontWeight: 500,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 1
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "500px",
        wrapperMaxWidthUnit: "px",
        wrapperMaxHeight: "auto",
        formPadding: { top: 0, left: 0, right: 0, bottom: 10 },
        previewShadow: {
          color: "#adadad",
          offsetX: -2,
          offsetY: 2,
          blur: 20
        }
      }
    }
  },
  "contact-style-10": {
    name: "Professional Support Contact Form",
    description: "Two-column layout with customer support background",
    category: "contact",
    preview: "bg-gradient-to-br from-purple-500 to-purple-700",
    previewImage: "/images/template/professional-support-contact-form.webp",
    icon: "fas fa-headset",

    fields: [
      {
        "id": "eaac300c-f833-4e2e-b3d8-634680ab17c7",
        "name": "Grid Section",
        "type": "grid",
        "width": "100%",
        "columns": {
          "column1": [],
          "column2": [
            {
              "id": "41aaf0ec-477a-452f-a993-bb7d736d48b0",
              "pro": false,
              "name": "Static Content",
              "type": "static-content",
              "index": 0,
              "isNew": false,
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "content": "Send us a message",
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 12,
                "left": 0,
                "right": 12,
                "bottom": 35
              },
              "fontSize": 30,
              "listIcon": "fas fa-circle",
              "columnKey": null,
              "isEditing": true,
              "textAlign": "left",
              "textColor": "#4e3cd7",
              "textStyle": {
                "bold": true,
                "italic": false,
                "underline": false
              },
              "lineHeight": 1.2,
              "contentType": "heading3",
              "placeholder": "",
              "handledByGrid": true,
              "listIconColor": "#6B7280",
              "parentFieldId": null,
              "backgroundColor": "transparent",
              "targetColumnKey": "column2",
              "listIconPosition": "left",
              "targetParentFieldId": "eaac300c-f833-4e2e-b3d8-634680ab17c7"
            },
            {
              "id": "3afeae9e-6da3-4064-af6d-71e7767b1aaa",
              "pro": false,
              "name": "Static Content_copy",
              "type": "static-content",
              "index": 1,
              "isNew": false,
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "content": "Your satisfaction is our top priority, and we are committed to providing exceptional service and support",
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 35
              },
              "fontSize": 14,
              "listIcon": "fas fa-circle",
              "columnKey": null,
              "isEditing": true,
              "textAlign": "left",
              "textColor": "#000000",
              "textStyle": {
                "bold": false,
                "italic": false,
                "underline": false
              },
              "lineHeight": 1.2,
              "contentType": "paragraph",
              "placeholder": "",
              "handledByGrid": true,
              "listIconColor": "#6B7280",
              "parentFieldId": null,
              "backgroundColor": "transparent",
              "targetColumnKey": "column2",
              "listIconPosition": "left",
              "targetParentFieldId": "eaac300c-f833-4e2e-b3d8-634680ab17c7"
            },
            {
              "id": "70989d4b-5b26-4890-b7a9-8ec099f207dd",
              "name": "Name",
              "type": "text",
              "index": 2,
              "isNew": false,
              "isNested": true,
              "required": true,
              "columnKey": "column2",
              "fieldIcon": "fas fa-user",
              "iconColor": "#4e3cd7",
              "isEditing": true,
              "description": "",
              "placeholder": "Enter your name",
              "iconPosition": "left",
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 15
              },
              "parentFieldId": "eaac300c-f833-4e2e-b3d8-634680ab17c7"
            },
            {
              "id": "52132e45-4a2c-41a9-9f8e-0ee5107dd0e1",
              "name": "Email",
              "type": "email",
              "index": 3,
              "isNew": false,
              "isNested": true,
              "required": true,
              "columnKey": "column2",
              "fieldIcon": "fas fa-envelope",
              "iconColor": "#4e3cd7",
              "isEditing": true,
              "iconPosition": "left",
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 15
              },
              "parentFieldId": "eaac300c-f833-4e2e-b3d8-634680ab17c7"
            },
            {
              "id": "18912109-7f82-4526-9819-cc4fa688bb60",
              "name": "Phone",
              "type": "tel",
              "index": 4,
              "isNew": false,
              "isNested": true,
              "required": true,
              "columnKey": "column2",
              "fieldIcon": "fas fa-phone",
              "iconColor": "#4e3cd7",
              "isEditing": true,
              "iconPosition": "left",
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 15
              },
              "parentFieldId": "eaac300c-f833-4e2e-b3d8-634680ab17c7"
            },
            {
              "id": "334d8472-9614-4cea-a7cd-3093fbfcc4b2",
              "name": "Message",
              "type": "textarea",
              "index": 5,
              "isNew": false,
              "isNested": true,
              "required": true,
              "columnKey": "column2",
              "isEditing": true,
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 15
              },
              "parentFieldId": "eaac300c-f833-4e2e-b3d8-634680ab17c7",
              "textareaHeight": 60
            },
            {
              "id": "b227080d-7c57-4749-a57b-0dc2fd2031bf",
              "name": "Send",
              "type": "submit",
              "index": 6,
              "isNew": false,
              "isNested": true,
              "columnKey": "column2",
              "isEditing": true,
              "parentFieldId": "eaac300c-f833-4e2e-b3d8-634680ab17c7",
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 15
              },
              "fieldBorderRadius": 8,
              "noMarginForOuterDiv": false
            }
          ]
        },
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "required": false,
        "fieldIcon": null,
        "iconColor": "#6B7280",
        "textColor": "#000000",
        "fontFamily": "Arial",
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "transparent",
        "borderWidth": 0,
        "columnCount": 2,
        "description": "",
        "placeholder": "",
        "borderRadius": 0,
        "columnWidths": "equal",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "columnPaddings": {
          "column1": {
            "top": 0,
            "left": 0,
            "right": 0,
            "bottom": 0
          },
          "column2": {
            "top": 30,
            "left": 30,
            "right": 30,
            "bottom": 30
          }
        },
        "dropShadowBlur": 0,
        "backgroundColor": "transparent",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "dropShadowColor": "transparent",
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderRadiusScope": "columns",
        "borderWidthBottom": 1,
        "columnBackgrounds": {
          "column1": {
            "backgroundColor": "transparent",
            "backgroundImageUrl": "/images/template/modern-split-woman-only.webp",
            "backgroundImageSize": "cover",
            "backgroundImageRepeat": "no-repeat",
            "backgroundImagePosition": "center"
          }
        },
        "columnDropShadows": {
          "column1": {
            "dropShadowBlur": 15,
            "dropShadowColor": "",
            "dropShadowOffsetX": -2,
            "dropShadowOffsetY": 2
          },
          "column2": {
            "dropShadowBlur": 0,
            "dropShadowColor": "transparent",
            "dropShadowOffsetX": 0,
            "dropShadowOffsetY": 0
          }
        },
        "dropShadowOffsetX": 0,
        "dropShadowOffsetY": 0,
        "useRichTextEditor": false,
        "backgroundImageUrl": "",
        "borderRadiusBottom": 0,
        "columnBorderRadius": {
          "column1": {
            "topLeft": 30,
            "topRight": 30,
            "bottomLeft": 30,
            "bottomRight": 30
          },
          "column2": {
            "topLeft": 0,
            "topRight": 0,
            "bottomLeft": 0,
            "bottomRight": 0
          }
        },
        "backgroundImageSize": "cover",
        "conditionalLogicMet": true,
        "backgroundImageRepeat": "no-repeat",
        "enableConditionalLogic": false,
        "backgroundImagePosition": "center"
      }
    ],

    styling: {
      colors: {
        primaryColor: "#3B82F6",
        backgroundColor: "#FFFFFF",
        backgroundImageUrl: "",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#F9FAFB",
        inputBorderColor: "#D1D5DB",
        hoverBorderColor: "#6B7280",
        focusBorderColor: "#4e3cd7",
        primaryTextColor: "#1F2937",
        inputTextColor: "#1F2937",
        labelTextColor: "#000000",
        placeholderTextColor: "#9CA3AF",
        descriptionColor: "#6B7280",
        submitTextColor: "#FFFFFF",
        submitBackgroundColor: "#4e3cd7",
        selectedValueColor: "#1F2937",
        disabledBackgroundColor: "#E5E7EB",
        disabledTextColor: "#9CA3AF"
      },
      typography: {
        fontFamily: "Raleway",
        fontSize: 14,
        lineHeight: 20,
        letterSpacing: 0,
        headingFontSizes: { h1: 32, h2: 28, h3: 24, h4: 20 },
        headingLineHeight: 36,
        headingLetterSpacing: 0,
        labelFontSize: 14,
        labelFontWeight: 500,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 8
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "800px",
        wrapperMaxWidthUnit: "px",
        wrapperMaxHeight: "auto",
        formPadding: {
          top: 20,
          left: 20,
          right: 15,
          bottom: 15
        },
        formBorderRadius: 0,
        previewShadow: {
          color: "transparent",
          offsetX: 0,
          offsetY: 0,
          blur: 0
        },
        globalColorScheme: {
          primaryColor: "#3B82F6",
          inputTextColor: "#1F2937",
          labelTextColor: "#000000",
          backgroundColor: "#FFFFFF",
          submitTextColor: "#FFFFFF",
          descriptionColor: "#6B7280",
          focusBorderColor: "#4e3cd7",
          hoverBorderColor: "#6B7280",
          inputBorderColor: "#D1D5DB",
          primaryTextColor: "#1F2937",
          disabledTextColor: "#9CA3AF",
          backgroundImageUrl: "",
          selectedValueColor: "#1F2937",
          backgroundImageSize: "cover",
          inputBackgroundColor: "#F9FAFB",
          placeholderTextColor: "#9CA3AF",
          backgroundImageRepeat: "no-repeat",
          submitBackgroundColor: "#4e3cd7",
          backgroundImagePosition: "center",
          disabledBackgroundColor: "#E5E7EB"
        }
      }
    }
  },
  "contact-style-11": {
    name: "Contact Form with Address Card",
    description: "Two-column layout with a contact form and an address card",
    category: "contact",
    preview: "bg-gradient-to-br from-red-500 to-pink-500",
    previewImage: "/images/template/template-style-11.webp",
    icon: "fas fa-map-marker-alt",

    fields: [
      {
        "id": "87fea26f-be03-41ca-aed2-a093036be05e",
        "name": "Grid Section",
        "type": "grid",
        "width": "100%",
        "columns": {
          "column1": [
            {
              "id": "ecd3184a-5928-4bf7-94b9-6022b9a1f452",
              "pro": false,
              "name": "Static Content",
              "type": "static-content",
              "index": 0,
              "isNew": false,
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "content": "Get in <span style=\"color:#e44e6c\">Touch</span>",
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 10,
                "left": 0,
                "right": 0,
                "bottom": 35
              },
              "fontSize": 35,
              "listIcon": "fas fa-circle",
              "columnKey": "column1",
              "isEditing": true,
              "textAlign": "left",
              "textColor": "#000000",
              "textStyle": {
                "bold": true,
                "italic": false,
                "underline": false
              },
              "lineHeight": 1.2,
              "contentType": "heading2",
              "listIconColor": "#6B7280",
              "parentFieldId": "87fea26f-be03-41ca-aed2-a093036be05e",
              "backgroundColor": "transparent",
              "listIconPosition": "left"
            },
            {
              "id": "ccadb968-8058-4207-84c1-3b45d0687425",
              "pro": false,
              "name": "Static Content",
              "type": "static-content",
              "index": 1,
              "isNew": false,
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "content": "Your satisfaction is our top priority, and we are committed to providing exceptional service and support",
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 15
              },
              "fontSize": 14,
              "listIcon": "fas fa-circle",
              "columnKey": "column1",
              "isEditing": true,
              "textAlign": "left",
              "textColor": "#404040",
              "textStyle": {
                "bold": false,
                "italic": false,
                "underline": false
              },
              "lineHeight": 1.2,
              "contentType": "paragraph",
              "listIconColor": "#6B7280",
              "parentFieldId": "87fea26f-be03-41ca-aed2-a093036be05e",
              "backgroundColor": "transparent",
              "listIconPosition": "left"
            },
            {
              "id": "bc8ed39e-59c3-4de0-94f8-c2883405e7fb",
              "name": "Your Name",
              "type": "text",
              "index": 2,
              "isNew": false,
              "isNested": true,
              "columnKey": "column1",
              "fieldIcon": "fas fa-user",
              "iconColor": "#e44e6c",
              "isEditing": true,
              "placeholder": "Enter Your name",
              "iconPosition": "left",
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 15
              },
              "parentFieldId": "87fea26f-be03-41ca-aed2-a093036be05e"
            },
            {
              "id": "ad748949-4a58-498c-a8b5-fa8d6e7679e3",
              "name": "Email",
              "type": "email",
              "index": 3,
              "isNew": false,
              "columnKey": "column1",
              "fieldIcon": "fas fa-envelope",
              "iconColor": "#e44e6c",
              "isEditing": true,
              "iconPosition": "left",
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 15
              },
              "parentFieldId": "87fea26f-be03-41ca-aed2-a093036be05e"
            },
            {
              "id": "cb162623-dc7a-459f-8fbf-ed62608a840a",
              "name": "Phone",
              "type": "tel",
              "index": 4,
              "isNew": false,
              "columnKey": "column1",
              "fieldIcon": "fas fa-phone",
              "iconColor": "#e44e6c",
              "isEditing": true,
              "iconPosition": "left",
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 15
              },
              "parentFieldId": "87fea26f-be03-41ca-aed2-a093036be05e"
            },
            {
              "id": "23e57ef6-00af-4b9c-8ba9-2456720e3ef0",
              "name": "How did you find us?",
              "type": "dropdown",
              "index": 4,
              "isNew": false,
              "options": [
                {
                  "label": "Search Engines",
                  "value": "Option 1"
                },
                {
                  "label": "Friends",
                  "value": "Option 2"
                }
              ],
              "isNested": true,
              "columnKey": "column1",
              "fieldIcon": "fas fa-question-circle",
              "iconColor": "#e44e6c",
              "isEditing": true,
              "iconPosition": "left",
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 15
              },
              "parentFieldId": "87fea26f-be03-41ca-aed2-a093036be05e"
            },
            {
              "id": "35d2cabc-e881-4c3f-9e6c-dfd1eecf58ce",
              "name": "Send",
              "type": "submit",
              "index": 6,
              "isNew": false,
              "isNested": true,
              "columnKey": "column1",
              "isEditing": true,
              "parentFieldId": "87fea26f-be03-41ca-aed2-a093036be05e",
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 15
              },
              "noMarginForOuterDiv": false
            }
          ],
          "column2": [
            {
              "id": "af84b2a8-a392-4f73-b909-05e7dc02a08a",
              "name": "HTML",
              "type": "html",
              "index": 0,
              "isNew": false,
              "columnKey": "column2",
              "isEditing": true,
              "htmlContent": "<div style=\"display:flex;flex-direction:column;justify-content:center;gap:8px;min-height:450px;padding:32px;border-radius:12px;background:linear-gradient(135deg,#eef2ff 0%,#e0f2fe 100%);color:#1e293b;font-size:15px;line-height:1.6\"><strong style=\"font-size:18px\">Visit our office</strong><span>123 Main Street, Suite 100</span><span>Your City, ST 12345</span><span>Mon&ndash;Fri, 9am&ndash;5pm</span></div>",
              "parentFieldId": "87fea26f-be03-41ca-aed2-a093036be05e",
              "labelVisibility": "hidden"
            }
          ]
        },
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "required": false,
        "fieldIcon": null,
        "iconColor": "#6B7280",
        "textColor": "#000000",
        "fontFamily": "Arial",
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "transparent",
        "borderWidth": 0,
        "columnCount": 2,
        "description": "",
        "placeholder": "",
        "borderRadius": 0,
        "columnWidths": "wide-narrow",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "columnPaddings": {
          "column1": {
            "top": 30,
            "left": 30,
            "right": 30,
            "bottom": 25
          },
          "column2": {
            "top": 0,
            "left": 0,
            "right": 0,
            "bottom": 0
          }
        },
        "dropShadowBlur": 15,
        "backgroundColor": "#ffffff",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "dropShadowColor": "#d6d6d6",
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderRadiusScope": "column1",
        "borderWidthBottom": 1,
        "columnBackgrounds": {
          "column1": {
            "backgroundColor": "transparent",
            "backgroundImageUrl": "",
            "backgroundImageSize": "cover",
            "backgroundImageRepeat": "no-repeat",
            "backgroundImagePosition": "center"
          },
          "column2": {
            "backgroundColor": "transparent",
            "backgroundImageUrl": "",
            "backgroundImageSize": "cover",
            "backgroundImageRepeat": "no-repeat",
            "backgroundImagePosition": "center"
          }
        },
        "columnDropShadows": {
          "column1": {
            "dropShadowBlur": 0,
            "dropShadowColor": "transparent",
            "dropShadowOffsetX": 0,
            "dropShadowOffsetY": 0
          },
          "column2": {
            "dropShadowBlur": 0,
            "dropShadowColor": "transparent",
            "dropShadowOffsetX": 0,
            "dropShadowOffsetY": 0
          }
        },
        "dropShadowOffsetX": -2,
        "dropShadowOffsetY": 2,
        "useRichTextEditor": false,
        "backgroundImageUrl": "",
        "borderRadiusBottom": 0,
        "columnBorderRadius": {
          "column1": {
            "topLeft": 0,
            "topRight": 0,
            "bottomLeft": 0,
            "bottomRight": 0
          },
          "column2": {
            "topLeft": 0,
            "topRight": 0,
            "bottomLeft": 0,
            "bottomRight": 0
          }
        },
        "backgroundImageSize": "cover",
        "conditionalLogicMet": true,
        "backgroundImageRepeat": "no-repeat",
        "enableConditionalLogic": false,
        "backgroundImagePosition": "center"
      }
    ],

    styling: {
      colors: {
        primaryColor: "#3B82F6",
        backgroundColor: "transparent",
        backgroundImageUrl: "",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#F9FAFB",
        inputBorderColor: "#D1D5DB",
        hoverBorderColor: "#6B7280",
        focusBorderColor: "#e44e6c",
        primaryTextColor: "#1F2937",
        inputTextColor: "#1F2937",
        labelTextColor: "#1F2937",
        placeholderTextColor: "#9CA3AF",
        descriptionColor: "#6B7280",
        submitTextColor: "#FFFFFF",
        submitBackgroundColor: "#e44e6c",
        selectedValueColor: "#1F2937",
        disabledBackgroundColor: "#E5E7EB",
        disabledTextColor: "#9CA3AF"
      },
      typography: {
        fontFamily: "Raleway",
        fontSize: 14,
        lineHeight: 20,
        letterSpacing: 0,
        headingFontSizes: { h1: 32, h2: 28, h3: 24, h4: 20 },
        headingLineHeight: 36,
        headingLetterSpacing: 0,
        labelFontSize: 14,
        labelFontWeight: 500,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 8
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "800px",
        wrapperMaxWidthUnit: "px",
        wrapperMaxHeight: "auto",
        formPadding: { top: 25, left: 20, right: 20, bottom: 20 },
        formBorderRadius: 0,
        previewShadow: {
          color: "transparent",
          offsetX: 0,
          offsetY: 0,
          blur: 0
        },
        globalColorScheme: {
          primaryColor: "#3B82F6",
          inputTextColor: "#1F2937",
          labelTextColor: "#1F2937",
          backgroundColor: "transparent",
          submitTextColor: "#FFFFFF",
          descriptionColor: "#6B7280",
          focusBorderColor: "#e44e6c",
          hoverBorderColor: "#6B7280",
          inputBorderColor: "#D1D5DB",
          primaryTextColor: "#1F2937",
          disabledTextColor: "#9CA3AF",
          backgroundImageUrl: "",
          selectedValueColor: "#1F2937",
          backgroundImageSize: "cover",
          inputBackgroundColor: "#F9FAFB",
          placeholderTextColor: "#9CA3AF",
          backgroundImageRepeat: "no-repeat",
          submitBackgroundColor: "#e44e6c",
          backgroundImagePosition: "center",
          disabledBackgroundColor: "#E5E7EB"
        }
      }
    }
  },
  "contact-style-12": {
    name: "Modern Newsletter Signup",
    description: "Modern newsletter signup with gradient background and clean design",
    category: "contact",
    preview: "bg-gradient-to-br from-red-500 to-orange-500",
    previewImage: "/images/template/template-style-12.webp",
    icon: "fas fa-newspaper",

    fields: [
      {
        "id": "2b83024d-1c1e-43a1-a83e-8b21118430bc",
        "type": "grid",
        "width": "100%",
        "columns": {
          "column1": [
            {
              "id": "71b7fcd0-8fa5-42a7-9d11-17755c39d783",
              "pro": false,
              "name": "Image",
              "type": "image",
              "index": 0,
              "isNew": false,
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 60,
                "left": 0,
                "right": 0,
                "bottom": 15
              },
              "imageUrl": "/images/template/modern-newsletter-signup-icon.webp",
              "isNested": true,
              "columnKey": "column1",
              "imageSize": "custom",
              "isEditing": true,
              "imageAltText": "Screenshot 2025-08-19 at 15.03.17.png",
              "imageCaption": "",
              "imageMaxWidth": 200,
              "parentFieldId": "2b83024d-1c1e-43a1-a83e-8b21118430bc",
              "imageAlignment": "center",
              "imageBoxShadow": "none",
              "imageMaxHeight": 200,
              "imageBorderColor": "transparent",
              "imageBorderWidth": 0,
              "imageCustomWidth": 150,
              "imageBorderRadius": 0,
              "imageCustomHeight": 200,
              "noMarginForOuterDiv": false,
              "imageBackgroundColor": "transparent",
              "backgroundImageHeight": 300,
              "enableBackgroundHeight": false,
              "imageBorderRadiusTopLeft": 0,
              "imageBorderRadiusTopRight": 0,
              "imageBorderRadiusBottomLeft": 0,
              "imageBorderRadiusBottomRight": 0,
              "labelVisibility": "hidden"
            },
            {
              "id": "4391b963-7467-4783-b024-affde9314ec5",
              "name": "Hero Content",
              "type": "static-content",
              "label": "Hero Content",
              "content": "Monthly you will receive",
              "options": [],
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 15
              },
              "fontSize": 18,
              "listIcon": "fas fa-circle",
              "required": false,
              "fieldIcon": "none",
              "iconColor": "#6B7280",
              "textAlign": "center",
              "textColor": "#000000",
              "textStyle": {
                "bold": true,
                "italic": false,
                "underline": false
              },
              "lineHeight": 1.2,
              "contentType": "paragraph",
              "description": "",
              "placeholder": "",
              "defaultValue": "",
              "iconPosition": "left",
              "listIconColor": "#6B7280",
              "backgroundColor": "transparent",
              "labelVisibility": "visible",
              "socialIconsSize": 24,
              "socialIconsUrls": {},
              "listIconPosition": "left",
              "socialIconsColor": "#6B7280",
              "useOriginalColors": false,
              "socialIconsGridGap": 12,
              "selectedSocialIcons": [],
              "socialIconsGridWidth": 100,
              "socialIconsGridColumns": 3
            },
            {
              "id": "45235848-d4fe-4668-8e50-5b3ad1c18ce7",
              "name": "Contact Info",
              "type": "static-content",
              "label": "Contact Info",
              "content": "News & blogs",
              "options": [],
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 30,
                "right": 0,
                "bottom": 15
              },
              "fontSize": 14,
              "listIcon": "fas fa-check",
              "required": false,
              "fieldIcon": "none",
              "iconColor": "#6B7280",
              "textAlign": "left",
              "textColor": "#000000",
              "textStyle": {
                "bold": true,
                "italic": false,
                "underline": false
              },
              "lineHeight": 1.2,
              "contentType": "list-item",
              "description": "",
              "placeholder": "",
              "defaultValue": "",
              "iconPosition": "left",
              "listIconColor": "#f95b46",
              "backgroundColor": "transparent",
              "labelVisibility": "visible",
              "socialIconsSize": 24,
              "socialIconsUrls": {},
              "listIconPosition": "left",
              "socialIconsColor": "#6B7280",
              "useOriginalColors": false,
              "socialIconsGridGap": 12,
              "selectedSocialIcons": [],
              "socialIconsGridWidth": 100,
              "socialIconsGridColumns": 3
            },
            {
              "id": "d9bcec3c-c20e-4957-bbaa-33dab17825bf",
              "name": "Contact Info_copy",
              "type": "static-content",
              "label": "Contact Info",
              "content": "New work releases",
              "options": [],
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 30,
                "right": 0,
                "bottom": 15
              },
              "fontSize": 14,
              "listIcon": "fas fa-check",
              "required": false,
              "fieldIcon": "none",
              "iconColor": "#6B7280",
              "textAlign": "left",
              "textColor": "#000000",
              "textStyle": {
                "bold": true,
                "italic": false,
                "underline": false
              },
              "lineHeight": 1.2,
              "contentType": "list-item",
              "description": "",
              "placeholder": "",
              "defaultValue": "",
              "iconPosition": "left",
              "listIconColor": "#f95b46",
              "backgroundColor": "transparent",
              "labelVisibility": "visible",
              "socialIconsSize": 24,
              "socialIconsUrls": {},
              "listIconPosition": "left",
              "socialIconsColor": "#6B7280",
              "useOriginalColors": false,
              "socialIconsGridGap": 12,
              "selectedSocialIcons": [],
              "socialIconsGridWidth": 100,
              "socialIconsGridColumns": 3
            },
            {
              "id": "5e69b68c-b621-4dcb-851d-95c731d59c32",
              "name": "Contact Info_copy",
              "type": "static-content",
              "label": "Contact Info",
              "content": "Process insights",
              "options": [],
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 30,
                "right": 0,
                "bottom": 85
              },
              "fontSize": 14,
              "listIcon": "fas fa-check",
              "required": false,
              "fieldIcon": "none",
              "iconColor": "#6B7280",
              "textAlign": "left",
              "textColor": "#000000",
              "textStyle": {
                "bold": true,
                "italic": false,
                "underline": false
              },
              "lineHeight": 1.2,
              "contentType": "list-item",
              "description": "",
              "placeholder": "",
              "defaultValue": "",
              "iconPosition": "left",
              "listIconColor": "#f95b46",
              "backgroundColor": "transparent",
              "labelVisibility": "visible",
              "socialIconsSize": 24,
              "socialIconsUrls": {},
              "listIconPosition": "left",
              "socialIconsColor": "#6B7280",
              "useOriginalColors": false,
              "socialIconsGridGap": 12,
              "selectedSocialIcons": [],
              "socialIconsGridWidth": 100,
              "socialIconsGridColumns": 3
            }
          ],
          "column2": [
            {
              "id": "fa89907e-aa33-4881-8262-6e8e5bf34a59",
              "name": "Hero Content_copy",
              "type": "static-content",
              "label": "Hero Content",
              "content": "Subscribe to our monthly newsletter",
              "options": [],
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 30,
                "right": 12,
                "bottom": 15
              },
              "fontSize": 36,
              "listIcon": "fas fa-circle",
              "required": false,
              "fieldIcon": "none",
              "iconColor": "#6B7280",
              "textAlign": "left",
              "textColor": "#000000",
              "textStyle": {
                "bold": true,
                "italic": false,
                "underline": false
              },
              "lineHeight": 1.2,
              "contentType": "paragraph",
              "description": "",
              "placeholder": "",
              "defaultValue": "",
              "iconPosition": "left",
              "listIconColor": "#6B7280",
              "backgroundColor": "transparent",
              "labelVisibility": "visible",
              "socialIconsSize": 24,
              "socialIconsUrls": {},
              "listIconPosition": "left",
              "socialIconsColor": "#6B7280",
              "useOriginalColors": false,
              "socialIconsGridGap": 12,
              "selectedSocialIcons": [],
              "socialIconsGridWidth": 100,
              "socialIconsGridColumns": 3
            },
            {
              "id": "1003c64d-65ab-4da4-b902-6f165981c507",
              "name": "Your email",
              "type": "text",
              "index": 1,
              "label": "Your email",
              "width": "100%",
              "options": [],
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 30,
                "right": 30,
                "bottom": 15
              },
              "required": true,
              "fieldIcon": "fas fa-envelope",
              "iconColor": "#043b4c",
              "isEditing": true,
              "description": "",
              "placeholder": "email@gmail.com",
              "defaultValue": "",
              "iconPosition": "left",
              "labelVisibility": "hidden"
            },
            {
              "id": "66387826-d6d3-46a8-a5d4-48d7bfa66b51",
              "name": "Subscribe",
              "type": "submit",
              "index": 2,
              "label": "Subscribe",
              "width": "100%",
              "options": [],
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 30,
                "right": 30,
                "bottom": 0
              },
              "required": false,
              "fieldIcon": "none",
              "iconColor": "#6B7280",
              "isEditing": true,
              "description": "",
              "placeholder": "",
              "defaultValue": "",
              "iconPosition": "left",
              "labelVisibility": "visible",
              "fieldBorderRadius": 0,
              "noMarginForOuterDiv": false
            }
          ]
        },
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "required": false,
        "fieldIcon": null,
        "iconColor": "#6B7280",
        "textColor": "#000000",
        "fontFamily": "Arial",
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "transparent",
        "borderWidth": 0,
        "columnCount": 2,
        "description": "",
        "placeholder": "",
        "borderRadius": 0,
        "columnWidths": "narrow-wide",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "columnPaddings": {
          "column1": {
            "top": 0,
            "left": 0,
            "right": 0,
            "bottom": 0
          },
          "column2": {
            "top": 90,
            "left": 0,
            "right": 0,
            "bottom": 45
          }
        },
        "dropShadowBlur": 15,
        "backgroundColor": "transparent",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "dropShadowColor": "#bababa",
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderRadiusScope": "entire",
        "borderWidthBottom": 1,
        "columnBackgrounds": {
          "column1": {
            "backgroundColor": "#ffffff",
            "backgroundImageUrl": "",
            "backgroundImageSize": "",
            "backgroundImageRepeat": "",
            "backgroundImagePosition": ""
          },
          "column2": {
            "backgroundColor": "#FFFFFF",
            "backgroundImageUrl": "/images/template/modern-mesh-bg.webp",
            "backgroundImageSize": "cover",
            "backgroundImageRepeat": "no-repeat",
            "backgroundImagePosition": "center"
          }
        },
        "columnDropShadows": {
          "column1": {
            "dropShadowBlur": 0,
            "dropShadowColor": "transparent",
            "dropShadowOffsetX": 0,
            "dropShadowOffsetY": 0
          },
          "column2": {
            "dropShadowBlur": 0,
            "dropShadowColor": "transparent",
            "dropShadowOffsetX": 0,
            "dropShadowOffsetY": 0
          }
        },
        "dropShadowOffsetX": -2,
        "dropShadowOffsetY": 3,
        "useRichTextEditor": false,
        "backgroundImageUrl": "",
        "borderRadiusBottom": 0,
        "columnBorderRadius": {
          "column1": {
            "topLeft": 0,
            "topRight": 0,
            "bottomLeft": 0,
            "bottomRight": 0
          },
          "column2": {
            "topLeft": 0,
            "topRight": 0,
            "bottomLeft": 0,
            "bottomRight": 0
          }
        },
        "backgroundImageSize": "cover",
        "conditionalLogicMet": true,
        "backgroundImageRepeat": "no-repeat",
        "enableConditionalLogic": false,
        "backgroundImagePosition": "center"
      }
    ],

    styling: {
      colors: {
        primaryColor: "#0F766E",
        backgroundColor: "transparent",
        backgroundImageUrl: "",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#FFFFFF",
        inputBorderColor: "#8c8c8c",
        hoverBorderColor: "#9e9e9e",
        focusBorderColor: "#303030",
        primaryTextColor: "#374151",
        inputTextColor: "#000000",
        labelTextColor: "#000000",
        placeholderTextColor: "#9CA3AF",
        descriptionColor: "#6B7280",
        submitTextColor: "#ffffff",
        submitBackgroundColor: "#000000",
        selectedValueColor: "#374151",
        disabledBackgroundColor: "#F3F4F6",
        disabledTextColor: "#9CA3AF"
      },
      typography: {
        fontFamily: "Raleway",
        fontSize: 14,
        lineHeight: 20,
        letterSpacing: 0,
        headingFontSizes: { h1: 32, h2: 28, h3: 24, h4: 20 },
        headingLineHeight: 36,
        headingLetterSpacing: 0,
        labelFontSize: 15,
        labelFontWeight: 600,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 4
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "702px",
        wrapperMaxWidthUnit: "px",
        wrapperMaxHeight: "auto",
        formPadding: { top: 0, left: 0, right: 0, bottom: 0 },
        formBorderRadius: 0,
        previewShadow: {
          color: "transparent",
          offsetX: 0,
          offsetY: 0,
          blur: 0
        },
        globalColorScheme: {
          primaryColor: "#0F766E",
          inputTextColor: "#000000",
          labelTextColor: "#000000",
          backgroundColor: "transparent",
          submitTextColor: "#ffffff",
          descriptionColor: "#6B7280",
          focusBorderColor: "#303030",
          hoverBorderColor: "#9e9e9e",
          inputBorderColor: "#8c8c8c",
          primaryTextColor: "#374151",
          disabledTextColor: "#9CA3AF",
          backgroundImageUrl: "",
          selectedValueColor: "#374151",
          backgroundImageSize: "cover",
          inputBackgroundColor: "#FFFFFF",
          placeholderTextColor: "#9CA3AF",
          backgroundImageRepeat: "no-repeat",
          submitBackgroundColor: "#000000",
          backgroundImagePosition: "center",
          disabledBackgroundColor: "#F3F4F6"
        }
      }
    }
  },
  "contact-style-13": {
    name: "Abstract Newsletter Subscription",
    description: "Modern newsletter signup with abstract geometric background and clean form design",
    category: "newsletter",
    preview: "bg-gradient-to-br from-orange-400 to-red-500",
    previewImage: "/images/template/abstract-newsletter-subscription.webp",
    icon: "fas fa-newspaper",

    fields: [
      {
        "id": "9b30e669-08e2-4fa2-b956-3408ccff8fa7",
        "name": "Grid Section",
        "type": "grid",
        "width": "100%",
        "columns": {
          "column1": [],
          "column2": [
            {
              "id": "a932757b-4ff6-46c1-b5b8-b68b31e97bda",
              "name": "Static Content",
              "type": "static-content",
              "label": "Main Heading",
              "content": "STAY <span style=\"color:#df6c3f\">TUNED</span>",
              "contentType": "heading1",
              "textStyle": {
                "bold": true,
                "italic": false,
                "underline": false
              },
              "textColor": "#000000",
              "backgroundColor": "transparent",
              "textAlign": "left",
              "fontSize": 31,
              "lineHeight": 1.2,
              "padding": { top: 0, right: 0, bottom: 0, left: 0 },
              "margin": { top: 0, right: 0, bottom: 15, left: 0 }
            },
            {
              "id": "d1959db5-aeed-4635-a3c3-1ef5837f26e8",
              "name": "Static Content",
              "type": "static-content",
              "label": "Description",
              "content": "Subscribe to our newsletter and never miss our designs, latest news, ect...",
              "contentType": "paragraph",
              "textStyle": {
                "bold": false,
                "italic": false,
                "underline": false
              },
              "textColor": "#000000",
              "backgroundColor": "transparent",
              "textAlign": "left",
              "fontSize": 14,
              "lineHeight": 1.2,
              "padding": { top: 0, right: 0, bottom: 0, left: 0 },
              "margin": { top: 0, right: 0, bottom: 15, left: 0 }
            },
            {
              "id": "aaef4548-11b3-4a09-b278-c29e2aeaaf3c",
              "name": "Static Content",
              "type": "static-content",
              "label": "Subtitle",
              "content": "Our newsletter is sent ones a week. every Monday.",
              "contentType": "paragraph",
              "textStyle": {
                "bold": false,
                "italic": false,
                "underline": false
              },
              "textColor": "#000000",
              "backgroundColor": "transparent",
              "textAlign": "left",
              "fontSize": 14,
              "lineHeight": 1.2,
              "padding": { top: 0, right: 0, bottom: 0, left: 0 },
              "margin": { top: 0, right: 0, bottom: 15, left: 0 }
            },
            {
              "id": "9c2130b6-200d-4834-bae3-615f4eabc684",
              "name": "Email",
              "type": "email",
              "label": "Email",
              "required": true,
              "placeholder": "Enter email address",
              "fieldIcon": "fas fa-envelope",
              "iconPosition": "left",
              "iconColor": "#56b0a7",
              "labelVisibility": "hidden",
              "padding": { top: 0, right: 0, bottom: 0, left: 0 },
              "margin": { top: 0, right: 0, bottom: 15, left: 0 }
            },
            {
              "id": "e31362cf-da72-4822-997d-afb2a433751c",
              "name": "Submit",
              "type": "submit",
              "label": "Submit",
              "padding": { top: 0, right: 0, bottom: 0, left: 0 },
              "margin": { top: 0, right: 0, bottom: 15, left: 0 }
            }
          ]
        },
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "required": false,
        "fieldIcon": null,
        "iconColor": "#6B7280",
        "textColor": "#000000",
        "fontFamily": "Arial",
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "transparent",
        "borderWidth": 0,
        "columnCount": 2,
        "description": "",
        "placeholder": "",
        "borderRadius": 30,
        "columnWidths": "narrow-wide",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "columnPaddings": {
          "column1": {
            "top": 0,
            "left": 0,
            "right": 0,
            "bottom": 0
          },
          "column2": {
            "top": 50,
            "left": 30,
            "right": 30,
            "bottom": 50
          }
        },
        "dropShadowBlur": 15,
        "backgroundColor": "transparent",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "dropShadowColor": "#a3a3a3",
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderRadiusScope": "entire",
        "borderWidthBottom": 1,
        "columnBackgrounds": {
          "column1": {
            "backgroundColor": "transparent",
            "backgroundImageUrl": "/images/template/modern-mesh-bg.webp",
            "backgroundImageSize": "cover",
            "backgroundImageRepeat": "no-repeat",
            "backgroundImagePosition": "center"
          },
          "column2": {
            "backgroundColor": "#ffffff",
            "backgroundImageUrl": "",
            "backgroundImageSize": "cover",
            "backgroundImageRepeat": "no-repeat",
            "backgroundImagePosition": "center"
          }
        },
        "columnDropShadows": {
          "column1": {
            "dropShadowBlur": 0,
            "dropShadowColor": "transparent",
            "dropShadowOffsetX": 0,
            "dropShadowOffsetY": 0
          },
          "column2": {
            "dropShadowBlur": 0,
            "dropShadowColor": "transparent",
            "dropShadowOffsetX": 0,
            "dropShadowOffsetY": 0
          }
        },
        "dropShadowOffsetX": -2,
        "dropShadowOffsetY": 2,
        "useRichTextEditor": false,
        "backgroundImageUrl": "",
        "borderRadiusBottom": 0,
        "columnBorderRadius": {
          "column1": {
            "topLeft": 0,
            "topRight": 0,
            "bottomLeft": 0,
            "bottomRight": 0
          },
          "column2": {
            "topLeft": 0,
            "topRight": 0,
            "bottomLeft": 0,
            "bottomRight": 0
          }
        },
        "backgroundImageSize": "cover",
        "conditionalLogicMet": true,
        "backgroundImageRepeat": "no-repeat",
        "enableConditionalLogic": false,
        "backgroundImagePosition": "center"
      }
    ],

    styling: {
      colors: {
        primaryColor: "#3B82F6",
        backgroundColor: "transparent",
        backgroundImageUrl: "",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#F9FAFB",
        inputBorderColor: "#D1D5DB",
        hoverBorderColor: "#6B7280",
        focusBorderColor: "#3B82F6",
        primaryTextColor: "#1F2937",
        inputTextColor: "#1F2937",
        labelTextColor: "#1F2937",
        placeholderTextColor: "#9CA3AF",
        descriptionColor: "#6B7280",
        submitTextColor: "#FFFFFF",
        submitBackgroundColor: "#56b0a7",
        selectedValueColor: "#1F2937",
        disabledBackgroundColor: "#E5E7EB",
        disabledTextColor: "#9CA3AF"
      },
      typography: {
        fontFamily: "Poppins",
        fontSize: 14,
        lineHeight: 20,
        letterSpacing: 0,
        headingFontSizes: { h1: 32, h2: 28, h3: 24, h4: 20 },
        headingLineHeight: 36,
        headingLetterSpacing: 0,
        labelFontSize: 14,
        labelFontWeight: 500,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 8
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "655px",
        wrapperMaxWidthUnit: "px",
        wrapperMaxHeight: "auto",
        formPadding: { top: 0, left: 0, right: 0, bottom: 0 },
        formBorderRadius: 0,
        previewShadow: {
          color: "transparent",
          offsetX: 0,
          offsetY: 0,
          blur: 0
        },
        globalColorScheme: {
          primaryColor: "#3B82F6",
          inputTextColor: "#1F2937",
          labelTextColor: "#1F2937",
          backgroundColor: "transparent",
          submitTextColor: "#FFFFFF",
          descriptionColor: "#6B7280",
          focusBorderColor: "#3B82F6",
          hoverBorderColor: "#6B7280",
          inputBorderColor: "#D1D5DB",
          primaryTextColor: "#1F2937",
          disabledTextColor: "#9CA3AF",
          backgroundImageUrl: "",
          selectedValueColor: "#1F2937",
          backgroundImageSize: "cover",
          inputBackgroundColor: "#F9FAFB",
          placeholderTextColor: "#9CA3AF",
          backgroundImageRepeat: "no-repeat",
          submitBackgroundColor: "#56b0a7",
          backgroundImagePosition: "center",
          disabledBackgroundColor: "#E5E7EB"
        }
      }
    }
  },
  "contact-style-14": {
    name: "Dark Newsletter Signup",
    description: "Dark-themed newsletter signup with abstract background and vibrant yellow accents",
    category: "newsletter",
    preview: "bg-gradient-to-br from-gray-900 to-black",
    previewImage: "/images/template/template-style-14.webp",
    icon: "fas fa-newspaper",

    fields: [
      {
        "id": "e94b391f-a5a6-4eba-a2b4-ed5d7524f5b9",
        "name": "Static Content",
        "type": "static-content",
        "label": "Subtitle",
        "content": "Natural Magic in your inbox",
        "contentType": "paragraph",
        "textStyle": {
          "bold": false,
          "italic": false,
          "underline": false
        },
        "textColor": "#ffffff",
        "backgroundColor": "transparent",
        "textAlign": "left",
        "fontSize": 20,
        "lineHeight": 1.2,
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 15, left: 0 }
      },
      {
        "id": "da379287-c22a-424c-9440-85baa571b88c",
        "name": "Static Content",
        "type": "static-content",
        "label": "Main Heading",
        "content": "Sign up for email to enjoy complimentary shipping on your first order.",
        "contentType": "heading1",
        "textStyle": {
          "bold": true,
          "italic": false,
          "underline": false
        },
        "textColor": "#ffffff",
        "backgroundColor": "transparent",
        "textAlign": "left",
        "fontSize": 27,
        "lineHeight": 1.2,
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 55, left: 0 }
      },
      {
        "id": "f626fbc7-7ef3-4a4e-987f-35d7e486759b",
        "name": "Email",
        "type": "email",
        "label": "Email",
        "required": true,
        "placeholder": "Enter email address",
        "fieldIcon": "fas fa-envelope",
        "iconPosition": "left",
        "iconColor": "#e0de37",
        "labelVisibility": "hidden",
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 15, left: 0 }
      },
      {
        "id": "32d9a69d-d4f9-4517-99bd-bd5216c706f5",
        "name": "Sign-up",
        "type": "submit",
        "label": "Sign-up",
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 15, left: 0 }
      }
    ],

    styling: {
      colors: {
        primaryColor: "#3B82F6",
        backgroundColor: "#FFFFFF",
        backgroundImageUrl: "/images/template/modern-mesh-bg.webp",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#000000",
        inputBorderColor: "#545454",
        hoverBorderColor: "#6B7280",
        focusBorderColor: "#9a986a",
        primaryTextColor: "#1F2937",
        inputTextColor: "#ffffff",
        labelTextColor: "#ffffff",
        placeholderTextColor: "#c7c7c7",
        descriptionColor: "#6B7280",
        submitTextColor: "#000000",
        submitBackgroundColor: "#e1de37",
        selectedValueColor: "#1F2937",
        disabledBackgroundColor: "#E5E7EB",
        disabledTextColor: "#9CA3AF"
      },
      typography: {
        fontFamily: "EB Garamond",
        fontSize: 14,
        lineHeight: 20,
        letterSpacing: 0,
        headingFontSizes: { h1: 32, h2: 28, h3: 24, h4: 20 },
        headingLineHeight: 36,
        headingLetterSpacing: 0,
        labelFontSize: 14,
        labelFontWeight: 500,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 8
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "571px",
        wrapperMaxWidthUnit: "px",
        wrapperMaxHeight: "auto",
        formPadding: { top: 60, left: 40, right: 40, bottom: 60 },
        formBorderRadius: 0,
        previewShadow: {
          color: "#6b6b6b",
          offsetX: -2,
          offsetY: 2,
          blur: 15
        },
        globalColorScheme: {
          primaryColor: "#3B82F6",
          inputTextColor: "#ffffff",
          labelTextColor: "#ffffff",
          backgroundColor: "#FFFFFF",
          submitTextColor: "#000000",
          descriptionColor: "#6B7280",
          focusBorderColor: "#9a986a",
          hoverBorderColor: "#6B7280",
          inputBorderColor: "#545454",
          primaryTextColor: "#1F2937",
          disabledTextColor: "#9CA3AF",
          backgroundImageUrl: "/images/template/modern-mesh-bg.webp",
          selectedValueColor: "#1F2937",
          backgroundImageSize: "cover",
          inputBackgroundColor: "#000000",
          placeholderTextColor: "#c7c7c7",
          backgroundImageRepeat: "no-repeat",
          submitBackgroundColor: "#e1de37",
          backgroundImagePosition: "center",
          disabledBackgroundColor: "#E5E7EB"
        }
      }
    }
  },
  "contact-style-15": {
    name: "Simple Contact Form",
    description: "Clean single-column contact form with modern styling—no sidebar, just the essentials",
    category: "contact",
    preview: "bg-white",
    previewImage: "/images/template/template-style-37.webp",
    icon: "fas fa-envelope",

    fields: [
      {
        type: "static-content",
        label: "Heading",
        content: "Contact us",
        contentType: "heading1",
        textStyle: { bold: true, italic: false, underline: false },
        textColor: "#000000",
        backgroundColor: "transparent",
        textAlign: "left",
        fontSize: 28,
        lineHeight: 1.3,
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        margin: { top: 0, right: 0, bottom: 8, left: 0 }
      },
      {
        type: "static-content",
        label: "Subtitle",
        content: "Send us a message and we'll get back to you.",
        contentType: "paragraph",
        textStyle: { bold: false, italic: false, underline: false },
        textColor: "#525252",
        backgroundColor: "transparent",
        textAlign: "left",
        fontSize: 15,
        lineHeight: 1.5,
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        margin: { top: 0, right: 0, bottom: 28, left: 0 }
      },
      {
        type: "name",
        name: "Name",
        label: "Name",
        required: true,
        placeholder: "Your name",
        fieldIcon: "fas fa-user",
        iconPosition: "left",
        iconColor: "#000000",
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        margin: { top: 0, right: 0, bottom: 20, left: 0 }
      },
      {
        type: "email",
        name: "Email",
        label: "Email",
        required: true,
        placeholder: "you@example.com",
        fieldIcon: "fas fa-envelope",
        iconPosition: "left",
        iconColor: "#000000",
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        margin: { top: 0, right: 0, bottom: 20, left: 0 }
      },
      {
        type: "textarea",
        name: "Message",
        label: "Message",
        required: true,
        placeholder: "Your message...",
        fieldIcon: "fas fa-comment",
        iconPosition: "left",
        iconColor: "#000000",
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        margin: { top: 0, right: 0, bottom: 24, left: 0 },
        textareaHeight: 120
      },
      {
        type: "submit",
        name: "Submit",
        label: "Send message",
        fieldIcon: "none",
        iconPosition: "left",
        iconColor: "#000000",
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        margin: { top: 0, right: 0, bottom: 0, left: 0 }
      }
    ],

    styling: {
      colors: {
        primaryColor: "#000000",
        backgroundColor: "#FFFFFF",
        backgroundImageUrl: "",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#FFFFFF",
        inputBorderColor: "#E5E5E5",
        hoverBorderColor: "#A3A3A3",
        focusBorderColor: "#000000",
        primaryTextColor: "#000000",
        inputTextColor: "#000000",
        labelTextColor: "#000000",
        placeholderTextColor: "#A3A3A3",
        descriptionColor: "#525252",
        submitTextColor: "#FFFFFF",
        submitBackgroundColor: "#000000",
        selectedValueColor: "#000000",
        disabledBackgroundColor: "#F5F5F5",
        disabledTextColor: "#A3A3A3"
      },
      typography: {
        fontFamily: "Plus Jakarta Sans",
        fontSize: 15,
        lineHeight: 22,
        letterSpacing: 0,
        headingFontSizes: { h1: 28, h2: 24, h3: 20, h4: 18 },
        headingLineHeight: 34,
        headingLetterSpacing: 0,
        labelFontSize: 14,
        labelFontWeight: 500,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 6
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "600px",
        wrapperMaxWidthUnit: "px",
        wrapperMaxHeight: "auto",
        formPadding: { top: 40, left: 40, right: 40, bottom: 40 },
        formBorderRadius: 0,
        previewShadow: {
          color: "rgba(0,0,0,0.08)",
          offsetX: 0,
          offsetY: 1,
          blur: 3
        }
      }
    }
  },
  "register-style-16": {
    name: "Registration Form",
    description: "Professional registration form with split layout and account creation",
    category: "register",
    preview: "bg-gradient-to-br from-purple-100 via-pink-50 to-indigo-100",
    previewImage: "/images/template/template-style-16.webp",
    icon: "fas fa-user-plus",

    fields: [
      {
        "id": "d688c0b7-a517-4aff-9089-5074e0dad6a7",
        "type": "grid",
        "label": "",
        "width": "100%",
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 15
        },
        "pageId": null,
        "columns": {
          "column1": [
            {
              "id": "30113ba1-d28b-4c68-bbb1-90d84f9853ee",
              "name": "Contact Info_copy",
              "type": "static-content",
              "index": 0,
              "isNew": false,
              "label": "Contact Info",
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              },
              "content": "Quick and free sign-up\n",
              "options": [],
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 30,
                "right": 0,
                "bottom": 10
              },
              "fontSize": 18,
              "listIcon": "fas fa-check",
              "required": false,
              "columnKey": null,
              "fieldIcon": "none",
              "iconColor": "#6B7280",
              "isEditing": true,
              "textAlign": "left",
              "textColor": "#FFFFFF",
              "textStyle": {
                "bold": true,
                "italic": false,
                "underline": false
              },
              "lineHeight": 1.2,
              "contentType": "list-item",
              "description": "",
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              },
              "placeholder": "",
              "defaultValue": "",
              "iconPosition": "left",
              "handledByGrid": true,
              "listIconColor": "#ffffff",
              "parentFieldId": null,
              "backgroundColor": "transparent",
              "labelVisibility": "visible",
              "socialIconsSize": 24,
              "socialIconsUrls": {},
              "targetColumnKey": "column1",
              "listIconPosition": "left",
              "socialIconsColor": "#6B7280",
              "backgroundOpacity": 100,
              "useOriginalColors": false,
              "socialIconsGridGap": 12,
              "selectedSocialIcons": [],
              "targetParentFieldId": "d688c0b7-a517-4aff-9089-5074e0dad6a7",
              "socialIconsGridWidth": 100,
              "socialIconsGridColumns": 3
            },
            {
              "id": "d235d95d-f216-4c5a-b2bf-d1adeb531e9c",
              "pro": false,
              "name": "Static Content",
              "type": "static-content",
              "index": 1,
              "isNew": false,
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 15
              },
              "content": "Enter your email address to create an account.",
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 30,
                "right": 12,
                "bottom": 15
              },
              "fontSize": 14,
              "listIcon": "fas fa-circle",
              "columnKey": "column1",
              "isEditing": true,
              "textAlign": "left",
              "textColor": "#ffffff",
              "textStyle": {
                "bold": false,
                "italic": false,
                "underline": false
              },
              "lineHeight": 1.2,
              "contentType": "paragraph",
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              },
              "listIconColor": "#6B7280",
              "parentFieldId": "d688c0b7-a517-4aff-9089-5074e0dad6a7",
              "backgroundColor": "transparent",
              "listIconPosition": "left"
            },
            {
              "id": "7b80bddc-b7a3-433c-92a4-7baa6d01972f",
              "name": "Contact Info",
              "type": "static-content",
              "index": 2,
              "label": "Contact Info",
              "margin": {
                "top": 40,
                "left": 0,
                "right": 0,
                "bottom": 10
              },
              "content": "Cross-platform solution",
              "options": [],
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 40,
                "left": 30,
                "right": 0,
                "bottom": 10
              },
              "fontSize": 18,
              "listIcon": "fas fa-check",
              "required": false,
              "fieldIcon": "none",
              "iconColor": "#6B7280",
              "isEditing": true,
              "textAlign": "left",
              "textColor": "#FFFFFF",
              "textStyle": {
                "bold": true,
                "italic": false,
                "underline": false
              },
              "lineHeight": 1.2,
              "contentType": "list-item",
              "description": "",
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              },
              "placeholder": "",
              "defaultValue": "",
              "iconPosition": "left",
              "listIconColor": "#ffffff",
              "backgroundColor": "transparent",
              "labelVisibility": "visible",
              "socialIconsSize": 24,
              "socialIconsUrls": {},
              "listIconPosition": "left",
              "socialIconsColor": "#6B7280",
              "backgroundOpacity": 100,
              "useOriginalColors": false,
              "socialIconsGridGap": 12,
              "selectedSocialIcons": [],
              "socialIconsGridWidth": 100,
              "socialIconsGridColumns": 3
            },
            {
              "id": "702776a0-9c8b-405c-a5a5-d1dc350239a1",
              "pro": false,
              "name": "Static Content_copy",
              "type": "static-content",
              "index": 3,
              "isNew": false,
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 15
              },
              "content": "Preview your newsletters on any device before sending them out.",
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 30,
                "right": 12,
                "bottom": 15
              },
              "fontSize": 14,
              "listIcon": "fas fa-circle",
              "columnKey": null,
              "isEditing": true,
              "textAlign": "left",
              "textColor": "#ffffff",
              "textStyle": {
                "bold": false,
                "italic": false,
                "underline": false
              },
              "lineHeight": 1.2,
              "contentType": "paragraph",
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              },
              "placeholder": "",
              "handledByGrid": true,
              "listIconColor": "#6B7280",
              "parentFieldId": null,
              "backgroundColor": "transparent",
              "targetColumnKey": "column1",
              "listIconPosition": "left",
              "targetParentFieldId": "d688c0b7-a517-4aff-9089-5074e0dad6a7"
            },
            {
              "id": "8ff97d69-949a-4620-82f6-ea9dcfcf01bc",
              "name": "Contact Info_copy",
              "type": "static-content",
              "index": 4,
              "isNew": false,
              "label": "Contact Info",
              "margin": {
                "top": 40,
                "left": 0,
                "right": 0,
                "bottom": 10
              },
              "content": "Start sending emails",
              "options": [],
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 40,
                "left": 30,
                "right": 0,
                "bottom": 10
              },
              "fontSize": 18,
              "listIcon": "fas fa-check",
              "required": false,
              "columnKey": null,
              "fieldIcon": "none",
              "iconColor": "#6B7280",
              "isEditing": true,
              "textAlign": "left",
              "textColor": "#FFFFFF",
              "textStyle": {
                "bold": true,
                "italic": false,
                "underline": false
              },
              "lineHeight": 1.2,
              "contentType": "list-item",
              "description": "",
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              },
              "placeholder": "",
              "defaultValue": "",
              "iconPosition": "left",
              "handledByGrid": true,
              "listIconColor": "#ffffff",
              "parentFieldId": null,
              "backgroundColor": "transparent",
              "labelVisibility": "visible",
              "socialIconsSize": 24,
              "socialIconsUrls": {},
              "targetColumnKey": "column1",
              "listIconPosition": "left",
              "socialIconsColor": "#6B7280",
              "backgroundOpacity": 100,
              "useOriginalColors": false,
              "socialIconsGridGap": 12,
              "selectedSocialIcons": [],
              "targetParentFieldId": "d688c0b7-a517-4aff-9089-5074e0dad6a7",
              "socialIconsGridWidth": 100,
              "socialIconsGridColumns": 3
            },
            {
              "id": "06ba18c6-8d15-432d-8c9f-138682ba4231",
              "pro": false,
              "name": "Static Content_copy_copy",
              "type": "static-content",
              "index": 5,
              "isNew": false,
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 15
              },
              "content": "Use our API or pick our pre-built templates.",
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 30,
                "right": 12,
                "bottom": 15
              },
              "fontSize": 14,
              "listIcon": "fas fa-circle",
              "columnKey": null,
              "isEditing": true,
              "textAlign": "left",
              "textColor": "#ffffff",
              "textStyle": {
                "bold": false,
                "italic": false,
                "underline": false
              },
              "lineHeight": 1.2,
              "contentType": "paragraph",
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              },
              "placeholder": "",
              "handledByGrid": true,
              "listIconColor": "#6B7280",
              "parentFieldId": null,
              "backgroundColor": "transparent",
              "targetColumnKey": "column1",
              "listIconPosition": "left",
              "targetParentFieldId": "d688c0b7-a517-4aff-9089-5074e0dad6a7"
            }
          ],
          "column2": [
            {
              "id": "b96b91da-4e97-49b5-a4a8-51a63fb05946",
              "pro": false,
              "name": "Static Content",
              "type": "static-content",
              "index": 0,
              "isNew": false,
              "margin": {
                "top": 100,
                "left": 0,
                "right": 0,
                "bottom": 15
              },
              "content": "Create Your Account",
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 100,
                "left": 30,
                "right": 12,
                "bottom": 27
              },
              "fontSize": 25,
              "listIcon": "fas fa-circle",
              "columnKey": "column2",
              "isEditing": true,
              "textAlign": "left",
              "textColor": "#913ba2",
              "textStyle": {
                "bold": true,
                "italic": false,
                "underline": false
              },
              "lineHeight": 1.2,
              "contentType": "heading1",
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              },
              "listIconColor": "#6B7280",
              "parentFieldId": "d688c0b7-a517-4aff-9089-5074e0dad6a7",
              "backgroundColor": "transparent",
              "listIconPosition": "left"
            },
            {
              "id": "2e8d7537-c8ec-474c-9811-04d971e84314",
              "name": "Your Name",
              "type": "text",
              "index": 1,
              "label": "Your name",
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 15
              },
              "options": [],
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 30,
                "right": 30,
                "bottom": 31
              },
              "isNested": true,
              "required": true,
              "columnKey": "column2",
              "fieldIcon": "fas fa-user",
              "iconColor": "#913ba2",
              "isEditing": true,
              "description": "",
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              },
              "placeholder": "John Smith",
              "defaultValue": "",
              "iconPosition": "left",
              "parentFieldId": "d688c0b7-a517-4aff-9089-5074e0dad6a7",
              "labelVisibility": "visible"
            },
            {
              "id": "f8203041-d5a2-4578-addd-f600d4fbf6ac",
              "name": "Your Email",
              "type": "text",
              "index": 2,
              "label": "Your email",
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 15
              },
              "options": [],
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 30,
                "right": 30,
                "bottom": 31
              },
              "isNested": true,
              "required": true,
              "columnKey": "column2",
              "fieldIcon": "fas fa-envelope",
              "iconColor": "#913ba2",
              "isEditing": true,
              "description": "",
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              },
              "placeholder": "email@gmail.com",
              "defaultValue": "",
              "iconPosition": "left",
              "parentFieldId": "d688c0b7-a517-4aff-9089-5074e0dad6a7",
              "labelVisibility": "visible"
            },
            {
              "id": "0549bc26-54b7-4a5e-8acc-bdad9ea638e0",
              "name": "Password",
              "type": "password",
              "index": 3,
              "isNew": false,
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 15
              },
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 30,
                "right": 30,
                "bottom": 15
              },
              "isNested": true,
              "required": true,
              "columnKey": "column2",
              "fieldIcon": "fas fa-lock",
              "iconColor": "#913ba2",
              "isEditing": true,
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              },
              "iconPosition": "left",
              "parentFieldId": "d688c0b7-a517-4aff-9089-5074e0dad6a7"
            },
            {
              "id": "a0baecd0-7cd7-409c-a8fd-3ed771b7e9bd",
              "name": "Register",
              "type": "submit",
              "index": 4,
              "label": "Send message",
              "options": [],
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 30,
                "right": 30,
                "bottom": 100
              },
              "isNested": true,
              "required": false,
              "columnKey": "column2",
              "fieldIcon": "none",
              "iconColor": "#6B7280",
              "isEditing": true,
              "description": "",
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              },
              "placeholder": "",
              "defaultValue": "",
              "iconPosition": "left",
              "parentFieldId": "d688c0b7-a517-4aff-9089-5074e0dad6a7",
              "labelVisibility": "visible",
              "fieldBorderRadius": 0,
              "noMarginForOuterDiv": false
            }
          ]
        },
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "penColor": "#000000",
        "required": false,
        "fieldIcon": null,
        "iconColor": "#6B7280",
        "textColor": "#000000",
        "fontFamily": "Arial",
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "transparent",
        "borderWidth": 0,
        "canvasWidth": 400,
        "columnCount": 2,
        "description": "",
        "labelMargin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 10
        },
        "placeholder": "",
        "borderRadius": 0,
        "canvasHeight": 200,
        "columnWidths": "equal",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "columnPaddings": {
          "column1": {
            "top": 0,
            "left": 0,
            "right": 0,
            "bottom": 0
          },
          "column2": {
            "top": 0,
            "left": 0,
            "right": 0,
            "bottom": 0
          }
        },
        "dropShadowBlur": 10,
        "backgroundColor": "transparent",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "dropShadowColor": "#7d7d7d",
        "enablePhoneMask": false,
        "labelVisibility": "visible",
        "logicConditions": [],
        "showClearButton": true,
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderRadiusScope": "column1",
        "borderWidthBottom": 1,
        "columnBackgrounds": {
          "column1": {
            "backgroundColor": "#043B4C",
            "backgroundImageUrl": "/images/template/modern-mesh-bg.webp",
            "backgroundImageSize": "cover",
            "backgroundImageRepeat": "no-repeat",
            "backgroundImagePosition": "center"
          },
          "column2": {
            "backgroundColor": "#FFFFFF",
            "backgroundImageUrl": "",
            "backgroundImageSize": "cover",
            "backgroundImageRepeat": "no-repeat",
            "backgroundImagePosition": "center"
          }
        },
        "columnDropShadows": {
          "column1": {
            "dropShadowBlur": 0,
            "dropShadowColor": "transparent",
            "dropShadowOffsetX": 0,
            "dropShadowOffsetY": 0
          },
          "column2": {
            "dropShadowBlur": 0,
            "dropShadowColor": "transparent",
            "dropShadowOffsetX": 0,
            "dropShadowOffsetY": 0
          }
        },
        "dropShadowOffsetX": -3,
        "dropShadowOffsetY": 3,
        "useRichTextEditor": false,
        "backgroundImageUrl": "",
        "borderRadiusBottom": 0,
        "columnBorderRadius": {
          "column1": {
            "topLeft": 0,
            "topRight": 0,
            "bottomLeft": 0,
            "bottomRight": 0
          },
          "column2": {
            "topLeft": 0,
            "topRight": 0,
            "bottomLeft": 0,
            "bottomRight": 0
          }
        },
        "backgroundImageSize": "cover",
        "conditionalLogicMet": true,
        "backgroundImageRepeat": "no-repeat",
        "enableConditionalLogic": false,
        "backgroundImagePosition": "center"
      }
    ],

    styling: {
      colors: {
        primaryColor: "#0F766E",
        backgroundColor: "transparent",
        backgroundImageUrl: "",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#FFFFFF",
        inputBorderColor: "#D1D5DB",
        hoverBorderColor: "#6B7280",
        focusBorderColor: "#3B82F6",
        primaryTextColor: "#374151",
        inputTextColor: "#000000",
        labelTextColor: "#000000",
        placeholderTextColor: "#9CA3AF",
        descriptionColor: "#9CA3AF",
        submitTextColor: "#ffffff",
        submitBackgroundColor: "#913ba2",
        selectedValueColor: "#2563EB",
        disabledBackgroundColor: "#F3F4F6",
        disabledTextColor: "#9CA3AF",
        checkboxSelectedColor: "#2563EB",
        checkboxUnselectedColor: "#D1D5DB"
      },
      typography: {
        fontFamily: "Raleway",
        fontSize: 14,
        lineHeight: 20,
        letterSpacing: 0,
        headingFontSizes: { h1: 32, h2: 28, h3: 24, h4: 20 },
        headingLineHeight: 36,
        headingLetterSpacing: 0,
        labelFontSize: 15,
        labelFontWeight: 600,
        labelLineHeight: 20,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 8
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "800px",
        wrapperMaxWidthUnit: "px"
      },
      registrationSettings: {
        enabled: true,
        customerTags: "",
        fieldMapping: {
          "2e8d7537-c8ec-474c-9811-04d971e84314": "first_name",
          "f8203041-d5a2-4578-addd-f600d4fbf6ac": "email"
        },
        sendActivationEmail: true,
        autoApproveCustomers: false
      }
    }
  },
  "register-style-17": {
    name: "Modern Registration Form",
    description: "Elegant registration form with modern design, beautiful background, and smooth user experience",
    category: "register",
    preview: "bg-gradient-to-br from-emerald-100 via-teal-50 to-cyan-100",
    previewImage: "/images/template/template-style-18.webp",
    icon: "fas fa-user-plus",

    fields: [
      {
        "type": "grid",
        "width": "100%",
        "columnCount": 2,
        "columnWidths": "narrow-wide",
        "columns": {
          "column1": [
            {
              "type": "static-content",
              "content": "Join Us Today",
              "contentType": "heading1",
              "textStyle": {
                "bold": true,
                "italic": false,
                "underline": false
              },
              "textColor": "#FFFFFF",
              "backgroundColor": "transparent",
              "textAlign": "center",
              "fontSize": 40,
              "lineHeight": 1.2,
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 100,
                "left": 0,
                "right": 0,
                "bottom": 20
              }
            },
            {
              "type": "static-content",
              "content": "Create your account in seconds and start your journey with us. Get access to exclusive features and content.",
              "contentType": "paragraph",
              "textStyle": {
                "bold": false,
                "italic": false,
                "underline": false
              },
              "textColor": "#E0F2FE",
              "backgroundColor": "transparent",
              "textAlign": "center",
              "fontSize": 16,
              "lineHeight": 1.2,
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 40
              }
            },
            {
              "type": "static-content",
              "content": "Free to get started",
              "contentType": "list-item",
              "textStyle": {
                "bold": false,
                "italic": false,
                "underline": false
              },
              "textColor": "#FFFFFF",
              "backgroundColor": "transparent",
              "textAlign": "left",
              "fontSize": 16,
              "lineHeight": 1.2,
              "listIcon": "fas fa-check-circle",
              "listIconColor": "#7DD3FC",
              "listIconPosition": "left",
              "listIconSize": 18,
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 12
              }
            },
            {
              "type": "static-content",
              "content": "Access to premium features",
              "contentType": "list-item",
              "textStyle": {
                "bold": false,
                "italic": false,
                "underline": false
              },
              "textColor": "#FFFFFF",
              "backgroundColor": "transparent",
              "textAlign": "left",
              "fontSize": 16,
              "lineHeight": 1.2,
              "listIcon": "fas fa-check-circle",
              "listIconColor": "#7DD3FC",
              "listIconPosition": "left",
              "listIconSize": 18,
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 12
              }
            },
            {
              "type": "static-content",
              "content": "24/7 customer support",
              "contentType": "list-item",
              "textStyle": {
                "bold": false,
                "italic": false,
                "underline": false
              },
              "textColor": "#FFFFFF",
              "backgroundColor": "transparent",
              "textAlign": "left",
              "fontSize": 16,
              "lineHeight": 1.2,
              "listIcon": "fas fa-check-circle",
              "listIconColor": "#7DD3FC",
              "listIconPosition": "left",
              "listIconSize": 18,
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              }
            }
          ],
          "column2": [
            {
              "type": "static-content",
              "content": "Create Account",
              "contentType": "heading1",
              "textStyle": {
                "bold": true,
                "italic": false,
                "underline": false
              },
              "textColor": "#0F172A",
              "backgroundColor": "transparent",
              "textAlign": "left",
              "fontSize": 32,
              "lineHeight": 1.2,
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 8
              }
            },
            {
              "type": "static-content",
              "content": "Fill in your details to create your account",
              "contentType": "paragraph",
              "textStyle": {
                "bold": false,
                "italic": false,
                "underline": false
              },
              "textColor": "#64748B",
              "backgroundColor": "transparent",
              "textAlign": "left",
              "fontSize": 15,
              "lineHeight": 1.2,
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 35
              }
            },
            {
              "type": "name",
              "name": "Full Name",
              "label": "Full Name",
              "required": true,
              "fieldIcon": "fas fa-user",
              "iconPosition": "left",
              "iconColor": "#06B6D4",
              "subfields": {
                "prefix": { "isVisible": false, "label": "Prefix", "defaultLabel": "Prefix" },
                "first": { "isVisible": true, "label": "First Name", "defaultLabel": "First Name" },
                "middle": { "isVisible": false, "label": "Middle", "defaultLabel": "Middle" },
                "last": { "isVisible": true, "label": "Last Name", "defaultLabel": "Last Name" },
                "suffix": { "isVisible": false, "label": "Suffix", "defaultLabel": "Suffix" }
              },
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 20
              },
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              }
            },
            {
              "type": "email",
              "name": "Email Address",
              "label": "Email Address",
              "required": true,
              "placeholder": "you@example.com",
              "fieldIcon": "fas fa-envelope",
              "iconPosition": "left",
              "iconColor": "#06B6D4",
              "description": "We'll never share your email with anyone else",
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 20
              },
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              }
            },
            {
              "type": "password",
              "name": "Password",
              "label": "Password",
              "required": true,
              "placeholder": "Create a strong password",
              "fieldIcon": "fas fa-lock",
              "iconPosition": "left",
              "iconColor": "#06B6D4",
              "description": "Must be at least 8 characters long",
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 20
              },
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              }
            },
            {
              "type": "password",
              "name": "Confirm Password",
              "label": "Confirm Password",
              "required": true,
              "placeholder": "Re-enter your password",
              "fieldIcon": "fas fa-lock",
              "iconPosition": "left",
              "iconColor": "#06B6D4",
              "description": "Please confirm your password",
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 20
              },
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              }
            },
            {
              "type": "checkbox",
              "name": "Terms and Conditions",
              "label": "I agree to the Terms and Conditions and Privacy Policy",
              "required": true,
              "options": [
                {
                  "label": "I agree to the Terms and Conditions and Privacy Policy",
                  "value": "agree"
                }
              ],
              "defaultValue": [],
              "checkboxRowColumns": "1",
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 30
              },
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              }
            },
            {
              "type": "submit",
              "name": "Create Account",
              "label": "Create Account",
              "fieldBorderRadius": 8,
              "padding": { top: 0, right: 0, bottom: 0, left: 0 },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 15
              }
            },
            {
              "type": "static-content",
              "content": "Already have an account? Sign in",
              "contentType": "paragraph",
              "textStyle": {
                "bold": false,
                "italic": false,
                "underline": false
              },
              "textColor": "#64748B",
              "backgroundColor": "transparent",
              "textAlign": "center",
              "fontSize": 14,
              "lineHeight": 1.2,
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 20,
                "left": 0,
                "right": 0,
                "bottom": 0
              }
            }
          ]
        },
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "backgroundColor": "transparent",
        "borderColor": "transparent",
        "borderWidth": 0,
        "borderRadius": 0,
        "borderRadiusScope": "entire",
        "columnWidths": "narrow-wide",
        "columnPaddings": {
          "column1": {
            "top": 40,
            "left": 20,
            "right": 20,
            "bottom": 40
          },
          "column2": {
            "top": 50,
            "left": 30,
            "right": 30,
            "bottom": 50
          }
        },
        "columnBackgrounds": {
          "column1": {
            "backgroundColor": "#0891B2",
            "backgroundImageUrl": "/images/template/modern-mesh-bg.webp",
            "backgroundImageSize": "cover",
            "backgroundImagePosition": "center",
            "backgroundImageRepeat": "no-repeat"
          },
          "column2": {
            "backgroundColor": "#FFFFFF",
            "backgroundImageUrl": "",
            "backgroundImageSize": "cover",
            "backgroundImagePosition": "center",
            "backgroundImageRepeat": "no-repeat"
          }
        },
        "columnDropShadows": {
          "column1": {
            "dropShadowColor": "transparent",
            "dropShadowOffsetX": 0,
            "dropShadowOffsetY": 0,
            "dropShadowBlur": 0
          },
          "column2": {
            "dropShadowColor": "rgba(0, 0, 0, 0.1)",
            "dropShadowOffsetX": 0,
            "dropShadowOffsetY": 8,
            "dropShadowBlur": 24
          }
        },
        "columnBorderRadius": {
          "column1": {
            "topLeft": 16,
            "topRight": 0,
            "bottomLeft": 16,
            "bottomRight": 0
          },
          "column2": {
            "topLeft": 0,
            "topRight": 16,
            "bottomLeft": 0,
            "bottomRight": 16
          }
        },
        "dropShadowColor": "transparent",
        "dropShadowOffsetX": 0,
        "dropShadowOffsetY": 0,
        "dropShadowBlur": 0
      }
    ],

    styling: {
      colors: {
        primaryColor: "#06B6D4",
        backgroundColor: "#FFFFFF",
        backgroundImageUrl: "",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#FFFFFF",
        inputBorderColor: "#E2E8F0",
        hoverBorderColor: "#CBD5E1",
        focusBorderColor: "#06B6D4",
        primaryTextColor: "#0F172A",
        inputTextColor: "#0F172A",
        labelTextColor: "#1E293B",
        placeholderTextColor: "#94A3B8",
        descriptionColor: "#64748B",
        submitTextColor: "#FFFFFF",
        submitBackgroundColor: "#06B6D4",
        selectedValueColor: "#0F172A",
        disabledBackgroundColor: "#F1F5F9",
        disabledTextColor: "#94A3B8",
        checkboxSelectedColor: "#06B6D4",
        checkboxUnselectedColor: "#E2E8F0"
      },
      typography: {
        fontFamily: "Inter",
        fontSize: 15,
        lineHeight: 22,
        letterSpacing: 0,
        headingFontSizes: { h1: 32, h2: 28, h3: 24, h4: 20 },
        headingLineHeight: 36,
        headingLetterSpacing: 0,
        labelFontSize: 14,
        labelFontWeight: 600,
        labelLineHeight: 20,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 8
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "800px",
        wrapperMaxWidthUnit: "px",
        wrapperMaxHeight: "auto",
        formPadding: { top: 0, left: 0, right: 0, bottom: 0 },
        formBorderRadius: 16,
        previewShadow: {
          color: "rgba(0, 0, 0, 0.1)",
          offsetX: 0,
          offsetY: 8,
          blur: 24
        }
      },
      registrationSettings: {
        enabled: true,
        customerTags: "",
        fieldMapping: {
          "Full Name": "first_name",
          "Email Address": "email"
        },
        sendActivationEmail: true,
        autoApproveCustomers: false
      }
    }
  },
  "register-style-18": {
    name: "Simple Registration Form",
    description: "Clean single-column registration form with modern black and white styling",
    category: "register",
    preview: "bg-white",
    previewImage: "/images/template/template-style-38.webp",
    icon: "fas fa-user-plus",

    fields: [
      {
        type: "static-content",
        label: "Heading",
        content: "Create account",
        contentType: "heading1",
        textStyle: { bold: true, italic: false, underline: false },
        textColor: "#000000",
        backgroundColor: "transparent",
        textAlign: "left",
        fontSize: 28,
        lineHeight: 1.3,
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        margin: { top: 0, right: 0, bottom: 8, left: 0 }
      },
      {
        type: "static-content",
        label: "Subtitle",
        content: "Fill in your details to get started.",
        contentType: "paragraph",
        textStyle: { bold: false, italic: false, underline: false },
        textColor: "#525252",
        backgroundColor: "transparent",
        textAlign: "left",
        fontSize: 15,
        lineHeight: 1.5,
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        margin: { top: 0, right: 0, bottom: 28, left: 0 }
      },
      {
        type: "name",
        name: "Full Name",
        label: "Full Name",
        required: true,
        placeholder: "Your full name",
        fieldIcon: "fas fa-user",
        iconPosition: "left",
        iconColor: "#000000",
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        margin: { top: 0, right: 0, bottom: 20, left: 0 }
      },
      {
        type: "email",
        name: "Email Address",
        label: "Email Address",
        required: true,
        placeholder: "you@example.com",
        fieldIcon: "fas fa-envelope",
        iconPosition: "left",
        iconColor: "#000000",
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        margin: { top: 0, right: 0, bottom: 20, left: 0 }
      },
      {
        type: "password",
        name: "Password",
        label: "Password",
        required: true,
        placeholder: "Create a password",
        fieldIcon: "fas fa-lock",
        iconPosition: "left",
        iconColor: "#000000",
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        margin: { top: 0, right: 0, bottom: 20, left: 0 }
      },
      {
        type: "password",
        name: "Confirm Password",
        label: "Confirm Password",
        required: true,
        placeholder: "Confirm your password",
        fieldIcon: "fas fa-lock",
        iconPosition: "left",
        iconColor: "#000000",
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        margin: { top: 0, right: 0, bottom: 24, left: 0 }
      },
      {
        type: "checkbox",
        name: "Terms and Conditions",
        label: "I agree to the Terms and Conditions and Privacy Policy",
        required: true,
        fieldIcon: "none",
        iconPosition: "left",
        iconColor: "#000000",
        options: [
          { label: "I agree to the Terms and Conditions and Privacy Policy", value: "agree" }
        ],
        defaultValue: [],
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        margin: { top: 0, right: 0, bottom: 24, left: 0 }
      },
      {
        type: "submit",
        name: "Create Account",
        label: "Create Account",
        fieldIcon: "none",
        iconPosition: "left",
        iconColor: "#000000",
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        margin: { top: 0, right: 0, bottom: 0, left: 0 }
      }
    ],

    styling: {
      colors: {
        primaryColor: "#000000",
        backgroundColor: "#FFFFFF",
        backgroundImageUrl: "",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#FFFFFF",
        inputBorderColor: "#E5E5E5",
        hoverBorderColor: "#A3A3A3",
        focusBorderColor: "#000000",
        primaryTextColor: "#000000",
        inputTextColor: "#000000",
        labelTextColor: "#000000",
        placeholderTextColor: "#A3A3A3",
        descriptionColor: "#525252",
        submitTextColor: "#FFFFFF",
        submitBackgroundColor: "#000000",
        selectedValueColor: "#000000",
        disabledBackgroundColor: "#F5F5F5",
        disabledTextColor: "#A3A3A3",
        checkboxSelectedColor: "#000000",
        checkboxUnselectedColor: "#E5E5E5"
      },
      typography: {
        fontFamily: "Plus Jakarta Sans",
        fontSize: 15,
        lineHeight: 22,
        letterSpacing: 0,
        headingFontSizes: { h1: 28, h2: 24, h3: 20, h4: 18 },
        headingLineHeight: 34,
        headingLetterSpacing: 0,
        labelFontSize: 14,
        labelFontWeight: 500,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 6
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "600px",
        wrapperMaxWidthUnit: "px",
        wrapperMaxHeight: "auto",
        formPadding: { top: 40, left: 40, right: 40, bottom: 40 },
        formBorderRadius: 0,
        previewShadow: {
          color: "rgba(0,0,0,0.08)",
          offsetX: 0,
          offsetY: 1,
          blur: 3
        }
      },
      registrationSettings: {
        enabled: true,
        customerTags: "",
        fieldMapping: {
          "Full Name": "first_name",
          "Email Address": "email"
        },
        sendActivationEmail: true,
        autoApproveCustomers: false
      }
    }
  },
  "newsletter-style-19": {
    name: "Premium Dark Newsletter",
    description: "Dark-themed newsletter signup with elegant design and sophisticated color palette",
    category: "newsletter",
    preview: "bg-gradient-to-br from-gray-900 to-black",
    previewImage: "/images/template/template-style-19.webp",
    icon: "fas fa-newspaper",

    fields: [
      {
        "id": "newsletter-19-subtitle",
        "name": "Static Content",
        "type": "static-content",
        "label": "Subtitle",
        "content": "Join our exclusive community",
        "contentType": "paragraph",
        "textStyle": {
          "bold": false,
          "italic": false,
          "underline": false
        },
        "textColor": "#ffffff",
        "backgroundColor": "transparent",
        "textAlign": "center",
        "fontSize": 18,
        "lineHeight": 1.2,
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 15, left: 0 }
      },
      {
        "id": "newsletter-19-heading",
        "name": "Static Content",
        "type": "static-content",
        "label": "Main Heading",
        "content": "Get the latest insights, exclusive content, and special offers delivered to your inbox.",
        "contentType": "heading1",
        "textStyle": {
          "bold": true,
          "italic": false,
          "underline": false
        },
        "textColor": "#ffffff",
        "backgroundColor": "transparent",
        "textAlign": "center",
        "fontSize": 32,
        "lineHeight": 1.2,
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 55, left: 0 }
      },
      {
        "id": "newsletter-19-email",
        "name": "Email",
        "type": "email",
        "label": "Email",
        "required": true,
        "placeholder": "Enter your email address",
        "fieldIcon": "fas fa-envelope",
        "iconPosition": "left",
        "iconColor": "#FCD34D",
        "labelVisibility": "hidden",
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 15, left: 0 }
      },
      {
        "id": "newsletter-19-submit",
        "name": "Subscribe",
        "type": "submit",
        "label": "Subscribe Now",
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 15, left: 0 }
      }
    ],

    styling: {
      colors: {
        primaryColor: "#3B82F6",
        backgroundColor: "#FFFFFF",
        backgroundImageUrl: "/images/template/modern-mesh-bg.webp",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#000000",
        inputBorderColor: "#404040",
        hoverBorderColor: "#525252",
        focusBorderColor: "#FCD34D",
        primaryTextColor: "#1F2937",
        inputTextColor: "#ffffff",
        labelTextColor: "#ffffff",
        placeholderTextColor: "#9CA3AF",
        descriptionColor: "#6B7280",
        submitTextColor: "#000000",
        submitBackgroundColor: "#FCD34D",
        selectedValueColor: "#1F2937",
        disabledBackgroundColor: "#E5E7EB",
        disabledTextColor: "#9CA3AF"
      },
      typography: {
        fontFamily: "EB Garamond",
        fontSize: 14,
        lineHeight: 20,
        letterSpacing: 0,
        headingFontSizes: { h1: 32, h2: 28, h3: 24, h4: 20 },
        headingLineHeight: 36,
        headingLetterSpacing: 0,
        labelFontSize: 14,
        labelFontWeight: 500,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 8
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "600px",
        wrapperMaxWidthUnit: "px",
        wrapperMaxHeight: "auto",
        formPadding: { top: 60, left: 40, right: 40, bottom: 60 },
        formBorderRadius: 0,
        previewShadow: {
          color: "rgba(0, 0, 0, 0.4)",
          offsetX: 0,
          offsetY: 4,
          blur: 20
        },
        globalColorScheme: {
          primaryColor: "#3B82F6",
          inputTextColor: "#ffffff",
          labelTextColor: "#ffffff",
          backgroundColor: "#FFFFFF",
          submitTextColor: "#000000",
          descriptionColor: "#6B7280",
          focusBorderColor: "#FCD34D",
          hoverBorderColor: "#525252",
          inputBorderColor: "#404040",
          primaryTextColor: "#1F2937",
          disabledTextColor: "#9CA3AF",
          backgroundImageUrl: "/images/template/modern-mesh-bg.webp",
          selectedValueColor: "#1F2937",
          backgroundImageSize: "cover",
          inputBackgroundColor: "#000000",
          placeholderTextColor: "#9CA3AF",
          backgroundImageRepeat: "no-repeat",
          submitBackgroundColor: "#FCD34D",
          backgroundImagePosition: "center",
          disabledBackgroundColor: "#E5E7EB"
        }
      }
    }
  },
  "newsletter-style-20": {
    name: "Modern Newsletter Signup",
    description: "Contemporary newsletter subscription with vibrant background and modern design",
    category: "newsletter",
    preview: "bg-gradient-to-br from-blue-400 to-purple-500",
    previewImage: "/images/template/template-style-20.webp",
    icon: "fas fa-newspaper",

    fields: [
      {
        "id": "newsletter-20-grid",
        "name": "Grid Section",
        "type": "grid",
        "width": "100%",
        "columns": {
          "column1": [],
          "column2": [
            {
              "id": "newsletter-20-heading",
              "name": "Static Content",
              "type": "static-content",
              "label": "Main Heading",
              "content": "STAY <span style=\"color:#6366F1\">CONNECTED</span>",
              "contentType": "heading1",
              "textStyle": {
                "bold": true,
                "italic": false,
                "underline": false
              },
              "textColor": "#000000",
              "backgroundColor": "transparent",
              "textAlign": "left",
              "fontSize": 31,
              "lineHeight": 1.2,
              "padding": { top: 0, right: 0, bottom: 0, left: 0 },
              "margin": { top: 0, right: 0, bottom: 15, left: 0 }
            },
            {
              "id": "newsletter-20-description",
              "name": "Static Content",
              "type": "static-content",
              "label": "Description",
              "content": "Join our community and get access to exclusive content, early updates, and special offers.",
              "contentType": "paragraph",
              "textStyle": {
                "bold": false,
                "italic": false,
                "underline": false
              },
              "textColor": "#000000",
              "backgroundColor": "transparent",
              "textAlign": "left",
              "fontSize": 14,
              "lineHeight": 1.2,
              "padding": { top: 0, right: 0, bottom: 0, left: 0 },
              "margin": { top: 0, right: 0, bottom: 15, left: 0 }
            },
            {
              "id": "newsletter-20-subtitle",
              "name": "Static Content",
              "type": "static-content",
              "label": "Subtitle",
              "content": "We send our newsletter every Friday with the week's highlights.",
              "contentType": "paragraph",
              "textStyle": {
                "bold": false,
                "italic": false,
                "underline": false
              },
              "textColor": "#000000",
              "backgroundColor": "transparent",
              "textAlign": "left",
              "fontSize": 14,
              "lineHeight": 1.2,
              "padding": { top: 0, right: 0, bottom: 0, left: 0 },
              "margin": { top: 0, right: 0, bottom: 15, left: 0 }
            },
            {
              "id": "newsletter-20-email",
              "name": "Email",
              "type": "email",
              "label": "Email",
              "required": true,
              "placeholder": "Enter email address",
              "fieldIcon": "fas fa-envelope",
              "iconPosition": "left",
              "iconColor": "#6366F1",
              "labelVisibility": "hidden",
              "padding": { top: 0, right: 0, bottom: 0, left: 0 },
              "margin": { top: 0, right: 0, bottom: 15, left: 0 }
            },
            {
              "id": "newsletter-20-submit",
              "name": "Submit",
              "type": "submit",
              "label": "Subscribe",
              "padding": { top: 0, right: 0, bottom: 0, left: 0 },
              "margin": { top: 0, right: 0, bottom: 15, left: 0 }
            }
          ]
        },
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "required": false,
        "fieldIcon": null,
        "iconColor": "#6B7280",
        "textColor": "#000000",
        "fontFamily": "Arial",
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "transparent",
        "borderWidth": 0,
        "columnCount": 2,
        "description": "",
        "placeholder": "",
        "borderRadius": 30,
        "columnWidths": "narrow-wide",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "borderWidthTop": 1,
        "columnPaddings": {
          "column1": {
            "top": 0,
            "left": 0,
            "right": 0,
            "bottom": 0
          },
          "column2": {
            "top": 50,
            "left": 30,
            "right": 30,
            "bottom": 50
          }
        },
        "dropShadowBlur": 15,
        "backgroundColor": "transparent",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "dropShadowColor": "#a3a3a3",
        "labelVisibility": "visible",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "borderRadiusRight": 0,
        "borderRadiusScope": "entire",
        "borderWidthBottom": 1,
        "columnBackgrounds": {
          "column1": {
            "backgroundColor": "transparent",
            "backgroundImageUrl": "/images/template/modern-mesh-bg.webp",
            "backgroundImageSize": "cover",
            "backgroundImageRepeat": "no-repeat",
            "backgroundImagePosition": "center"
          },
          "column2": {
            "backgroundColor": "#ffffff",
            "backgroundImageUrl": "",
            "backgroundImageSize": "cover",
            "backgroundImageRepeat": "no-repeat",
            "backgroundImagePosition": "center"
          }
        },
        "columnDropShadows": {
          "column1": {
            "dropShadowBlur": 0,
            "dropShadowColor": "transparent",
            "dropShadowOffsetX": 0,
            "dropShadowOffsetY": 0
          },
          "column2": {
            "dropShadowBlur": 0,
            "dropShadowColor": "transparent",
            "dropShadowOffsetX": 0,
            "dropShadowOffsetY": 0
          }
        },
        "dropShadowOffsetX": -2,
        "dropShadowOffsetY": 2,
        "useRichTextEditor": false,
        "backgroundImageUrl": "",
        "borderRadiusBottom": 0,
        "columnBorderRadius": {
          "column1": {
            "topLeft": 0,
            "topRight": 0,
            "bottomLeft": 0,
            "bottomRight": 0
          },
          "column2": {
            "topLeft": 0,
            "topRight": 0,
            "bottomLeft": 0,
            "bottomRight": 0
          }
        },
        "backgroundImageSize": "cover",
        "conditionalLogicMet": true,
        "backgroundImageRepeat": "no-repeat",
        "enableConditionalLogic": false,
        "backgroundImagePosition": "center"
      }
    ],

    styling: {
      colors: {
        primaryColor: "#6366F1",
        backgroundColor: "transparent",
        backgroundImageUrl: "",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#F9FAFB",
        inputBorderColor: "#D1D5DB",
        hoverBorderColor: "#9CA3AF",
        focusBorderColor: "#6366F1",
        primaryTextColor: "#1F2937",
        inputTextColor: "#1F2937",
        labelTextColor: "#1F2937",
        placeholderTextColor: "#9CA3AF",
        descriptionColor: "#6B7280",
        submitTextColor: "#FFFFFF",
        submitBackgroundColor: "#6366F1",
        selectedValueColor: "#1F2937",
        disabledBackgroundColor: "#E5E7EB",
        disabledTextColor: "#9CA3AF"
      },
      typography: {
        fontFamily: "Poppins",
        fontSize: 14,
        lineHeight: 20,
        letterSpacing: 0,
        headingFontSizes: { h1: 32, h2: 28, h3: 24, h4: 20 },
        headingLineHeight: 36,
        headingLetterSpacing: 0,
        labelFontSize: 14,
        labelFontWeight: 500,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 8
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "655px",
        wrapperMaxWidthUnit: "px",
        wrapperMaxHeight: "auto",
        formPadding: { top: 0, left: 0, right: 0, bottom: 0 },
        formBorderRadius: 0,
        previewShadow: {
          color: "transparent",
          offsetX: 0,
          offsetY: 0,
          blur: 0
        },
        globalColorScheme: {
          primaryColor: "#6366F1",
          inputTextColor: "#1F2937",
          labelTextColor: "#1F2937",
          backgroundColor: "transparent",
          submitTextColor: "#FFFFFF",
          descriptionColor: "#6B7280",
          focusBorderColor: "#6366F1",
          hoverBorderColor: "#9CA3AF",
          inputBorderColor: "#D1D5DB",
          primaryTextColor: "#1F2937",
          disabledTextColor: "#9CA3AF",
          backgroundImageUrl: "",
          selectedValueColor: "#1F2937",
          backgroundImageSize: "cover",
          inputBackgroundColor: "#F9FAFB",
          placeholderTextColor: "#9CA3AF",
          backgroundImageRepeat: "no-repeat",
          submitBackgroundColor: "#6366F1",
          backgroundImagePosition: "center",
          disabledBackgroundColor: "#E5E7EB"
        }
      }
    }
  },
  "newsletter-style-21": {
    name: "Modern Minimal Newsletter",
    description: "Ultra-modern newsletter signup with clean design, bold typography, and premium feel inspired by leading tech brands",
    category: "newsletter",
    preview: "bg-gradient-to-br from-slate-50 via-white to-blue-50",
    previewImage: "/images/template/template-style-21.webp",
    icon: "fas fa-newspaper",

    fields: [
      {
        "id": "newsletter-21-heading",
        "name": "Static Content",
        "type": "static-content",
        "label": "Main Heading",
        "content": "Join 50,000+ subscribers",
        "contentType": "heading1",
        "textStyle": {
          "bold": true,
          "italic": false,
          "underline": false
        },
        "textColor": "#0F172A",
        "backgroundColor": "transparent",
        "textAlign": "center",
        "fontSize": 40,
        "lineHeight": 1.2,
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 31, left: 0 }
      },
      {
        "id": "newsletter-21-description",
        "name": "Static Content",
        "type": "static-content",
        "label": "Description",
        "content": "Get weekly insights, exclusive content, and early access to new features. No spam, unsubscribe anytime.",
        "contentType": "paragraph",
        "textStyle": {
          "bold": false,
          "italic": false,
          "underline": false
        },
        "textColor": "#64748B",
        "backgroundColor": "transparent",
        "textAlign": "center",
        "fontSize": 16,
        "lineHeight": 1.6,
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 47, left: 0 }
      },
      {
        "id": "newsletter-21-grid",
        "name": "Email Grid",
        "type": "grid",
        "width": "100%",
        "columns": {
          "column1": [
            {
              "id": "newsletter-21-email",
              "name": "Email",
              "type": "email",
              "label": "Email",
              "required": true,
              "placeholder": "Enter your email",
              "fieldIcon": "fas fa-envelope",
              "iconPosition": "left",
              "iconColor": "#64748B",
              "labelVisibility": "hidden",
              "padding": { top: 0, right: 0, bottom: 0, left: 0 },
              "margin": { top: 0, right: 0, bottom: 0, left: 0 }
            }
          ],
          "column2": [
            {
              "id": "newsletter-21-submit",
              "name": "Subscribe",
              "type": "submit",
              "label": "Subscribe",
              "padding": { top: 0, right: 0, bottom: 0, left: 0 },
              "margin": { top: 0, right: 0, bottom: 15, left: 0 }
            }
          ]
        },
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "backgroundColor": "transparent",
        "borderColor": "transparent",
        "borderWidth": 0,
        "borderRadius": 0,
        "borderRadiusScope": "entire",
        "columnWidths": "wide-narrow",
        "columnPaddings": {
          "column1": {
            "top": 0,
            "left": 0,
            "right": 12,
            "bottom": 0
          },
          "column2": {
            "top": 0,
            "left": 0,
            "right": 0,
            "bottom": 0
          }
        },
        "columnBackgrounds": {
          "column1": {
            "backgroundColor": "transparent",
            "backgroundImageUrl": "",
            "backgroundImageSize": "cover",
            "backgroundImageRepeat": "no-repeat",
            "backgroundImagePosition": "center"
          },
          "column2": {
            "backgroundColor": "transparent",
            "backgroundImageUrl": "",
            "backgroundImageSize": "cover",
            "backgroundImageRepeat": "no-repeat",
            "backgroundImagePosition": "center"
          }
        },
        "columnDropShadows": {
          "column1": {
            "dropShadowBlur": 0,
            "dropShadowColor": "transparent",
            "dropShadowOffsetX": 0,
            "dropShadowOffsetY": 0
          },
          "column2": {
            "dropShadowBlur": 0,
            "dropShadowColor": "transparent",
            "dropShadowOffsetX": 0,
            "dropShadowOffsetY": 0
          }
        },
        "columnBorderRadius": {
          "column1": {
            "topLeft": 0,
            "topRight": 0,
            "bottomLeft": 0,
            "bottomRight": 0
          },
          "column2": {
            "topLeft": 0,
            "topRight": 0,
            "bottomLeft": 0,
            "bottomRight": 0
          }
        },
        "dropShadowColor": "transparent",
        "dropShadowOffsetX": 0,
        "dropShadowOffsetY": 0,
        "dropShadowBlur": 0
      },
      {
        "id": "newsletter-21-privacy",
        "name": "Static Content",
        "type": "static-content",
        "label": "Privacy Notice",
        "content": "We respect your privacy. Unsubscribe at any time.",
        "contentType": "paragraph",
        "textStyle": {
          "bold": false,
          "italic": false,
          "underline": false
        },
        "textColor": "#94A3B8",
        "backgroundColor": "transparent",
        "textAlign": "center",
        "fontSize": 14,
        "lineHeight": 1.2,
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 16, right: 0, bottom: 15, left: 0 }
      }
    ],

    styling: {
      colors: {
        primaryColor: "#3B82F6",
        backgroundColor: "#FFFFFF",
        backgroundImageUrl: "",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#FFFFFF",
        inputBorderColor: "#E2E8F0",
        hoverBorderColor: "#CBD5E1",
        focusBorderColor: "#3B82F6",
        primaryTextColor: "#0F172A",
        inputTextColor: "#0F172A",
        labelTextColor: "#1E293B",
        placeholderTextColor: "#94A3B8",
        descriptionColor: "#64748B",
        submitTextColor: "#FFFFFF",
        submitBackgroundColor: "#0F172A",
        selectedValueColor: "#0F172A",
        disabledBackgroundColor: "#F1F5F9",
        disabledTextColor: "#94A3B8"
      },
      typography: {
        fontFamily: "Inter",
        fontSize: 16,
        lineHeight: 24,
        letterSpacing: -0.01,
        headingFontSizes: { h1: 40, h2: 32, h3: 28, h4: 24 },
        headingLineHeight: 1.1,
        headingLetterSpacing: -0.02,
        labelFontSize: 14,
        labelFontWeight: 500,
        labelLineHeight: 20,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 8
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "520px",
        wrapperMaxWidthUnit: "px",
        wrapperMaxHeight: "auto",
        formPadding: { top: 48, left: 32, right: 32, bottom: 48 },
        formBorderRadius: 0,
        previewShadow: {
          color: "transparent",
          offsetX: 0,
          offsetY: 0,
          blur: 0
        },
        globalColorScheme: {
          primaryColor: "#3B82F6",
          inputTextColor: "#0F172A",
          labelTextColor: "#1E293B",
          backgroundColor: "#FFFFFF",
          submitTextColor: "#FFFFFF",
          descriptionColor: "#64748B",
          focusBorderColor: "#3B82F6",
          hoverBorderColor: "#CBD5E1",
          inputBorderColor: "#E2E8F0",
          primaryTextColor: "#0F172A",
          disabledTextColor: "#94A3B8",
          backgroundImageUrl: "",
          selectedValueColor: "#0F172A",
          backgroundImageSize: "cover",
          inputBackgroundColor: "#FFFFFF",
          placeholderTextColor: "#94A3B8",
          backgroundImageRepeat: "no-repeat",
          submitBackgroundColor: "#0F172A",
          backgroundImagePosition: "center",
          disabledBackgroundColor: "#F1F5F9"
        }
      }
    }
  },
  "newsletter-style-22": {
    name: "Contemporary Newsletter",
    description: "Sleek newsletter design with modern aesthetics, clean typography, and premium feel",
    category: "newsletter",
    preview: "bg-gradient-to-br from-gray-50 to-white",
    previewImage: "/images/template/template-style-22.webp",
    icon: "fas fa-newspaper",

    fields: [
      {
        "id": "newsletter-22-heading",
        "name": "Static Content",
        "type": "static-content",
        "label": "Main Heading",
        "content": "Get <span style=\"color: #06B6D4;\">insights</span> delivered weekly<br/><span style=\"display: inline-block; width: 60px; height: 4px; background: linear-gradient(90deg, #06B6D4, #0891B2); border-radius: 2px; margin-top: 12px;\"></span>",
        "contentType": "heading1",
        "textStyle": {
          "bold": true,
          "italic": false,
          "underline": false
        },
        "textColor": "#0F172A",
        "backgroundColor": "transparent",
        "textAlign": "center",
        "fontSize": 38,
        "lineHeight": 1.1,
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 27, left: 0 }
      },
      {
        "id": "newsletter-22-description",
        "name": "Static Content",
        "type": "static-content",
        "label": "Description",
        "content": "Join thousands of professionals getting the latest insights and trends.",
        "contentType": "paragraph",
        "textStyle": {
          "bold": false,
          "italic": false,
          "underline": false
        },
        "textColor": "#475569",
        "backgroundColor": "transparent",
        "textAlign": "center",
        "fontSize": 16,
        "lineHeight": 1.2,
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 51, left: 0 }
      },
      {
        "id": "newsletter-22-email",
        "name": "Email",
        "type": "email",
        "label": "Email",
        "required": true,
        "placeholder": "you@company.com",
        "fieldIcon": "fas fa-envelope",
        "iconPosition": "left",
        "iconColor": "#06B6D4",
        "labelVisibility": "hidden",
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 27, left: 0 }
      },
      {
        "id": "newsletter-22-submit",
        "name": "Subscribe",
        "type": "submit",
        "label": "Subscribe",
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 15, left: 0 }
      },
      {
        "id": "newsletter-22-privacy",
        "name": "Static Content",
        "type": "static-content",
        "label": "Privacy Notice",
        "content": "No spam. Unsubscribe anytime.",
        "contentType": "paragraph",
        "textStyle": {
          "bold": false,
          "italic": false,
          "underline": false
        },
        "textColor": "#64748B",
        "backgroundColor": "transparent",
        "textAlign": "center",
        "fontSize": 13,
        "lineHeight": 1.4,
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 12, right: 0, bottom: 15, left: 0 }
      }
    ],

    styling: {
      colors: {
        primaryColor: "#06B6D4",
        backgroundColor: "#FFFFFF",
        backgroundImageUrl: "",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#F0FDFA",
        inputBorderColor: "#CCFBF1",
        hoverBorderColor: "#99F6E4",
        focusBorderColor: "#06B6D4",
        primaryTextColor: "#0F172A",
        inputTextColor: "#0F172A",
        labelTextColor: "#1E293B",
        placeholderTextColor: "#94A3B8",
        descriptionColor: "#475569",
        submitTextColor: "#FFFFFF",
        submitBackgroundColor: "#06B6D4",
        selectedValueColor: "#111827",
        disabledBackgroundColor: "#F3F4F6",
        disabledTextColor: "#9CA3AF"
      },
      typography: {
        fontFamily: "Poppins",
        fontSize: 15,
        lineHeight: 22,
        letterSpacing: 0,
        headingFontSizes: { h1: 38, h2: 32, h3: 28, h4: 24 },
        headingLineHeight: 1.1,
        headingLetterSpacing: 0,
        labelFontSize: 14,
        labelFontWeight: 500,
        labelLineHeight: 20,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 10
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "480px",
        wrapperMaxWidthUnit: "px",
        wrapperMaxHeight: "auto",
        formPadding: { top: 56, left: 40, right: 40, bottom: 56 },
        formBorderRadius: 12,
        previewShadow: {
          color: "rgba(0, 0, 0, 0.08)",
          offsetX: 0,
          offsetY: 4,
          blur: 16
        },
        globalColorScheme: {
          primaryColor: "#06B6D4",
          inputTextColor: "#0F172A",
          labelTextColor: "#1E293B",
          backgroundColor: "#FFFFFF",
          submitTextColor: "#FFFFFF",
          descriptionColor: "#475569",
          focusBorderColor: "#06B6D4",
          hoverBorderColor: "#99F6E4",
          inputBorderColor: "#CCFBF1",
          primaryTextColor: "#0F172A",
          disabledTextColor: "#94A3B8",
          backgroundImageUrl: "",
          selectedValueColor: "#0F172A",
          backgroundImageSize: "cover",
          inputBackgroundColor: "#F0FDFA",
          placeholderTextColor: "#94A3B8",
          backgroundImageRepeat: "no-repeat",
          submitBackgroundColor: "#06B6D4",
          backgroundImagePosition: "center",
          disabledBackgroundColor: "#F3F4F6"
        }
      }
    }
  },
  "newsletter-style-23": {
    name: "Bold Newsletter",
    description: "Striking newsletter design with bold typography, vibrant colors, and dynamic layout",
    category: "newsletter",
    preview: "bg-gradient-to-br from-orange-100 to-red-100",
    previewImage: "/images/template/template-style-23.webp",
    icon: "fas fa-newspaper",

    fields: [
      {
        "id": "newsletter-23-grid",
        "name": "Newsletter Grid",
        "type": "grid",
        "width": "100%",
        "columnCount": 2,
        "columns": {
          "column1": [
            {
              "id": "newsletter-23-heading",
              "name": "Static Content",
              "type": "static-content",
              "label": "Main Heading",
              "content": "Don't Miss Out",
              "contentType": "heading1",
              "textStyle": {
                "bold": true,
                "italic": false,
                "underline": false
              },
              "textColor": "#FFFFFF",
              "backgroundColor": "transparent",
              "textAlign": "left",
              "fontSize": 44,
              "lineHeight": 1.1,
              "padding": { top: 0, right: 0, bottom: 0, left: 0 },
              "margin": { top: 0, right: 0, bottom: 20, left: 0 }
            },
            {
              "id": "newsletter-23-description",
              "name": "Static Content",
              "type": "static-content",
              "label": "Description",
              "content": "Get the latest updates, exclusive content, and special offers delivered to your inbox every week.",
              "contentType": "paragraph",
              "textStyle": {
                "bold": false,
                "italic": false,
                "underline": false
              },
              "textColor": "#FED7AA",
              "backgroundColor": "transparent",
              "textAlign": "left",
              "fontSize": 16,
              "lineHeight": 1.6,
              "padding": { top: 0, right: 0, bottom: 0, left: 0 },
              "margin": { top: 0, right: 0, bottom: 0, left: 0 }
            }
          ],
          "column2": [
            {
              "id": "newsletter-23-email",
              "name": "Email",
              "type": "email",
              "label": "Email",
              "required": true,
              "placeholder": "your@email.com",
              "fieldIcon": "fas fa-envelope",
              "iconPosition": "left",
              "iconColor": "#F97316",
              "labelVisibility": "hidden",
              "padding": { top: 0, right: 0, bottom: 0, left: 0 },
              "margin": { top: 0, right: 0, bottom: 31, left: 0 }
            },
            {
              "id": "newsletter-23-submit",
              "name": "Subscribe",
              "type": "submit",
              "label": "Join Now",
              "padding": { top: 0, right: 0, bottom: 0, left: 0 },
              "margin": { top: 0, right: 0, bottom: 15, left: 0 }
            },
            {
              "id": "newsletter-23-privacy",
              "name": "Static Content",
              "type": "static-content",
              "label": "Privacy Notice",
              "content": "Unsubscribe anytime",
              "contentType": "paragraph",
              "textStyle": {
                "bold": false,
                "italic": false,
                "underline": false
              },
              "textColor": "#9CA3AF",
              "backgroundColor": "transparent",
              "textAlign": "left",
              "fontSize": 12,
              "lineHeight": 1.4,
              "padding": { top: 0, right: 0, bottom: 0, left: 0 },
              "margin": { top: 12, right: 0, bottom: 0, left: 0 }
            }
          ]
        },
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "backgroundColor": "transparent",
        "borderColor": "transparent",
        "borderWidth": 0,
        "borderRadius": 0,
        "borderRadiusScope": "entire",
        "columnWidths": "equal",
        "columnPaddings": {
          "column1": {
            "top": 60,
            "left": 40,
            "right": 30,
            "bottom": 60
          },
          "column2": {
            "top": 100,
            "left": 30,
            "right": 40,
            "bottom": 60
          }
        },
        "columnBackgrounds": {
          "column1": {
            "backgroundColor": "#F97316",
            "backgroundImageUrl": "",
            "backgroundImageSize": "cover",
            "backgroundImageRepeat": "no-repeat",
            "backgroundImagePosition": "center"
          },
          "column2": {
            "backgroundColor": "#FFFFFF",
            "backgroundImageUrl": "",
            "backgroundImageSize": "cover",
            "backgroundImageRepeat": "no-repeat",
            "backgroundImagePosition": "center"
          }
        },
        "columnDropShadows": {
          "column1": {
            "dropShadowBlur": 0,
            "dropShadowColor": "transparent",
            "dropShadowOffsetX": 0,
            "dropShadowOffsetY": 0
          },
          "column2": {
            "dropShadowBlur": 12,
            "dropShadowColor": "rgba(0, 0, 0, 0.15)",
            "dropShadowOffsetX": 0,
            "dropShadowOffsetY": 4
          }
        },
        "columnBorderRadius": {
          "column1": {
            "topLeft": 16,
            "topRight": 0,
            "bottomLeft": 16,
            "bottomRight": 0
          },
          "column2": {
            "topLeft": 0,
            "topRight": 16,
            "bottomLeft": 0,
            "bottomRight": 16
          }
        },
        "dropShadowColor": "transparent",
        "dropShadowOffsetX": 0,
        "dropShadowOffsetY": 0,
        "dropShadowBlur": 0
      }
    ],

    styling: {
      colors: {
        primaryColor: "#F97316",
        backgroundColor: "#FFFFFF",
        backgroundImageUrl: "",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#FFFFFF",
        inputBorderColor: "#E5E7EB",
        hoverBorderColor: "#FED7AA",
        focusBorderColor: "#F97316",
        primaryTextColor: "#FFFFFF",
        inputTextColor: "#1F2937",
        labelTextColor: "#1F2937",
        placeholderTextColor: "#9CA3AF",
        descriptionColor: "#FED7AA",
        submitTextColor: "#FFFFFF",
        submitBackgroundColor: "#F97316",
        selectedValueColor: "#1F2937",
        disabledBackgroundColor: "#F3F4F6",
        disabledTextColor: "#9CA3AF"
      },
      typography: {
        fontFamily: "Roboto",
        fontSize: 15,
        lineHeight: 22,
        letterSpacing: 0,
        headingFontSizes: { h1: 44, h2: 36, h3: 30, h4: 24 },
        headingLineHeight: 1.1,
        headingLetterSpacing: 0,
        labelFontSize: 14,
        labelFontWeight: 500,
        labelLineHeight: 20,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 8
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "600px",
        wrapperMaxWidthUnit: "px",
        wrapperMaxHeight: "auto",
        formPadding: { top: 0, left: 0, right: 0, bottom: 0 },
        formBorderRadius: 16,
        previewShadow: {
          color: "rgba(0, 0, 0, 0.1)",
          offsetX: 0,
          offsetY: 8,
          blur: 24
        },
        globalColorScheme: {
          primaryColor: "#F97316",
          inputTextColor: "#1F2937",
          labelTextColor: "#1F2937",
          backgroundColor: "#FFFFFF",
          submitTextColor: "#FFFFFF",
          descriptionColor: "#FED7AA",
          focusBorderColor: "#F97316",
          hoverBorderColor: "#FED7AA",
          inputBorderColor: "#E5E7EB",
          primaryTextColor: "#FFFFFF",
          disabledTextColor: "#9CA3AF",
          backgroundImageUrl: "",
          selectedValueColor: "#1F2937",
          backgroundImageSize: "cover",
          inputBackgroundColor: "#FFFFFF",
          placeholderTextColor: "#9CA3AF",
          backgroundImageRepeat: "no-repeat",
          submitBackgroundColor: "#F97316",
          backgroundImagePosition: "center",
          disabledBackgroundColor: "#F3F4F6"
        }
      }
    }
  },
  "wholesale-style-1": {
    name: "Professional Wholesale Order Form",
    description: "Comprehensive B2B wholesale form with business information, order details, and professional design",
    category: "wholesale",
    preview: "bg-gradient-to-br from-blue-50 to-indigo-50",
    previewImage: "/images/template/template-style-24.webp",
    icon: "fas fa-building",

    fields: [
      {
        "id": "wholesale-1-header-image",
        "name": "Header Image",
        "type": "image",
        "width": "100%",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 35
        },
        "imageUrl": "/images/template/modern-mesh-bg.webp",
        "required": false,
        "fieldIcon": "none",
        "iconColor": "#6B7280",
        "imageSize": "full",
        "textColor": "#000000",
        "fontFamily": "Arial",
        "logicMatch": "all",
        "visibility": "visible",
        "borderColor": "#000000",
        "description": "",
        "placeholder": "",
        "cssClassName": "",
        "defaultValue": "",
        "iconPosition": "left",
        "imageAltText": "Business header",
        "imageCaption": "",
        "imageMaxWidth": 400,
        "borderWidthTop": 1,
        "imageAlignment": "center",
        "imageBoxShadow": "none",
        "imageMaxHeight": 400,
        "backgroundColor": "#ffffff",
        "borderRadiusTop": 0,
        "borderWidthLeft": 1,
        "labelVisibility": "hidden",
        "logicConditions": [],
        "borderRadiusLeft": 0,
        "borderWidthRight": 1,
        "imageBorderColor": "transparent",
        "imageBorderWidth": 0,
        "borderRadiusRight": 0,
        "borderWidthBottom": 1,
        "imageBorderRadius": 0,
        "useRichTextEditor": false,
        "borderRadiusBottom": 0,
        "conditionalLogicMet": true,
        "noMarginForOuterDiv": true,
        "imageBackgroundColor": "transparent",
        "backgroundImageHeight": 200,
        "enableBackgroundHeight": true,
        "enableConditionalLogic": false,
        "imageBorderRadiusTopLeft": 0,
        "imageBorderRadiusTopRight": 0,
        "imageBorderRadiusBottomLeft": 0,
        "imageBorderRadiusBottomRight": 0
      },
      {
        "id": "wholesale-1-heading",
        "name": "Static Content",
        "type": "static-content",
        "label": "Main Heading",
        "content": "Wholesale Order Request",
        "contentType": "heading1",
        "textStyle": {
          "bold": true,
          "italic": false,
          "underline": false
        },
        "textColor": "#1E293B",
        "backgroundColor": "transparent",
        "textAlign": "left",
        "fontSize": 32,
        "lineHeight": 1.3,
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 8, left: 0 }
      },
      {
        "id": "wholesale-1-description",
        "name": "Static Content",
        "type": "static-content",
        "label": "Description",
        "content": "Please fill out the form below to request wholesale pricing and place your order.",
        "contentType": "paragraph",
        "textStyle": {
          "bold": false,
          "italic": false,
          "underline": false
        },
        "textColor": "#64748B",
        "backgroundColor": "transparent",
        "textAlign": "left",
        "fontSize": 15,
        "lineHeight": 1.6,
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 32, left: 0 }
      },
      {
        "id": "wholesale-1-company",
        "name": "Company Name",
        "type": "text",
        "label": "Company Name",
        "required": true,
        "placeholder": "Enter your company name",
        "fieldIcon": "fas fa-building",
        "iconPosition": "left",
        "iconColor": "#2563EB",
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 35, left: 0 }
      },
      {
        "id": "wholesale-1-contact",
        "name": "Contact Person",
        "type": "text",
        "label": "Contact Person Name",
        "required": true,
        "placeholder": "Full name",
        "fieldIcon": "fas fa-user",
        "iconPosition": "left",
        "iconColor": "#2563EB",
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 35, left: 0 }
      },
      {
        "id": "wholesale-1-email",
        "name": "Email Address",
        "type": "email",
        "label": "Email Address",
        "required": true,
        "placeholder": "business@company.com",
        "fieldIcon": "fas fa-envelope",
        "iconPosition": "left",
        "iconColor": "#2563EB",
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 35, left: 0 }
      },
      {
        "id": "wholesale-1-phone",
        "name": "Phone Number",
        "type": "tel",
        "label": "Phone Number",
        "required": true,
        "placeholder": "+1 (555) 123-4567",
        "fieldIcon": "fas fa-phone",
        "iconPosition": "left",
        "iconColor": "#2563EB",
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 35, left: 0 }
      },
      {
        "id": "wholesale-1-address",
        "name": "Business Address",
        "type": "address",
        "label": "Business Address",
        "required": true,
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 35, left: 0 }
      },
      {
        "id": "wholesale-1-taxid",
        "name": "Tax ID / EIN",
        "type": "text",
        "label": "Tax ID / EIN (Optional)",
        "required": false,
        "placeholder": "Enter your tax ID or EIN",
        "fieldIcon": "fas fa-file-invoice",
        "iconPosition": "left",
        "iconColor": "#2563EB",
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 35, left: 0 }
      },
      {
        "id": "wholesale-1-order",
        "name": "Order Details",
        "type": "textarea",
        "label": "Order Details / Product Information",
        "required": true,
        "placeholder": "Please describe the products you're interested in, quantities, and any special requirements...",
        "fieldIcon": "fas fa-shopping-cart",
        "iconPosition": "left",
        "iconColor": "#2563EB",
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 35, left: 0 }
      },
      {
        "id": "wholesale-1-terms",
        "name": "Terms and Conditions",
        "type": "checkbox",
        "label": "I agree to the Terms and Conditions",
        "required": true,
        "options": [
          {
            "label": "I agree to the wholesale terms and conditions",
            "value": "agree"
          }
        ],
        "defaultValue": [],
        "checkboxRowColumns": "1",
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 39, left: 0 }
      },
      {
        "id": "wholesale-1-submit",
        "name": "Submit Order",
        "type": "submit",
        "label": "Submit Order Request",
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 15, left: 0 }
      }
    ],

    styling: {
      colors: {
        primaryColor: "#2563EB",
        backgroundColor: "#FFFFFF",
        backgroundImageUrl: "",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#FFFFFF",
        inputBorderColor: "#E2E8F0",
        hoverBorderColor: "#CBD5E1",
        focusBorderColor: "#2563EB",
        primaryTextColor: "#1E293B",
        inputTextColor: "#1E293B",
        labelTextColor: "#1E293B",
        placeholderTextColor: "#94A3B8",
        descriptionColor: "#64748B",
        submitTextColor: "#FFFFFF",
        submitBackgroundColor: "#2563EB",
        selectedValueColor: "#1E293B",
        disabledBackgroundColor: "#F1F5F9",
        disabledTextColor: "#94A3B8",
        checkboxSelectedColor: "#2563EB",
        checkboxUnselectedColor: "#E2E8F0"
      },
      typography: {
        fontFamily: "Inter",
        fontSize: 15,
        lineHeight: 22,
        letterSpacing: 0,
        headingFontSizes: { h1: 32, h2: 28, h3: 24, h4: 20 },
        headingLineHeight: 1.3,
        headingLetterSpacing: 0,
        labelFontSize: 14,
        labelFontWeight: 600,
        labelLineHeight: 20,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 8
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "700px",
        wrapperMaxWidthUnit: "px",
        wrapperMaxHeight: "auto",
        formPadding: { top: 48, left: 48, right: 48, bottom: 48 },
        formBorderRadius: 12,
        previewShadow: {
          color: "rgba(0, 0, 0, 0.1)",
          offsetX: 0,
          offsetY: 4,
          blur: 16
        },
        globalColorScheme: {
          primaryColor: "#2563EB",
          inputTextColor: "#1E293B",
          labelTextColor: "#1E293B",
          backgroundColor: "#FFFFFF",
          submitTextColor: "#FFFFFF",
          descriptionColor: "#64748B",
          focusBorderColor: "#2563EB",
          hoverBorderColor: "#CBD5E1",
          inputBorderColor: "#E2E8F0",
          primaryTextColor: "#1E293B",
          disabledTextColor: "#94A3B8",
          backgroundImageUrl: "",
          selectedValueColor: "#1E293B",
          backgroundImageSize: "cover",
          inputBackgroundColor: "#FFFFFF",
          placeholderTextColor: "#94A3B8",
          backgroundImageRepeat: "no-repeat",
          submitBackgroundColor: "#2563EB",
          backgroundImagePosition: "center",
          disabledBackgroundColor: "#F1F5F9"
        }
      }
    }
  },
  "wholesale-style-2": {
    name: "Premium Wholesale Application",
    description: "Elegant wholesale form with modern two-column design, beautiful background, and professional layout",
    category: "wholesale",
    preview: "bg-gradient-to-br from-orange-100 via-amber-50 to-yellow-100",
    previewImage: "/images/template/template-style-25.webp",
    icon: "fas fa-handshake",

    fields: [
      {
        "type": "grid",
        "width": "100%",
        "columnCount": 2,
        "columnWidths": "narrow-wide",
        "columns": {
          "column1": [
            {
              "type": "static-content",
              "content": "Wholesale Partnership",
              "contentType": "heading1",
              "textStyle": {
                "bold": true,
                "italic": false,
                "underline": false
              },
              "textColor": "#FFFFFF",
              "backgroundColor": "transparent",
              "textAlign": "center",
              "fontSize": 40,
              "lineHeight": 1.2,
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 100,
                "left": 0,
                "right": 0,
                "bottom": 20
              }
            },
            {
              "type": "static-content",
              "content": "Join our wholesale program for exclusive rates for your business. Get access to premium products and dedicated support.",
              "contentType": "paragraph",
              "textStyle": {
                "bold": false,
                "italic": false,
                "underline": false
              },
              "textColor": "#FEF3C7",
              "backgroundColor": "transparent",
              "textAlign": "center",
              "fontSize": 16,
              "lineHeight": 1.6,
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 40
              }
            },
            {
              "type": "static-content",
              "content": "Exclusive wholesale pricing",
              "contentType": "list-item",
              "textStyle": {
                "bold": false,
                "italic": false,
                "underline": false
              },
              "textColor": "#FFFFFF",
              "backgroundColor": "transparent",
              "textAlign": "left",
              "fontSize": 16,
              "lineHeight": 1.2,
              "listIcon": "fas fa-check-circle",
              "listIconColor": "#FCD34D",
              "listIconPosition": "left",
              "listIconSize": 18,
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 12
              }
            },
            {
              "type": "static-content",
              "content": "Priority customer support",
              "contentType": "list-item",
              "textStyle": {
                "bold": false,
                "italic": false,
                "underline": false
              },
              "textColor": "#FFFFFF",
              "backgroundColor": "transparent",
              "textAlign": "left",
              "fontSize": 16,
              "lineHeight": 1.2,
              "listIcon": "fas fa-check-circle",
              "listIconColor": "#FCD34D",
              "listIconPosition": "left",
              "listIconSize": 18,
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 12
              }
            },
            {
              "type": "static-content",
              "content": "Flexible payment terms",
              "contentType": "list-item",
              "textStyle": {
                "bold": false,
                "italic": false,
                "underline": false
              },
              "textColor": "#FFFFFF",
              "backgroundColor": "transparent",
              "textAlign": "left",
              "fontSize": 16,
              "lineHeight": 1.2,
              "listIcon": "fas fa-check-circle",
              "listIconColor": "#FCD34D",
              "listIconPosition": "left",
              "listIconSize": 18,
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              }
            }
          ],
          "column2": [
            {
              "type": "static-content",
              "content": "Wholesale Application",
              "contentType": "heading1",
              "textStyle": {
                "bold": true,
                "italic": false,
                "underline": false
              },
              "textColor": "#0F172A",
              "backgroundColor": "transparent",
              "textAlign": "left",
              "fontSize": 32,
              "lineHeight": 1.3,
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 8
              }
            },
            {
              "type": "static-content",
              "content": "Fill in your business details to apply for wholesale pricing",
              "contentType": "paragraph",
              "textStyle": {
                "bold": false,
                "italic": false,
                "underline": false
              },
              "textColor": "#64748B",
              "backgroundColor": "transparent",
              "textAlign": "left",
              "fontSize": 15,
              "lineHeight": 1.2,
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 35
              }
            },
            {
              "type": "text",
              "name": "Company Name",
              "label": "Company Name",
              "required": true,
              "placeholder": "Your company name",
              "fieldIcon": "fas fa-building",
              "iconPosition": "left",
              "iconColor": "#F97316",
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 20
              },
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              }
            },
            {
              "type": "url",
              "name": "Website URL",
              "label": "Company Website",
              "required": false,
              "placeholder": "https://www.example.com",
              "fieldIcon": "fas fa-globe",
              "iconPosition": "left",
              "iconColor": "#F97316",
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 20
              },
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              }
            },
            {
              "type": "select",
              "name": "Business Type",
              "label": "Business Type",
              "required": true,
              "options": [
                { "label": "Retailer", "value": "retailer" },
                { "label": "Distributor", "value": "distributor" },
                { "label": "Reseller", "value": "reseller" },
                { "label": "Other", "value": "other" }
              ],
              "fieldIcon": "fas fa-briefcase",
              "iconPosition": "left",
              "iconColor": "#F97316",
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 20
              },
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              }
            },
            {
              "type": "name",
              "name": "Contact Person",
              "label": "Primary Contact",
              "required": true,
              "fieldIcon": "fas fa-user",
              "iconPosition": "left",
              "iconColor": "#F97316",
              "subfields": {
                "prefix": { "isVisible": false, "label": "Prefix", "defaultLabel": "Prefix" },
                "first": { "isVisible": true, "label": "First Name", "defaultLabel": "First Name" },
                "middle": { "isVisible": false, "label": "Middle", "defaultLabel": "Middle" },
                "last": { "isVisible": true, "label": "Last Name", "defaultLabel": "Last Name" },
                "suffix": { "isVisible": false, "label": "Suffix", "defaultLabel": "Suffix" }
              },
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 20
              },
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              }
            },
            {
              "type": "email",
              "name": "Email Address",
              "label": "Email Address",
              "required": true,
              "placeholder": "contact@company.com",
              "fieldIcon": "fas fa-envelope",
              "iconPosition": "left",
              "iconColor": "#F97316",
              "description": "We'll use this email to contact you about your application",
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 20
              },
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              }
            },
            {
              "type": "tel",
              "name": "Phone Number",
              "label": "Phone Number",
              "required": true,
              "placeholder": "+1 (555) 123-4567",
              "fieldIcon": "fas fa-phone-alt",
              "iconPosition": "left",
              "iconColor": "#F97316",
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 20
              },
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              }
            },
            {
              "type": "textarea",
              "name": "Product Interest",
              "label": "Products of Interest",
              "required": true,
              "placeholder": "Describe the products you're interested in, estimated quantities, and any specific requirements...",
              "fieldIcon": "fas fa-boxes",
              "iconPosition": "left",
              "iconColor": "#F97316",
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 20
              },
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              }
            },
            {
              "type": "checkbox",
              "name": "Terms and Conditions",
              "label": "I agree to the wholesale terms and conditions and understand this is a business application",
              "required": true,
              "options": [
                {
                  "label": "I agree to the wholesale terms and conditions and understand this is a business application",
                  "value": "agree"
                }
              ],
              "defaultValue": [],
              "checkboxRowColumns": "1",
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 30
              },
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              }
            },
            {
              "type": "submit",
              "name": "Submit Application",
              "label": "Submit Application",
              "fieldBorderRadius": 8,
              "padding": { top: 0, right: 0, bottom: 0, left: 0 },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 15
              }
            }
          ]
        },
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "backgroundColor": "transparent",
        "borderColor": "transparent",
        "borderWidth": 0,
        "borderRadius": 0,
        "borderRadiusScope": "entire",
        "columnWidths": "narrow-wide",
        "columnPaddings": {
          "column1": {
            "top": 40,
            "left": 20,
            "right": 20,
            "bottom": 40
          },
          "column2": {
            "top": 50,
            "left": 50,
            "right": 50,
            "bottom": 50
          }
        },
        "columnBackgrounds": {
          "column1": {
            "backgroundColor": "#EA580C",
            "backgroundImageUrl": "/images/template/modern-mesh-bg.webp",
            "backgroundImageSize": "cover",
            "backgroundImagePosition": "center",
            "backgroundImageRepeat": "no-repeat"
          },
          "column2": {
            "backgroundColor": "#FFFFFF",
            "backgroundImageUrl": "",
            "backgroundImageSize": "cover",
            "backgroundImagePosition": "center",
            "backgroundImageRepeat": "no-repeat"
          }
        },
        "columnDropShadows": {
          "column1": {
            "dropShadowColor": "transparent",
            "dropShadowOffsetX": 0,
            "dropShadowOffsetY": 0,
            "dropShadowBlur": 0
          },
          "column2": {
            "dropShadowColor": "rgba(0, 0, 0, 0.1)",
            "dropShadowOffsetX": 0,
            "dropShadowOffsetY": 8,
            "dropShadowBlur": 24
          }
        },
        "columnBorderRadius": {
          "column1": {
            "topLeft": 16,
            "topRight": 0,
            "bottomLeft": 16,
            "bottomRight": 0
          },
          "column2": {
            "topLeft": 0,
            "topRight": 16,
            "bottomLeft": 0,
            "bottomRight": 16
          }
        },
        "dropShadowColor": "transparent",
        "dropShadowOffsetX": 0,
        "dropShadowOffsetY": 0,
        "dropShadowBlur": 0
      }
    ],

    styling: {
      colors: {
        primaryColor: "#F97316",
        backgroundColor: "#FFFFFF",
        backgroundImageUrl: "",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#FFFFFF",
        inputBorderColor: "#E2E8F0",
        hoverBorderColor: "#CBD5E1",
        focusBorderColor: "#F97316",
        primaryTextColor: "#0F172A",
        inputTextColor: "#0F172A",
        labelTextColor: "#1E293B",
        placeholderTextColor: "#94A3B8",
        descriptionColor: "#64748B",
        submitTextColor: "#FFFFFF",
        submitBackgroundColor: "#F97316",
        selectedValueColor: "#0F172A",
        disabledBackgroundColor: "#F1F5F9",
        disabledTextColor: "#94A3B8",
        checkboxSelectedColor: "#F97316",
        checkboxUnselectedColor: "#E2E8F0"
      },
      typography: {
        fontFamily: "Raleway",
        fontSize: 15,
        lineHeight: 22,
        letterSpacing: 0,
        headingFontSizes: { h1: 32, h2: 28, h3: 24, h4: 20 },
        headingLineHeight: 36,
        headingLetterSpacing: 0,
        labelFontSize: 14,
        labelFontWeight: 600,
        labelLineHeight: 20,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 8
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "900px",
        wrapperMaxWidthUnit: "px",
        wrapperMaxHeight: "auto",
        formPadding: { top: 0, left: 0, right: 0, bottom: 0 },
        formBorderRadius: 16,
        previewShadow: {
          color: "rgba(0, 0, 0, 0.1)",
          offsetX: 0,
          offsetY: 8,
          blur: 24
        }
      }
    }
  },
  "wholesale-style-3": {
    name: "Simple Wholesale Form",
    description: "Clean single-column wholesale inquiry—indigo color scheme for B2B",
    category: "wholesale",
    preview: "bg-white",
    previewImage: "/images/template/template-style-40.webp",
    icon: "fas fa-boxes",

    fields: [
      {
        type: "static-content",
        label: "Heading",
        content: "Wholesale Inquiry",
        contentType: "heading1",
        textStyle: { bold: true, italic: false, underline: false },
        textColor: "#3730A3",
        backgroundColor: "transparent",
        textAlign: "left",
        fontSize: 28,
        lineHeight: 1.3,
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        margin: { top: 0, right: 0, bottom: 8, left: 0 }
      },
      {
        type: "static-content",
        label: "Subtitle",
        content: "Tell us about your business and we'll get back to you with pricing.",
        contentType: "paragraph",
        textStyle: { bold: false, italic: false, underline: false },
        textColor: "#525252",
        backgroundColor: "transparent",
        textAlign: "left",
        fontSize: 15,
        lineHeight: 1.5,
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        margin: { top: 0, right: 0, bottom: 28, left: 0 }
      },
      {
        type: "text",
        name: "Company Name",
        label: "Company Name",
        required: true,
        placeholder: "Your company name",
        fieldIcon: "fas fa-building",
        iconPosition: "left",
        iconColor: "#4F46E5",
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        margin: { top: 0, right: 0, bottom: 20, left: 0 }
      },
      {
        type: "text",
        name: "Contact Person",
        label: "Contact Person",
        required: true,
        placeholder: "Full name",
        fieldIcon: "fas fa-user",
        iconPosition: "left",
        iconColor: "#4F46E5",
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        margin: { top: 0, right: 0, bottom: 20, left: 0 }
      },
      {
        type: "email",
        name: "Email",
        label: "Email",
        required: true,
        placeholder: "business@company.com",
        fieldIcon: "fas fa-envelope",
        iconPosition: "left",
        iconColor: "#4F46E5",
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        margin: { top: 0, right: 0, bottom: 20, left: 0 }
      },
      {
        type: "tel",
        name: "Phone",
        label: "Phone",
        required: true,
        placeholder: "+1 (555) 123-4567",
        fieldIcon: "fas fa-phone",
        iconPosition: "left",
        iconColor: "#4F46E5",
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        margin: { top: 0, right: 0, bottom: 20, left: 0 }
      },
      {
        type: "textarea",
        name: "Order Details",
        label: "What are you interested in?",
        required: false,
        placeholder: "Products, quantities, or any questions...",
        fieldIcon: "fas fa-boxes",
        iconPosition: "left",
        iconColor: "#4F46E5",
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        margin: { top: 0, right: 0, bottom: 24, left: 0 },
        textareaHeight: 100
      },
      {
        type: "submit",
        name: "Submit",
        label: "Submit inquiry",
        fieldIcon: "none",
        iconPosition: "left",
        iconColor: "#4F46E5",
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        margin: { top: 0, right: 0, bottom: 0, left: 0 }
      }
    ],

    styling: {
      colors: {
        primaryColor: "#4F46E5",
        backgroundColor: "#FFFFFF",
        backgroundImageUrl: "",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#FFFFFF",
        inputBorderColor: "#E5E7EB",
        hoverBorderColor: "#A5B4FC",
        focusBorderColor: "#4F46E5",
        primaryTextColor: "#3730A3",
        inputTextColor: "#1F2937",
        labelTextColor: "#1F2937",
        placeholderTextColor: "#6B7280",
        descriptionColor: "#525252",
        submitTextColor: "#FFFFFF",
        submitBackgroundColor: "#4F46E5",
        selectedValueColor: "#1F2937",
        disabledBackgroundColor: "#F3F4F6",
        disabledTextColor: "#9CA3AF"
      },
      typography: {
        fontFamily: "Plus Jakarta Sans",
        fontSize: 15,
        lineHeight: 22,
        letterSpacing: 0,
        headingFontSizes: { h1: 28, h2: 24, h3: 20, h4: 18 },
        headingLineHeight: 34,
        headingLetterSpacing: 0,
        labelFontSize: 14,
        labelFontWeight: 500,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 6
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "600px",
        wrapperMaxWidthUnit: "px",
        wrapperMaxHeight: "auto",
        formPadding: { top: 40, left: 40, right: 40, bottom: 40 },
        formBorderRadius: 0,
        previewShadow: {
          color: "rgba(0,0,0,0.06)",
          offsetX: 0,
          offsetY: 1,
          blur: 3
        }
      }
    }
  },
  "warranty-style-1": {
    name: "Product Warranty Registration",
    description: "Professional warranty registration form with elegant background image and clean design",
    category: "warranty",
    preview: "bg-gradient-to-br from-blue-100 to-indigo-100",
    previewImage: "/images/template/template-style-26.webp",
    icon: "fas fa-shield-alt",

    fields: [
      {
        "id": "warranty-1-header",
        "name": "Static Content",
        "type": "static-content",
        "label": "Header Section",
        "content": "Product Warranty Registration",
        "contentType": "heading1",
        "textStyle": {
          "bold": true,
          "italic": false,
          "underline": false
        },
        "textColor": "#1F2937",
        "backgroundColor": "transparent",
        "textAlign": "center",
        "fontSize": 42,
        "lineHeight": 1.2,
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 12, left: 0 }
      },
      {
        "id": "warranty-1-subheader",
        "name": "Static Content",
        "type": "static-content",
        "label": "Subheader",
        "content": "Register your product to activate your warranty and receive product support",
        "contentType": "paragraph",
        "textStyle": {
          "bold": false,
          "italic": false,
          "underline": false
        },
        "textColor": "#6B7280",
        "backgroundColor": "transparent",
        "textAlign": "center",
        "fontSize": 16,
        "lineHeight": 1.6,
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 40, left: 0 }
      },
      {
        "id": "warranty-1-product-name",
        "name": "Product Name",
        "type": "text",
        "label": "Product Name / Model",
        "required": true,
        "placeholder": "Enter product name or model number",
        "fieldIcon": "fas fa-box",
        "iconPosition": "left",
        "iconColor": "#000000",
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 20, left: 0 }
      },
      {
        "id": "warranty-1-serial",
        "name": "Serial Number",
        "type": "text",
        "label": "Serial Number",
        "required": true,
        "placeholder": "Enter product serial number",
        "fieldIcon": "fas fa-barcode",
        "iconPosition": "left",
        "iconColor": "#000000",
        "description": "Found on the product label or packaging",
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 20, left: 0 }
      },
      {
        "id": "warranty-1-purchase-date",
        "name": "Purchase Date",
        "type": "date",
        "label": "Purchase Date",
        "required": true,
        "fieldIcon": "fas fa-calendar-alt",
        "iconPosition": "left",
        "iconColor": "#000000",
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 20, left: 0 }
      },
      {
        "id": "warranty-1-purchase-location",
        "name": "Purchase Location",
        "type": "text",
        "label": "Where did you purchase this product?",
        "required": false,
        "placeholder": "Store name or website",
        "fieldIcon": "fas fa-store",
        "iconPosition": "left",
        "iconColor": "#000000",
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 20, left: 0 }
      },
      {
        "id": "warranty-1-customer-name",
        "name": "Customer Name",
        "type": "name",
        "label": "Your Name",
        "required": true,
        "fieldIcon": "fas fa-user",
        "iconPosition": "left",
        "iconColor": "#000000",
        "subfields": {
          "prefix": { "isVisible": false, "label": "Prefix", "defaultLabel": "Prefix" },
          "first": { "isVisible": true, "label": "First Name", "defaultLabel": "First Name" },
          "middle": { "isVisible": false, "label": "Middle", "defaultLabel": "Middle" },
          "last": { "isVisible": true, "label": "Last Name", "defaultLabel": "Last Name" },
          "suffix": { "isVisible": false, "label": "Suffix", "defaultLabel": "Suffix" }
        },
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 20, left: 0 }
      },
      {
        "id": "warranty-1-email",
        "name": "Email Address",
        "type": "email",
        "label": "Email Address",
        "required": true,
        "placeholder": "your.email@example.com",
        "fieldIcon": "fas fa-envelope",
        "iconPosition": "left",
        "iconColor": "#000000",
        "description": "We'll send warranty confirmation to this email",
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 20, left: 0 }
      },
      {
        "id": "warranty-1-phone",
        "name": "Phone Number",
        "type": "tel",
        "label": "Phone Number",
        "required": true,
        "placeholder": "+1 (555) 123-4567",
        "fieldIcon": "fas fa-phone-alt",
        "iconPosition": "left",
        "iconColor": "#000000",
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 20, left: 0 }
      },
      {
        "id": "warranty-1-address",
        "name": "Mailing Address",
        "type": "address",
        "label": "Mailing Address",
        "required": true,
        "fieldIcon": "fas fa-map-marker-alt",
        "iconPosition": "left",
        "iconColor": "#000000",
        "description": "For warranty documentation and support",
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 20, left: 0 }
      },
      {
        "id": "warranty-1-terms",
        "name": "Terms and Conditions",
        "type": "checkbox",
        "label": "Agreement",
        "required": true,
        "textColor": "#1F2937",
        "options": [
          {
            "label": "I confirm that the information provided is accurate and I agree to the warranty terms and conditions",
            "value": "agree"
          }
        ],
        "defaultValue": [],
        "checkboxRowColumns": "1",
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 47, left: 0 }
      },
      {
        "id": "warranty-1-submit",
        "name": "Submit Registration",
        "type": "submit",
        "label": "Register Warranty",
        "padding": { top: 0, right: 0, bottom: 0, left: 0 },
        "margin": { top: 0, right: 0, bottom: 15, left: 0 },
        "fieldBorderRadius": 8
      }
    ],

    styling: {
      colors: {
        primaryColor: "#000000",
        backgroundColor: "#F9FAFB",
        backgroundImageUrl: "",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#FFFFFF",
        inputBorderColor: "#E2E8F0",
        hoverBorderColor: "#CBD5E1",
        focusBorderColor: "#000000",
        primaryTextColor: "#1F2937",
        inputTextColor: "#1F2937",
        labelTextColor: "#1F2937",
        placeholderTextColor: "#94A3B8",
        descriptionColor: "#6B7280",
        submitTextColor: "#FFFFFF",
        submitBackgroundColor: "#000000",
        selectedValueColor: "#1F2937",
        disabledBackgroundColor: "#F1F5F9",
        disabledTextColor: "#94A3B8",
        checkboxSelectedColor: "#000000",
        checkboxUnselectedColor: "#E2E8F0"
      },
      typography: {
        fontFamily: "Inter",
        fontSize: 15,
        lineHeight: 22,
        letterSpacing: 0,
        headingFontSizes: { h1: 42, h2: 28, h3: 24, h4: 20 },
        headingLineHeight: 36,
        headingLetterSpacing: 0,
        labelFontSize: 14,
        labelFontWeight: 600,
        labelLineHeight: 20,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 8
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "600px",
        wrapperMaxWidthUnit: "px",
        wrapperMaxHeight: "auto",
        formPadding: { top: 60, left: 40, right: 40, bottom: 60 },
        formBorderRadius: 12,
        previewShadow: {
          color: "rgba(0, 0, 0, 0.2)",
          offsetX: 0,
          offsetY: 8,
          blur: 24
        }
      }
    }
  },
  "warranty-style-2": {
    name: "Premium Warranty Registration",
    description: "Elegant warranty registration form with modern two-column design, beautiful background, and streamlined layout",
    category: "warranty",
    preview: "bg-gradient-to-br from-gray-900 to-black",
    previewImage: "/images/template/template-style-27.webp",
    icon: "fas fa-shield-alt",

    fields: [
      {
        "type": "grid",
        "width": "100%",
        "columnCount": 2,
        "columnWidths": "narrow-wide",
        "columns": {
          "column1": [
            {
              "type": "static-content",
              "content": "Warranty Protection",
              "contentType": "heading1",
              "textStyle": {
                "bold": true,
                "italic": false,
                "underline": false
              },
              "textColor": "#FFFFFF",
              "backgroundColor": "transparent",
              "textAlign": "center",
              "fontSize": 40,
              "lineHeight": 1.2,
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 100,
                "left": 0,
                "right": 0,
                "bottom": 20
              }
            },
            {
              "type": "static-content",
              "content": "Register your product to activate your warranty coverage. Get peace of mind with our comprehensive protection plan.",
              "contentType": "paragraph",
              "textStyle": {
                "bold": false,
                "italic": false,
                "underline": false
              },
              "textColor": "#F1F5F9",
              "backgroundColor": "transparent",
              "textAlign": "center",
              "fontSize": 16,
              "lineHeight": 1.6,
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 40
              }
            },
            {
              "type": "static-content",
              "content": "Full warranty coverage",
              "contentType": "list-item",
              "textStyle": {
                "bold": false,
                "italic": false,
                "underline": false
              },
              "textColor": "#FFFFFF",
              "backgroundColor": "transparent",
              "textAlign": "left",
              "fontSize": 16,
              "lineHeight": 1.2,
              "listIcon": "fas fa-check-circle",
              "listIconColor": "#FCD34D",
              "listIconPosition": "left",
              "listIconSize": 18,
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 12
              }
            },
            {
              "type": "static-content",
              "content": "Fast claim processing",
              "contentType": "list-item",
              "textStyle": {
                "bold": false,
                "italic": false,
                "underline": false
              },
              "textColor": "#FFFFFF",
              "backgroundColor": "transparent",
              "textAlign": "left",
              "fontSize": 16,
              "lineHeight": 1.2,
              "listIcon": "fas fa-check-circle",
              "listIconColor": "#FCD34D",
              "listIconPosition": "left",
              "listIconSize": 18,
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 12
              }
            },
            {
              "type": "static-content",
              "content": "Expert support team",
              "contentType": "list-item",
              "textStyle": {
                "bold": false,
                "italic": false,
                "underline": false
              },
              "textColor": "#FFFFFF",
              "backgroundColor": "transparent",
              "textAlign": "left",
              "fontSize": 16,
              "lineHeight": 1.2,
              "listIcon": "fas fa-check-circle",
              "listIconColor": "#FCD34D",
              "listIconPosition": "left",
              "listIconSize": 18,
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              }
            }
          ],
          "column2": [
            {
              "type": "static-content",
              "content": "Register Your Product",
              "contentType": "heading1",
              "textStyle": {
                "bold": true,
                "italic": false,
                "underline": false
              },
              "textColor": "#0F172A",
              "backgroundColor": "transparent",
              "textAlign": "left",
              "fontSize": 32,
              "lineHeight": 1.3,
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 8
              }
            },
            {
              "type": "static-content",
              "content": "Fill in your product details to complete your warranty registration",
              "contentType": "paragraph",
              "textStyle": {
                "bold": false,
                "italic": false,
                "underline": false
              },
              "textColor": "#64748B",
              "backgroundColor": "transparent",
              "textAlign": "left",
              "fontSize": 15,
              "lineHeight": 1.2,
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 35
              }
            },
            {
              "type": "text",
              "name": "Product Name",
              "label": "Product Name",
              "required": true,
              "placeholder": "Enter product name",
              "fieldIcon": "fas fa-box",
              "iconPosition": "left",
              "iconColor": "#FCD34D",
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 20
              },
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              }
            },
            {
              "type": "text",
              "name": "Serial Number",
              "label": "Serial Number",
              "required": true,
              "placeholder": "Enter serial number",
              "fieldIcon": "fas fa-barcode",
              "iconPosition": "left",
              "iconColor": "#FCD34D",
              "description": "Found on the product label or packaging",
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 20
              },
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              }
            },
            {
              "type": "date",
              "name": "Purchase Date",
              "label": "Purchase Date",
              "required": true,
              "fieldIcon": "fas fa-calendar",
              "iconPosition": "left",
              "iconColor": "#FCD34D",
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 20
              },
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              }
            },
            {
              "type": "name",
              "name": "Customer Name",
              "label": "Your Name",
              "required": true,
              "fieldIcon": "fas fa-user",
              "iconPosition": "left",
              "iconColor": "#FCD34D",
              "subfields": {
                "prefix": { "isVisible": false, "label": "Prefix", "defaultLabel": "Prefix" },
                "first": { "isVisible": true, "label": "First Name", "defaultLabel": "First Name" },
                "middle": { "isVisible": false, "label": "Middle", "defaultLabel": "Middle" },
                "last": { "isVisible": true, "label": "Last Name", "defaultLabel": "Last Name" },
                "suffix": { "isVisible": false, "label": "Suffix", "defaultLabel": "Suffix" }
              },
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 20
              },
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              }
            },
            {
              "type": "email",
              "name": "Email Address",
              "label": "Email Address",
              "required": true,
              "placeholder": "your.email@example.com",
              "fieldIcon": "fas fa-envelope",
              "iconPosition": "left",
              "iconColor": "#FCD34D",
              "description": "We'll send warranty confirmation to this email",
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 20
              },
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              }
            },
            {
              "type": "tel",
              "name": "Phone Number",
              "label": "Phone Number",
              "required": true,
              "placeholder": "+1 (555) 123-4567",
              "fieldIcon": "fas fa-phone",
              "iconPosition": "left",
              "iconColor": "#FCD34D",
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 20
              },
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 10
              }
            },
            {
              "type": "checkbox",
              "name": "Terms and Conditions",
              "label": "I agree to the warranty terms and conditions and understand this is a warranty registration",
              "required": true,
              "options": [
                {
                  "label": "I agree to the warranty terms and conditions and understand this is a warranty registration",
                  "value": "agree"
                }
              ],
              "defaultValue": [],
              "checkboxRowColumns": "1",
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 30
              },
              "labelMargin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              }
            },
            {
              "type": "submit",
              "name": "Register Warranty",
              "label": "Register Warranty",
              "fieldBorderRadius": 8,
              "padding": { top: 0, right: 0, bottom: 0, left: 0 },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 15
              }
            }
          ]
        },
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "backgroundColor": "transparent",
        "borderColor": "transparent",
        "borderWidth": 0,
        "borderRadius": 0,
        "borderRadiusScope": "entire",
        "columnWidths": "narrow-wide",
        "columnPaddings": {
          "column1": {
            "top": 40,
            "left": 20,
            "right": 20,
            "bottom": 40
          },
          "column2": {
            "top": 50,
            "left": 50,
            "right": 50,
            "bottom": 50
          }
        },
        "columnBackgrounds": {
          "column1": {
            "backgroundColor": "#000000",
            "backgroundImageUrl": "",
            "backgroundImageSize": "cover",
            "backgroundImagePosition": "center",
            "backgroundImageRepeat": "no-repeat"
          },
          "column2": {
            "backgroundColor": "#FFFFFF",
            "backgroundImageUrl": "",
            "backgroundImageSize": "cover",
            "backgroundImagePosition": "center",
            "backgroundImageRepeat": "no-repeat"
          }
        },
        "columnDropShadows": {
          "column1": {
            "dropShadowColor": "transparent",
            "dropShadowOffsetX": 0,
            "dropShadowOffsetY": 0,
            "dropShadowBlur": 0
          },
          "column2": {
            "dropShadowColor": "rgba(0, 0, 0, 0.1)",
            "dropShadowOffsetX": 0,
            "dropShadowOffsetY": 8,
            "dropShadowBlur": 24
          }
        },
        "columnBorderRadius": {
          "column1": {
            "topLeft": 16,
            "topRight": 0,
            "bottomLeft": 16,
            "bottomRight": 0
          },
          "column2": {
            "topLeft": 0,
            "topRight": 16,
            "bottomLeft": 0,
            "bottomRight": 16
          }
        },
        "dropShadowColor": "transparent",
        "dropShadowOffsetX": 0,
        "dropShadowOffsetY": 0,
        "dropShadowBlur": 0
      }
    ],

    styling: {
      colors: {
        primaryColor: "#FCD34D",
        backgroundColor: "#FFFFFF",
        backgroundImageUrl: "",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#FFFFFF",
        inputBorderColor: "#E2E8F0",
        hoverBorderColor: "#CBD5E1",
        focusBorderColor: "#FCD34D",
        primaryTextColor: "#0F172A",
        inputTextColor: "#0F172A",
        labelTextColor: "#1E293B",
        placeholderTextColor: "#94A3B8",
        descriptionColor: "#64748B",
        submitTextColor: "#000000",
        submitBackgroundColor: "#FCD34D",
        selectedValueColor: "#0F172A",
        disabledBackgroundColor: "#F1F5F9",
        disabledTextColor: "#94A3B8",
        checkboxSelectedColor: "#FCD34D",
        checkboxUnselectedColor: "#E2E8F0"
      },
      typography: {
        fontFamily: "Inter",
        fontSize: 15,
        lineHeight: 22,
        letterSpacing: 0,
        headingFontSizes: { h1: 32, h2: 28, h3: 24, h4: 20 },
        headingLineHeight: 36,
        headingLetterSpacing: 0,
        labelFontSize: 14,
        labelFontWeight: 600,
        labelLineHeight: 20,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 8
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "900px",
        wrapperMaxWidthUnit: "px",
        wrapperMaxHeight: "auto",
        formPadding: { top: 0, left: 0, right: 0, bottom: 0 },
        formBorderRadius: 16,
        previewShadow: {
          color: "rgba(0, 0, 0, 0.1)",
          offsetX: 0,
          offsetY: 8,
          blur: 24
        }
      }
    }
  },
  "booking-style-1": {
    name: "Modern Booking Form",
    description: "Professional booking form with modern design, inspired by leading booking platforms",
    category: "booking",
    preview: "bg-gradient-to-br from-rose-100 via-orange-50 to-amber-100",
    previewImage: "/images/template/template-style-28.webp",
    icon: "fas fa-calendar-check",

    fields: [
      {
        "type": "static-content",
        "content": "Book Your Experience",
        "contentType": "heading1",
        "textStyle": {
          "bold": true,
          "italic": false,
          "underline": false
        },
        "textColor": "#1F2937",
        "backgroundColor": "transparent",
        "textAlign": "center",
        "fontSize": 42,
        "lineHeight": 1.2,
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 8
        }
      },
      {
        "type": "static-content",
        "content": "Fill in the details below to complete your booking",
        "contentType": "paragraph",
        "textStyle": {
          "bold": false,
          "italic": false,
          "underline": false
        },
        "textColor": "#6B7280",
        "backgroundColor": "transparent",
        "textAlign": "center",
        "fontSize": 16,
        "lineHeight": 1.5,
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 32
        }
      },
      {
        "type": "grid",
        "width": "100%",
        "columnCount": 2,
        "columnWidths": "equal",
        "columns": {
          "column1": [
            {
              "type": "date",
              "name": "Check-in Date",
              "label": "Check-in Date",
              "required": true,
              "fieldIcon": "fas fa-calendar-alt",
              "iconColor": "#FF385C",
              "textColor": "#1F2937",
              "fontFamily": "Inter",
              "placeholder": "Select date",
              "iconPosition": "left",
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "labelVisibility": "visible",
              "backgroundColor": "#FFFFFF",
              "borderColor": "#E5E7EB",
              "borderWidthTop": 1,
              "borderWidthRight": 1,
              "borderWidthBottom": 1,
              "borderWidthLeft": 1,
              "borderRadiusTop": 12,
              "borderRadiusRight": 0,
              "borderRadiusBottom": 12,
              "borderRadiusLeft": 12,
              "visibility": "visible",
              "logicMatch": "all",
              "logicConditions": [],
              "conditionalLogicMet": true,
              "enableConditionalLogic": false
            }
          ],
          "column2": [
            {
              "type": "date",
              "name": "Check-out Date",
              "label": "Check-out Date",
              "required": true,
              "fieldIcon": "fas fa-calendar-check",
              "iconColor": "#FF385C",
              "textColor": "#1F2937",
              "fontFamily": "Inter",
              "placeholder": "Select date",
              "iconPosition": "left",
              "padding": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "margin": {
                "top": 0,
                "left": 0,
                "right": 0,
                "bottom": 0
              },
              "labelVisibility": "visible",
              "backgroundColor": "#FFFFFF",
              "borderColor": "#E5E7EB",
              "borderWidthTop": 1,
              "borderWidthRight": 1,
              "borderWidthBottom": 1,
              "borderWidthLeft": 1,
              "borderRadiusTop": 12,
              "borderRadiusRight": 12,
              "borderRadiusBottom": 12,
              "borderRadiusLeft": 0,
              "visibility": "visible",
              "logicMatch": "all",
              "logicConditions": [],
              "conditionalLogicMet": true,
              "enableConditionalLogic": false
            }
          ]
        },
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 20
        },
        "backgroundColor": "transparent",
        "backgroundOverlayColor": "transparent",
        "backgroundOverlayOpacity": 0,
        "columnBackgrounds": {
          "column1": {
            "backgroundColor": "transparent",
            "backgroundImageUrl": "",
            "backgroundImageSize": "cover",
            "backgroundImagePosition": "center",
            "backgroundImageRepeat": "no-repeat"
          },
          "column2": {
            "backgroundColor": "transparent",
            "backgroundImageUrl": "",
            "backgroundImageSize": "cover",
            "backgroundImagePosition": "center",
            "backgroundImageRepeat": "no-repeat"
          }
        },
        "columnDropShadows": {
          "column1": {
            "dropShadowColor": "transparent",
            "dropShadowOffsetX": 0,
            "dropShadowOffsetY": 0,
            "dropShadowBlur": 0
          },
          "column2": {
            "dropShadowColor": "transparent",
            "dropShadowOffsetX": 0,
            "dropShadowOffsetY": 0,
            "dropShadowBlur": 0
          }
        },
        "columnPaddings": {
          "column1": {
            "top": 0,
            "left": 0,
            "right": 12,
            "bottom": 0
          },
          "column2": {
            "top": 0,
            "left": 12,
            "right": 0,
            "bottom": 0
          }
        },
        "columnBorderRadius": {
          "column1": {
            "top": 0,
            "left": 0,
            "right": 0,
            "bottom": 0
          },
          "column2": {
            "top": 0,
            "left": 0,
            "right": 0,
            "bottom": 0
          }
        },
        "visibility": "visible",
        "logicMatch": "all",
        "logicConditions": [],
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      },
      {
        "type": "dropdown",
        "name": "Guests",
        "label": "Number of Guests",
        "required": true,
        "fieldIcon": "fas fa-users",
        "iconColor": "#FF385C",
        "textColor": "#1F2937",
        "fontFamily": "Inter",
        "placeholder": "Select number of guests",
        "iconPosition": "left",
        "options": [
          { "label": "1 Guest", "value": "1" },
          { "label": "2 Guests", "value": "2" },
          { "label": "3 Guests", "value": "3" },
          { "label": "4 Guests", "value": "4" },
          { "label": "5 Guests", "value": "5" },
          { "label": "6+ Guests", "value": "6+" }
        ],
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 20
        },
        "labelVisibility": "visible",
        "backgroundColor": "#FFFFFF",
        "borderColor": "#E5E7EB",
        "borderWidthTop": 1,
        "borderWidthRight": 1,
        "borderWidthBottom": 1,
        "borderWidthLeft": 1,
        "borderRadiusTop": 12,
        "borderRadiusRight": 12,
        "borderRadiusBottom": 12,
        "borderRadiusLeft": 12,
        "visibility": "visible",
        "logicMatch": "all",
        "logicConditions": [],
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      },
      {
        "type": "dropdown",
        "name": "Service Type",
        "label": "Service Type",
        "required": true,
        "fieldIcon": "fas fa-tag",
        "iconColor": "#FF385C",
        "textColor": "#1F2937",
        "fontFamily": "Inter",
        "placeholder": "Select service type",
        "iconPosition": "left",
        "options": [
          { "label": "Accommodation", "value": "accommodation" },
          { "label": "Restaurant Reservation", "value": "restaurant" },
          { "label": "Event Booking", "value": "event" },
          { "label": "Tour Package", "value": "tour" },
          { "label": "Spa & Wellness", "value": "spa" },
          { "label": "Other", "value": "other" }
        ],
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 20
        },
        "labelVisibility": "visible",
        "backgroundColor": "#FFFFFF",
        "borderColor": "#E5E7EB",
        "borderWidthTop": 1,
        "borderWidthRight": 1,
        "borderWidthBottom": 1,
        "borderWidthLeft": 1,
        "borderRadiusTop": 12,
        "borderRadiusRight": 12,
        "borderRadiusBottom": 12,
        "borderRadiusLeft": 12,
        "visibility": "visible",
        "logicMatch": "all",
        "logicConditions": [],
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      },
      {
        "type": "text",
        "name": "Full Name",
        "label": "Full Name",
        "required": true,
        "fieldIcon": "fas fa-user",
        "iconColor": "#FF385C",
        "textColor": "#1F2937",
        "fontFamily": "Inter",
        "placeholder": "Enter your full name",
        "iconPosition": "left",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 20
        },
        "labelVisibility": "visible",
        "backgroundColor": "#FFFFFF",
        "borderColor": "#E5E7EB",
        "borderWidthTop": 1,
        "borderWidthRight": 1,
        "borderWidthBottom": 1,
        "borderWidthLeft": 1,
        "borderRadiusTop": 12,
        "borderRadiusRight": 12,
        "borderRadiusBottom": 12,
        "borderRadiusLeft": 12,
        "visibility": "visible",
        "logicMatch": "all",
        "logicConditions": [],
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      },
      {
        "type": "email",
        "name": "Email Address",
        "label": "Email Address",
        "required": true,
        "fieldIcon": "fas fa-envelope",
        "iconColor": "#FF385C",
        "textColor": "#1F2937",
        "fontFamily": "Inter",
        "placeholder": "Enter your email",
        "iconPosition": "left",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 20
        },
        "labelVisibility": "visible",
        "backgroundColor": "#FFFFFF",
        "borderColor": "#E5E7EB",
        "borderWidthTop": 1,
        "borderWidthRight": 1,
        "borderWidthBottom": 1,
        "borderWidthLeft": 1,
        "borderRadiusTop": 12,
        "borderRadiusRight": 12,
        "borderRadiusBottom": 12,
        "borderRadiusLeft": 12,
        "visibility": "visible",
        "logicMatch": "all",
        "logicConditions": [],
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      },
      {
        "type": "tel",
        "name": "Phone Number",
        "label": "Phone Number",
        "required": true,
        "fieldIcon": "fas fa-phone",
        "iconColor": "#FF385C",
        "textColor": "#1F2937",
        "fontFamily": "Inter",
        "placeholder": "Enter your phone number",
        "iconPosition": "left",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 20
        },
        "labelVisibility": "visible",
        "backgroundColor": "#FFFFFF",
        "borderColor": "#E5E7EB",
        "borderWidthTop": 1,
        "borderWidthRight": 1,
        "borderWidthBottom": 1,
        "borderWidthLeft": 1,
        "borderRadiusTop": 12,
        "borderRadiusRight": 12,
        "borderRadiusBottom": 12,
        "borderRadiusLeft": 12,
        "visibility": "visible",
        "logicMatch": "all",
        "logicConditions": [],
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      },
      {
        "type": "textarea",
        "name": "Special Requests",
        "label": "Special Requests",
        "required": false,
        "fieldIcon": "fas fa-comment-alt",
        "iconColor": "#FF385C",
        "textColor": "#1F2937",
        "fontFamily": "Inter",
        "placeholder": "Any special requests or additional information?",
        "iconPosition": "left",
        "textareaHeight": 100,
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 20
        },
        "labelVisibility": "visible",
        "backgroundColor": "#FFFFFF",
        "borderColor": "#E5E7EB",
        "borderWidthTop": 1,
        "borderWidthRight": 1,
        "borderWidthBottom": 1,
        "borderWidthLeft": 1,
        "borderRadiusTop": 12,
        "borderRadiusRight": 12,
        "borderRadiusBottom": 12,
        "borderRadiusLeft": 12,
        "visibility": "visible",
        "logicMatch": "all",
        "logicConditions": [],
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      },
      {
        "type": "checkbox",
        "name": "Terms Agreement",
        "label": "I agree to the terms and conditions and privacy policy",
        "required": true,
        "fieldIcon": "none",
        "iconColor": "#6B7280",
        "textColor": "#374151",
        "fontFamily": "Inter",
        "iconPosition": "left",
        "options": [
          {
            "label": "I agree to the terms and conditions and privacy policy",
            "value": "agree"
          }
        ],
        "defaultValue": [],
        "checkboxRowColumns": 1,
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 24
        },
        "labelVisibility": "visible",
        "backgroundColor": "transparent",
        "borderColor": "transparent",
        "borderWidthTop": 0,
        "borderWidthRight": 0,
        "borderWidthBottom": 0,
        "borderWidthLeft": 0,
        "borderRadiusTop": 0,
        "borderRadiusRight": 0,
        "borderRadiusBottom": 0,
        "borderRadiusLeft": 0,
        "checkboxSelectedColor": "#FF385C",
        "checkboxUnselectedColor": "#D1D5DB",
        "visibility": "visible",
        "logicMatch": "all",
        "logicConditions": [],
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      },
      {
        "type": "submit",
        "name": "Submit",
        "label": "Complete Booking",
        "required": false,
        "fieldIcon": "fas fa-check-circle",
        "iconColor": "#FFFFFF",
        "textColor": "#FFFFFF",
        "fontFamily": "Inter",
        "iconPosition": "right",
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 15
        },
        "labelVisibility": "visible",
        "backgroundColor": "#FF385C",
        "borderColor": "#FF385C",
        "borderWidthTop": 0,
        "borderWidthRight": 0,
        "borderWidthBottom": 0,
        "borderWidthLeft": 0,
        "borderRadiusTop": 12,
        "borderRadiusRight": 12,
        "borderRadiusBottom": 12,
        "borderRadiusLeft": 12,
        "visibility": "visible",
        "logicMatch": "all",
        "logicConditions": [],
        "conditionalLogicMet": true,
        "enableConditionalLogic": false
      }
    ],

    styling: {
      colors: {
        primaryColor: "#FF385C",
        backgroundColor: "#FFFFFF",
        backgroundImageUrl: "",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#FFFFFF",
        inputBorderColor: "#E5E7EB",
        hoverBorderColor: "#CBD5E1",
        focusBorderColor: "#FF385C",
        primaryTextColor: "#1F2937",
        inputTextColor: "#1F2937",
        labelTextColor: "#374151",
        placeholderTextColor: "#9CA3AF",
        descriptionColor: "#6B7280",
        submitTextColor: "#FFFFFF",
        submitBackgroundColor: "#FF385C",
        selectedValueColor: "#1F2937",
        disabledBackgroundColor: "#F3F4F6",
        disabledTextColor: "#9CA3AF",
        checkboxSelectedColor: "#FF385C",
        checkboxUnselectedColor: "#D1D5DB"
      },
      typography: {
        fontFamily: "Inter",
        fontSize: 16,
        lineHeight: 24,
        letterSpacing: 0,
        headingFontSizes: { h1: 42, h2: 36, h3: 30, h4: 24 },
        headingLineHeight: 48,
        headingLetterSpacing: -0.5,
        labelFontSize: 14,
        labelFontWeight: 600,
        labelLineHeight: 20,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 12
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "600px",
        wrapperMaxWidthUnit: "px",
        wrapperMaxHeight: "auto",
        formPadding: { top: 40, left: 40, right: 40, bottom: 40 },
        formBorderRadius: 16,
        previewShadow: {
          color: "rgba(0, 0, 0, 0.08)",
          offsetX: 0,
          offsetY: 4,
          blur: 16
        }
      }
    }
  },
  "booking-style-2": {
    name: "Premium Booking Form",
    description: "Elegant booking form with hero section, contact info, and modern purple design",
    category: "booking",
    preview: "bg-gradient-to-br from-purple-600 to-indigo-800",
    previewImage: "/images/template/template-style-29.webp",
    icon: "fas fa-calendar-alt",

    fields: [
      {
        type: "grid",
        columnCount: 2,
        width: "100%",
        backgroundColor: "transparent",
        borderColor: "transparent",
        borderRadius: 0,
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
        backgroundOverlayColor: "transparent",
        backgroundOverlayOpacity: 0,
        dropShadowColor: "#7d7d7d",
        dropShadowOffsetX: -3,
        dropShadowOffsetY: 3,
        dropShadowBlur: 10,
        columnDropShadows: {
          column1: {
            dropShadowColor: "transparent",
            dropShadowOffsetX: 0,
            dropShadowOffsetY: 0,
            dropShadowBlur: 0
          },
          column2: {
            dropShadowColor: "transparent",
            dropShadowOffsetX: 0,
            dropShadowOffsetY: 0,
            dropShadowBlur: 0
          }
        },
        columnPaddings: {
          column1: {
            top: 80,
            left: 24,
            right: 24,
            bottom: 80
          },
          column2: {
            top: 0,
            left: 0,
            right: 0,
            bottom: 0
          }
        },
        columnBackgrounds: {
          column1: {
            backgroundColor: "#4C1D95",
            backgroundImageUrl: "",
            backgroundImageSize: "cover",
            backgroundImagePosition: "right",
            backgroundImageRepeat: "no-repeat",
            backgroundOverlayColor: "transparent",
            backgroundOverlayOpacity: 0
          },
          column2: {
            backgroundColor: "#FFFFFF",
            backgroundImageUrl: "",
            backgroundImageSize: "cover",
            backgroundImagePosition: "center",
            backgroundImageRepeat: "no-repeat",
            backgroundOverlayColor: "transparent",
            backgroundOverlayOpacity: 0
          }
        },
        margin: { top: 0, right: 0, bottom: 20, left: 0 },
        columns: {
          column1: [
            {
              type: "static-content",
              label: "Hero Content",
              content: "Book your <span style=\"color:#A78BFA\">perfect</span> experience",
              contentType: "paragraph",
              textStyle: {
                bold: true,
                italic: false,
                underline: false,
              },
              textColor: "#FFFFFF",
              backgroundColor: "transparent",
              textAlign: "left",
              fontSize: 32,
              lineHeight: 1.2,
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 12, bottom: 55, left: 30 }
            },
            {
              type: "static-content",
              label: "Contact Info",
              content: "bookings@example.com",
              contentType: "list-item",
              textStyle: {
                bold: false,
                italic: false,
                underline: false,
              },
              textColor: "#FFFFFF",
              backgroundColor: "transparent",
              textAlign: "left",
              fontSize: 16,
              lineHeight: 1,
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 0, bottom: 15, left: 30 },
              listIcon: "fas fa-envelope",
              listIconColor: "#A78BFA",
              listIconPosition: "left"
            },
            {
              type: "static-content",
              label: "Phone Info",
              content: "+1 (555) 123-4567",
              contentType: "list-item",
              textStyle: {
                bold: false,
                italic: false,
                underline: false,
              },
              textColor: "#FFFFFF",
              backgroundColor: "transparent",
              textAlign: "left",
              fontSize: 16,
              lineHeight: 1,
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 0, bottom: 15, left: 30 },
              listIcon: "fas fa-phone",
              listIconColor: "#A78BFA",
              listIconPosition: "left"
            },
            {
              type: "static-content",
              label: "Address Info",
              content: "123 Booking Street, Suite 100",
              contentType: "list-item",
              textStyle: {
                bold: false,
                italic: false,
                underline: false,
              },
              textColor: "#FFFFFF",
              backgroundColor: "transparent",
              textAlign: "left",
              fontSize: 16,
              lineHeight: 1,
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 0, bottom: 15, left: 30 },
              listIcon: "fas fa-map-marker-alt",
              listIconColor: "#A78BFA",
              listIconPosition: "left"
            },
            {
              type: "static-content",
              label: "Social Icons",
              content: "Enter your content here",
              contentType: "social-network-icons",
              textStyle: {
                bold: false,
                italic: false,
                underline: false,
              },
              textColor: "#000000",
              backgroundColor: "transparent",
              textAlign: "left",
              fontSize: 11,
              lineHeight: 1.2,
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 40, right: 0, bottom: 0, left: 30 },
              selectedSocialIcons: ["facebook", "twitter", "linkedin", "instagram"],
              socialIconsUrls: {
                twitter: "https://twitter.com/yourprofile",
                facebook: "https://facebook.com/yourprofile",
                linkedin: "https://linkedin.com/in/yourprofile",
                instagram: "https://instagram.com/yourprofile"
              },
              socialIconsColor: "#A78BFA",
              useOriginalColors: false,
              socialIconsGridGap: 15,
              socialIconsGridColumns: 4,
              socialIconsGridWidth: 40,
              socialIconsSize: 20
            }
          ],
          column2: [
            {
              type: "dropdown",
              name: "Service Type",
              label: "Service Type",
              required: true,
              placeholder: "Select service type",
              options: [
                { label: "Accommodation", value: "accommodation" },
                { label: "Restaurant Reservation", value: "restaurant" },
                { label: "Event Booking", value: "event" },
                { label: "Tour Package", value: "tour" },
                { label: "Spa & Wellness", value: "spa" },
                { label: "Other", value: "other" }
              ],
              fieldIcon: "fas fa-tag",
              iconPosition: "left",
              iconColor: "#4C1D95",
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 80, right: 30, bottom: 31, left: 30 }
            },
            {
              type: "date",
              name: "Booking Date",
              label: "Booking Date",
              required: true,
              placeholder: "Select date",
              fieldIcon: "fas fa-calendar",
              iconPosition: "left",
              iconColor: "#4C1D95",
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 30, bottom: 31, left: 30 }
            },
            {
              type: "dropdown",
              name: "Number of Guests",
              label: "Number of Guests",
              required: true,
              placeholder: "Select number of guests",
              options: [
                { label: "1 Guest", value: "1" },
                { label: "2 Guests", value: "2" },
                { label: "3 Guests", value: "3" },
                { label: "4 Guests", value: "4" },
                { label: "5 Guests", value: "5" },
                { label: "6+ Guests", value: "6+" }
              ],
              fieldIcon: "fas fa-users",
              iconPosition: "left",
              iconColor: "#4C1D95",
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 30, bottom: 31, left: 30 }
            },
            {
              type: "text",
              name: "Full Name",
              label: "Full Name",
              required: true,
              placeholder: "Enter your full name",
              fieldIcon: "fas fa-user",
              iconPosition: "left",
              iconColor: "#4C1D95",
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 30, bottom: 31, left: 30 }
            },
            {
              type: "email",
              name: "Email Address",
              label: "Email Address",
              required: true,
              placeholder: "your.email@example.com",
              fieldIcon: "fas fa-envelope",
              iconPosition: "left",
              iconColor: "#4C1D95",
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 30, bottom: 31, left: 30 }
            },
            {
              type: "text",
              name: "Phone Number",
              label: "Phone Number",
              required: false,
              placeholder: "+1 (555) 123-4567",
              fieldIcon: "fas fa-phone",
              iconPosition: "left",
              iconColor: "#4C1D95",
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 30, bottom: 31, left: 30 }
            },
            {
              type: "textarea",
              name: "Special Requests",
              label: "Special Requests",
              required: false,
              placeholder: "Any special requests or notes?",
              fieldIcon: "fas fa-comment",
              iconPosition: "left",
              iconColor: "#7C3AED",
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 30, bottom: 39, left: 30 }
            },
            {
              type: "submit",
              name: "Submit",
              label: "Complete Booking",
              padding: { top: 0, right: 0, bottom: 0, left: 0 },
              margin: { top: 0, right: 30, bottom: 45, left: 30 },
              fieldBorderRadius: 0
            }
          ]
        }
      }
    ],

    styling: {
      colors: {
        primaryColor: "#7C3AED",
        backgroundColor: "transparent",
        backgroundImageUrl: "",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        backgroundImageRepeat: "no-repeat",
        inputBackgroundColor: "#FFFFFF",
        inputBorderColor: "#C4B5FD",
        hoverBorderColor: "#7C3AED",
        focusBorderColor: "#7C3AED",
        primaryTextColor: "#374151",
        inputTextColor: "#374151",
        labelTextColor: "#4C1D95",
        placeholderTextColor: "#9CA3AF",
        descriptionColor: "#6B7280",
        submitTextColor: "#FFFFFF",
        submitBackgroundColor: "#4C1D95",
        selectedValueColor: "#374151",
        disabledBackgroundColor: "#F3F4F6",
        disabledTextColor: "#9CA3AF"
      },
      typography: {
        fontFamily: "Inter",
        fontSize: 14,
        lineHeight: 20,
        letterSpacing: 0,
        headingFontSizes: { h1: 32, h2: 28, h3: 24, h4: 20 },
        headingLineHeight: 36,
        headingLetterSpacing: 0,
        labelFontSize: 15,
        labelFontWeight: 600,
        isGoogleFont: true
      },
      inputSettings: {
        borderWidth: 1,
        borderRadius: 8
      },
      globalSettings: {
        labelPlacement: "top",
        descriptionPlacement: "below",
        wrapperMaxWidth: "800px",
        wrapperMaxWidthUnit: "px",
        formPadding: {
          top: 0,
          left: 0,
          right: 0,
          bottom: 0
        },
        previewShadow: {
          color: "transparent",
          offsetX: 0,
          offsetY: 0,
          blur: 0
        }
      }
    }
  },
  "newsletter-style-24": {
    name: "Vibrant Mesh Newsletter",
    description: "Trendy, high-converting design with vibrant gradient mesh background and pill-shaped elements.",
    category: "newsletter",
    preview: "bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500",
    previewImage: "/images/template/template-style-31.webp",
    icon: "fas fa-envelope-open-text",
    fields: [
      {
        "id": "newsletter-24-header-icon",
        "name": "Icon",
        "type": "static-content",
        "label": "Icon",
        "content": "<div style='display:flex;justify-content:center;margin-bottom:20px;'><div style='background:linear-gradient(135deg, #6366F1 0%, #EC4899 100%);padding:16px;border-radius:50%;box-shadow:0 10px 25px -5px rgba(99, 102, 241, 0.4);'><svg width='32' height='32' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z'></path><polyline points='22,6 12,13 2,6'></polyline></svg></div></div>",
        "contentType": "html",
        "padding": { "top": 0, "right": 0, "bottom": 0, "left": 0 },
        "margin": { "top": 0, "right": 0, "bottom": 0, "left": 0 }
      },
      {
        "id": "newsletter-24-heading",
        "name": "Heading",
        "type": "static-content",
        "label": "Heading",
        "content": "Join the Community",
        "contentType": "heading2",
        "textStyle": { "bold": true },
        "textColor": "#1F2937",
        "textAlign": "center",
        "fontSize": 32,
        "lineHeight": 1.2,
        "margin": { "top": 0, "right": 0, "bottom": 12, "left": 0 }
      },
      {
        "id": "newsletter-24-desc",
        "name": "Description",
        "type": "static-content",
        "label": "Description",
        "content": "Get weekly insights, trends, and inspiration delivered to your inbox.",
        "contentType": "paragraph",
        "textColor": "#4B5563",
        "textAlign": "center",
        "fontSize": 16,
        "lineHeight": 1.6,
        "margin": { "top": 0, "right": 0, "bottom": 40, "left": 0 }
      },
      {
        "id": "newsletter-24-email",
        "name": "Email",
        "type": "email",
        "label": "Email",
        "required": true,
        "placeholder": "Enter your email address",
        "labelVisibility": "hidden",
        "padding": { "top": 16, "right": 24, "bottom": 16, "left": 24 },
        "margin": { "top": 0, "right": 0, "bottom": 16, "left": 0 }
      },
      {
        "id": "newsletter-24-submit",
        "name": "Submit",
        "type": "submit",
        "label": "Subscribe Now",
        "padding": { "top": 16, "right": 32, "bottom": 16, "left": 32 },
        "margin": { "top": 0, "right": 0, "bottom": 0, "left": 0 },
        "fieldIcon": "fas fa-arrow-right",
        "iconPosition": "right",
        "noMarginForOuterDiv": true
      }
    ],
    styling: {
      colors: {
        primaryColor: "#6366F1",
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        backgroundImageUrl: "/images/template/modern-mesh-bg.webp",
        backgroundImageSize: "cover",
        backgroundImagePosition: "center",
        primaryTextColor: "#1F2937",
        inputBackgroundColor: "#F9FAFB",
        inputBorderColor: "#E5E7EB",
        focusBorderColor: "#6366F1",
        submitBackgroundColor: "#1F2937",
        submitTextColor: "#FFFFFF",
        placeholderTextColor: "#9CA3AF"
      },
      typography: {
        fontFamily: "Inter",
        isGoogleFont: true
      },
      inputSettings: {
        borderRadius: 50,
        borderWidth: 1
      },
      globalSettings: {
        wrapperMaxWidth: "480px",
        formBorderRadius: 24,
        formPadding: { "top": 60, "left": 40, "right": 40, "bottom": 60 },
        previewShadow: {
          color: "rgba(0,0,0,0.15)",
          offsetY: 20,
          blur: 40,
          offsetX: 0
        }
      }
    }
  },
  "newsletter-style-25": {
    name: "Editorial Serif Newsletter",
    description: "Elegant, reader-focused design with serif typography and warm paper tones.",
    category: "newsletter",
    preview: "bg-stone-50",
    previewImage: "/images/template/template-style-32.webp",
    icon: "fas fa-newspaper",
    fields: [
      {
        "id": "newsletter-25-subheading",
        "name": "Subheading",
        "type": "static-content",
        "label": "Small text",
        "content": "WEEKLY DIGEST",
        "contentType": "paragraph",
        "textAlign": "center",
        "fontSize": 12,
        "textStyle": { "bold": true },
        "textColor": "#A8A29E",
        "padding": { "top": 0, "right": 0, "bottom": 0, "left": 0 },
        "margin": { "top": 0, "right": 0, "bottom": 16, "left": 0 },
        "letterSpacing": 2
      },
      {
        "id": "newsletter-25-heading",
        "name": "Heading",
        "type": "static-content",
        "label": "Heading",
        "content": "The Sunday Reader",
        "contentType": "heading1",
        "textStyle": { "bold": false, "italic": true },
        "textColor": "#1C1917",
        "textAlign": "center",
        "fontSize": 48,
        "lineHeight": 1.1,
        "margin": { "top": 0, "right": 0, "bottom": 16, "left": 0 }
      },
      {
        "id": "newsletter-25-desc",
        "name": "Description",
        "type": "static-content",
        "label": "Description",
        "content": "Join 50,000+ avid readers. Literature, culture, and slow living.",
        "contentType": "paragraph",
        "textColor": "#57534E",
        "textAlign": "center",
        "fontSize": 16,
        "lineHeight": 1.6,
        "margin": { "top": 0, "right": 0, "bottom": 48, "left": 0 }
      },
      {
        "id": "newsletter-25-email",
        "name": "Email",
        "type": "email",
        "label": "Email",
        "required": true,
        "placeholder": "Your email address",
        "labelVisibility": "hidden",
        "padding": { "top": 16, "right": 20, "bottom": 16, "left": 20 },
        "margin": { "top": 0, "right": 0, "bottom": 0, "left": 0 }
      },
      {
        "id": "newsletter-25-submit",
        "name": "Submit",
        "type": "submit",
        "label": "Subscribe",
        "padding": { "top": 16, "right": 20, "bottom": 16, "left": 20 },
        "margin": { "top": 16, "right": 0, "bottom": 0, "left": 0 },
        "noMarginForOuterDiv": true
      }
    ],
    styling: {
      colors: {
        primaryColor: "#1C1917",
        backgroundColor: "#FAFAF9",
        backgroundImageUrl: "",
        primaryTextColor: "#1C1917",
        inputBackgroundColor: "#FFFFFF",
        inputBorderColor: "#E7E5E4",
        focusBorderColor: "#1C1917",
        submitBackgroundColor: "#1C1917",
        submitTextColor: "#FFFFFF",
        placeholderTextColor: "#A8A29E"
      },
      typography: {
        fontFamily: "Playfair Display",
        isGoogleFont: true
      },
      inputSettings: {
        borderRadius: 0,
        borderWidth: 1
      },
      globalSettings: {
        wrapperMaxWidth: "500px",
        formBorderRadius: 0,
        formPadding: { "top": 64, "left": 48, "right": 48, "bottom": 64 },
        previewShadow: {
          color: "rgba(0,0,0,0.05)",
          offsetY: 4,
          blur: 12,
          offsetX: 0
        }
      }
    }
  },
  "newsletter-style-26": {
    name: "Neo-Pop Newsletter",
    description: "Bold, high-energy design with thick borders and hard shadows.",
    category: "newsletter",
    preview: "bg-yellow-100",
    previewImage: "/images/template/template-style-33.webp",
    icon: "fas fa-bolt",
    fields: [
      {
        "id": "newsletter-26-header-icon",
        "name": "Icon",
        "type": "static-content",
        "label": "Icon",
        "content": "<div style='display:flex;justify-content:center;margin-bottom:20px;'><div style='background:#000;color:#FFF;padding:12px;border-radius:12px;box-shadow:4px 4px 0px 0px #22C55E;border:2px solid #000;'><svg width='32' height='32' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'><path d='M13 2L3 14h9l-1 8 10-12h-9l1-8z'></path></svg></div></div>",
        "contentType": "html",
        "padding": { "top": 0, "right": 0, "bottom": 0, "left": 0 },
        "margin": { "top": 0, "right": 0, "bottom": 0, "left": 0 }
      },
      {
        "id": "newsletter-26-heading",
        "name": "Heading",
        "type": "static-content",
        "label": "Heading",
        "content": "JOIN THE CLUB",
        "contentType": "heading1",
        "textStyle": { "bold": true },
        "textColor": "#000000",
        "textAlign": "center",
        "fontSize": 36,
        "lineHeight": 1.1,
        "margin": { "top": 0, "right": 0, "bottom": 12, "left": 0 }
      },
      {
        "id": "newsletter-26-desc",
        "name": "Description",
        "type": "static-content",
        "label": "Description",
        "content": "No boring emails allowed. Get the best vibes in your inbox weekly.",
        "contentType": "paragraph",
        "textColor": "#000000",
        "textAlign": "center",
        "fontSize": 16,
        "lineHeight": 1.5,
        "margin": { "top": 0, "right": 0, "bottom": 40, "left": 0 }
      },
      {
        "id": "newsletter-26-email",
        "name": "Email",
        "type": "email",
        "label": "Email",
        "required": true,
        "placeholder": "your@email.com",
        "labelVisibility": "hidden",
        "padding": { "top": 16, "right": 20, "bottom": 16, "left": 20 },
        "margin": { "top": 0, "right": 0, "bottom": 16, "left": 0 }
      },
      {
        "id": "newsletter-26-submit",
        "name": "Submit",
        "type": "submit",
        "label": "LET'S GO",
        "padding": { "top": 16, "right": 20, "bottom": 16, "left": 20 },
        "margin": { "top": 0, "right": 0, "bottom": 0, "left": 0 },
        "noMarginForOuterDiv": true
      }
    ],
    styling: {
      colors: {
        primaryColor: "#000000",
        backgroundColor: "#FFFFFF",
        backgroundImageUrl: "",
        primaryTextColor: "#000000",
        inputBackgroundColor: "#FFFFFF",
        inputBorderColor: "#000000",
        focusBorderColor: "#22C55E",
        submitBackgroundColor: "#22C55E",
        submitTextColor: "#000000",
        placeholderTextColor: "#6B7280"
      },
      typography: {
        fontFamily: "Space Grotesk",
        isGoogleFont: true
      },
      inputSettings: {
        borderRadius: 8,
        borderWidth: 2
      },
      globalSettings: {
        wrapperMaxWidth: "460px",
        formBorderRadius: 16,
        formPadding: { "top": 60, "left": 40, "right": 40, "bottom": 60 },
        previewShadow: {
          color: "#000000",
          offsetY: 8,
          blur: 0,
          offsetX: 8
        }
      }
    }
  },
  "newsletter-style-27": {
    name: "Modern Split Newsletter",
    description: "Professional split-layout design with image cover and clean form area.",
    category: "newsletter",
    preview: "bg-gray-50",
    previewImage: "/images/template/template-style-34.webp",
    icon: "fas fa-columns",
    fields: [
      {
        "id": "newsletter-27-split-grid",
        "name": "Split Layout",
        "type": "grid",
        "columnCount": 2,
        "columnWidths": "equal",
        "borderRadius": 24,
        "padding": { "top": 0, "right": 0, "bottom": 0, "left": 0 },
        "margin": { "top": 0, "right": 0, "bottom": 0, "left": 0 },
        "columnPaddings": {
          "column1": { "top": 0, "left": 0, "right": 0, "bottom": 0 },
          "column2": { "top": 60, "left": 40, "right": 40, "bottom": 60 }
        },
        "columnBackgrounds": {
          "column1": {
            "backgroundColor": "#4F46E5",
            "backgroundImageUrl": "/images/template/modern-mesh-bg.webp",
            "backgroundImageSize": "cover",
            "backgroundImagePosition": "center"
          },
          "column2": {
            "backgroundColor": "#FFFFFF"
          }
        },
        "columns": {
          "column1": [
            {
              "id": "newsletter-27-overlay-text",
              "name": "Overlay Text",
              "type": "static-content",
              "label": "Overlay",
              "content": "<div style='height:100%;display:flex;align-items:center;justify-content:center;color:white;text-align:center;'><div><h2 style='font-size:32px;font-weight:700;margin:0;'>PREMIUM<br/>ACCESS</h2><p style='opacity:0.8;margin-top:8px;'>Join the inner circle</p></div></div>",
              "contentType": "html",
              "padding": { "top": 40, "right": 40, "bottom": 40, "left": 40 },
              "margin": { "top": 0, "right": 0, "bottom": 0, "left": 0 }
            }
          ],
          "column2": [
            {
              "id": "newsletter-27-heading",
              "name": "Heading",
              "type": "static-content",
              "label": "Heading",
              "content": "Get Started",
              "contentType": "heading2",
              "textStyle": { "bold": true },
              "textColor": "#1F2937",
              "textAlign": "left",
              "fontSize": 28,
              "lineHeight": 1.2,
              "margin": { "top": 0, "right": 0, "bottom": 12, "left": 0 }
            },
            {
              "id": "newsletter-27-desc",
              "name": "Description",
              "type": "static-content",
              "label": "Description",
              "content": "Sign up to receive updates and free resources delivered to your inbox.",
              "contentType": "paragraph",
              "textColor": "#6B7280",
              "textAlign": "left",
              "fontSize": 14,
              "lineHeight": 1.5,
              "margin": { "top": 0, "right": 0, "bottom": 32, "left": 0 }
            },
            {
              "id": "newsletter-27-email",
              "name": "Email",
              "type": "email",
              "label": "Email",
              "required": true,
              "placeholder": "Enter your email",
              "labelVisibility": "hidden",
              "padding": { "top": 14, "right": 16, "bottom": 14, "left": 16 },
              "margin": { "top": 0, "right": 0, "bottom": 16, "left": 0 }
            },
            {
              "id": "newsletter-27-submit",
              "name": "Submit",
              "type": "submit",
              "label": "Subscribe",
              "padding": { "top": 14, "right": 24, "bottom": 14, "left": 24 },
              "margin": { "top": 0, "right": 0, "bottom": 0, "left": 0 },
              "noMarginForOuterDiv": true,
              "fieldIcon": "fas fa-arrow-right",
              "iconPosition": "right"
            }
          ]
        }
      }
    ],
    styling: {
      colors: {
        primaryColor: "#4F46E5",
        backgroundColor: "#FFFFFF",
        backgroundImageUrl: "",
        primaryTextColor: "#1F2937",
        inputBackgroundColor: "#F9FAFB",
        inputBorderColor: "#E5E7EB",
        focusBorderColor: "#4F46E5",
        submitBackgroundColor: "#4F46E5",
        submitTextColor: "#FFFFFF",
        placeholderTextColor: "#9CA3AF"
      },
      typography: {
        fontFamily: "Inter",
        isGoogleFont: true
      },
      inputSettings: {
        borderRadius: 8,
        borderWidth: 1
      },
      globalSettings: {
        wrapperMaxWidth: "900px",
        formBorderRadius: 24,
        formPadding: { "top": 0, "left": 0, "right": 0, "bottom": 0 },
        previewShadow: {
          color: "rgba(0,0,0,0.1)",
          offsetY: 10,
          blur: 30,
          offsetX: 0
        }
      }
    }
  },
  "newsletter-style-28": {
    name: "Gradient Hero Newsletter",
    description: "Modern design featuring trendy gradient typography and soft glowing shadows.",
    category: "newsletter",
    preview: "bg-gray-50",
    previewImage: "/images/template/template-style-35.webp",
    icon: "fas fa-paper-plane",
    fields: [
      {
        "id": "newsletter-28-icon",
        "name": "Icon",
        "type": "static-content",
        "content": "<div style='display:flex;justify-content:center;margin-bottom:20px;'><div style='background:linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%);padding:12px;border-radius:16px;color:white;box-shadow:0 10px 25px -5px rgba(139, 92, 246, 0.5);'><svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><line x1='22' y1='2' x2='11' y2='13'></line><polygon points='22 2 15 22 11 13 2 9 22 2'></polygon></svg></div></div>",
        "contentType": "html"
      },
      {
        "id": "newsletter-28-heading",
        "name": "Heading",
        "type": "static-content",
        "content": "<h2 style='font-size:32px;font-weight:800;text-align:center;margin:0 0 10px 0;background:linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;color:transparent;'>FUTURE READY</h2>",
        "contentType": "html"
      },
      {
        "id": "newsletter-28-desc",
        "name": "Description",
        "type": "static-content",
        "content": "Stay ahead of the curve. Weekly insights on design and technology.",
        "contentType": "paragraph",
        "textColor": "#6B7280",
        "textAlign": "center",
        "fontSize": 16,
        "lineHeight": 1.6,
        "margin": { "top": 0, "right": 0, "bottom": 32, "left": 0 }
      },
      {
        "id": "newsletter-28-email",
        "name": "Email",
        "type": "email",
        "required": true,
        "placeholder": "Enter your email",
        "labelVisibility": "hidden",
        "padding": { "top": 16, "right": 20, "bottom": 16, "left": 20 },
        "margin": { "top": 0, "right": 0, "bottom": 16, "left": 0 }
      },
      {
        "id": "newsletter-28-submit",
        "name": "Submit",
        "type": "submit",
        "label": "Subscribe Now",
        "padding": { "top": 16, "right": 20, "bottom": 16, "left": 20 },
        "margin": { "top": 0, "right": 0, "bottom": 0, "left": 0 },
        "noMarginForOuterDiv": true
      }
    ],
    styling: {
      colors: {
        primaryColor: "#8B5CF6",
        backgroundColor: "#FFFFFF",
        primaryTextColor: "#1F2937",
        inputBackgroundColor: "#F9FAFB",
        inputBorderColor: "#E5E7EB",
        focusBorderColor: "#8B5CF6",
        submitBackgroundColor: "#8B5CF6",
        submitTextColor: "#FFFFFF",
        placeholderTextColor: "#9CA3AF"
      },
      typography: {
        fontFamily: "Inter",
        isGoogleFont: true
      },
      inputSettings: {
        borderRadius: 12,
        borderWidth: 1
      },
      globalSettings: {
        wrapperMaxWidth: "440px",
        formBorderRadius: 24,
        formPadding: { "top": 48, "left": 40, "right": 40, "bottom": 48 },
        previewShadow: {
          color: "rgba(139, 92, 246, 0.15)",
          offsetY: 20,
          blur: 40,
          offsetX: 0
        }
      }
    }
  },
  "newsletter-style-29": {
    name: "VIP Access Newsletter",
    description: "Exclusive dark-themed design for premium memberships.",
    category: "newsletter",
    preview: "bg-slate-900",
    previewImage: "/images/template/template-style-36.webp",
    icon: "fas fa-lock",
    fields: [
      {
        "id": "newsletter-29-icon",
        "name": "Icon",
        "type": "static-content",
        "content": "<div style='display:flex;justify-content:center;margin-bottom:24px;'><div style='background:rgba(217, 119, 6, 0.1);padding:16px;border-radius:50%;border:1px solid rgba(217, 119, 6, 0.3);color:#D97706;'><svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><rect x='3' y='11' width='18' height='11' rx='2' ry='2'></rect><path d='M7 11V7a5 5 0 0 1 10 0v4'></path></svg></div></div>",
        "contentType": "html"
      },
      {
        "id": "newsletter-29-heading",
        "name": "Heading",
        "type": "static-content",
        "content": "PRIVATE LIST",
        "contentType": "heading2",
        "textStyle": { "bold": true },
        "textColor": "#FFFFFF",
        "textAlign": "center",
        "fontSize": 20,
        "letterSpacing": 4,
        "margin": { "top": 0, "right": 0, "bottom": 12, "left": 0 }
      },
      {
        "id": "newsletter-29-desc",
        "name": "Description",
        "type": "static-content",
        "content": "Members-only updates. Secure your position.",
        "contentType": "paragraph",
        "textColor": "#9CA3AF",
        "textAlign": "center",
        "fontSize": 14,
        "margin": { "top": 0, "right": 0, "bottom": 32, "left": 0 }
      },
      {
        "id": "newsletter-29-email",
        "name": "Email",
        "type": "email",
        "required": true,
        "placeholder": "EMAIL ADDRESS",
        "labelVisibility": "hidden",
        "padding": { "top": 14, "right": 16, "bottom": 14, "left": 16 },
        "margin": { "top": 0, "right": 0, "bottom": 24, "left": 0 }
      },
      {
        "id": "newsletter-29-submit",
        "name": "Submit",
        "type": "submit",
        "label": "REQUEST ACCESS",
        "padding": { "top": 14, "right": 24, "bottom": 14, "left": 24 },
        "margin": { "top": 0, "right": 0, "bottom": 0, "left": 0 },
        "noMarginForOuterDiv": true
      }
    ],
    styling: {
      colors: {
        primaryColor: "#D97706",
        backgroundColor: "#171717",
        primaryTextColor: "#FFFFFF",
        inputBackgroundColor: "#262626",
        inputBorderColor: "#404040",
        focusBorderColor: "#D97706",
        submitBackgroundColor: "#D97706",
        submitTextColor: "#FFFFFF",
        placeholderTextColor: "#737373"
      },
      typography: {
        fontFamily: "Inter",
        isGoogleFont: true
      },
      inputSettings: {
        borderRadius: 4,
        borderWidth: 1
      },
      globalSettings: {
        wrapperMaxWidth: "420px",
        formBorderRadius: 8,
        formPadding: { "top": 48, "left": 40, "right": 40, "bottom": 48 },
        previewShadow: {
          color: "rgba(0,0,0,0.5)",
          offsetY: 20,
          blur: 40,
          offsetX: 0
        }
      }
    }
  },
  "newsletter-style-1": {
    "name": "Dawn Minimal Inline Newsletter",
    "description": "Ultra-clean minimalist newsletter subscription form matching modern store themes with inline submit arrow",
    "category": "newsletter",
    "preview": "bg-white",
    "previewImage": "/images/template/newsletter-style-1.webp",
    "icon": "fas fa-newspaper",
    "styling": {
      "colors": {
        "backgroundColor": "#FFFFFF",
        "background": "#FFFFFF",
        "primaryTextColor": "#18181B",
        "inputBackgroundColor": "#FFFFFF",
        "inputBorderColor": "#D1D5DB",
        "hoverBorderColor": "#6B7280",
        "focusBorderColor": "#18181B",
        "placeholderTextColor": "#9CA3AF"
      },
      "typography": {
        "fontFamily": "Georgia, serif",
        "isGoogleFont": false
      },
      "inputSettings": {
        "borderWidth": 1,
        "borderRadius": 8,
        "inputBorderColor": "#D1D5DB",
        "hoverBorderColor": "#6B7280",
        "focusBorderColor": "#18181B",
        "inputBackgroundColor": "#FFFFFF"
      },
      "globalSettings": {
        "labelPlacement": "top",
        "descriptionPlacement": "below",
        "wrapperMaxWidth": "500px",
        "wrapperMaxWidthUnit": "px",
        "formPadding": { "top": 36, "right": 28, "bottom": 36, "left": 28 },
        "formMargin": { "top": 0, "right": 0, "bottom": 0, "left": 0 },
        "formBackgroundColor": "#FFFFFF",
        "formBorderColor": "#E5E7EB",
        "formBorderWidth": 0,
        "formBorderRadius": 16,
        "formBoxShadow": "0 4px 20px -2px rgba(0, 0, 0, 0.05)"
      }
    },
    "settings": {
      "formMaxWidth": 500,
      "wrapperMaxWidth": "500px",
      "wrapperMaxWidthUnit": "px",
      "formPadding": {
        "top": 36,
        "right": 28,
        "bottom": 36,
        "left": 28
      },
      "formMargin": {
        "top": 0,
        "right": "auto",
        "bottom": 0,
        "left": "auto"
      },
      "formBackgroundColor": "#FFFFFF",
      "formBorderColor": "#E5E7EB",
      "formBorderWidth": 0,
      "formBorderRadius": 16,
      "formBoxShadow": "0 4px 20px -2px rgba(0, 0, 0, 0.05)",
      "submitButtonAlignment": "center"
    },
    "fields": [
      {
        "id": "newsletter-1-heading",
        "name": "Static Content",
        "type": "static-content",
        "label": "Heading",
        "content": "Subscribe to our emails",
        "contentType": "heading2",
        "textStyle": {
          "bold": false,
          "italic": false,
          "underline": false
        },
        "textColor": "#18181B",
        "backgroundColor": "transparent",
        "textAlign": "center",
        "fontSize": 28,
        "fontFamily": "Georgia, serif",
        "lineHeight": 1.2,
        "padding": {
          "top": 0,
          "right": 0,
          "bottom": 0,
          "left": 0
        },
        "margin": {
          "top": 0,
          "right": 0,
          "bottom": 8,
          "left": 0
        }
      },
      {
        "id": "newsletter-1-description",
        "name": "Static Content",
        "type": "static-content",
        "label": "Description",
        "content": "Be the first to know about new collections and exclusive offers.",
        "contentType": "paragraph",
        "textStyle": {
          "bold": false,
          "italic": true,
          "underline": false
        },
        "textColor": "#52525B",
        "backgroundColor": "transparent",
        "textAlign": "center",
        "fontSize": 14,
        "fontFamily": "Georgia, serif",
        "lineHeight": 1.5,
        "padding": {
          "top": 0,
          "right": 0,
          "bottom": 0,
          "left": 0
        },
        "margin": {
          "top": 0,
          "right": 0,
          "bottom": 24,
          "left": 0
        }
      },
      {
        "id": "newsletter-1-email",
        "name": "Email",
        "type": "email",
        "label": "Email",
        "required": true,
        "placeholder": "Email",
        "fontFamily": "Georgia, serif",
        "buttonPlacement": "inside",
        "inlineSubmitArrow": true,
        "labelVisibility": "hidden",
        "borderRadius": 8,
        "inputBorderColor": "#D1D5DB",
        "hoverBorderColor": "#6B7280",
        "focusBorderColor": "#18181B",
        "inputBackgroundColor": "#FFFFFF",
        "textColor": "#18181B",
        "padding": {
          "top": 0,
          "right": 0,
          "bottom": 0,
          "left": 0
        },
        "margin": {
          "top": 0,
          "right": 0,
          "bottom": 0,
          "left": 0
        }
      }
    ]
  },
  "newsletter-style-2": {
    "name": "Luxury Boutique VIP Newsletter",
    "description": "High-end pill-shaped newsletter subscription form for luxury, boutique, and jewelry stores",
    "category": "newsletter",
    "preview": "bg-slate-50",
    "previewImage": "/images/template/newsletter-style-2.webp",
    "icon": "fas fa-crown",
    "isDisabled": true,
    "styling": {
      "colors": {
        "backgroundColor": "#FFFFFF",
        "background": "#FFFFFF",
        "primaryTextColor": "#18181B",
        "inputBackgroundColor": "#FFFFFF",
        "inputBorderColor": "#CBD5E1",
        "hoverBorderColor": "#94A3B8",
        "focusBorderColor": "#18181B",
        "placeholderTextColor": "#94A3B8"
      },
      "typography": {
        "fontFamily": "Playfair Display, serif",
        "isGoogleFont": true
      },
      "inputSettings": {
        "borderWidth": 1,
        "borderRadius": 9999,
        "inputBorderColor": "#CBD5E1",
        "hoverBorderColor": "#94A3B8",
        "focusBorderColor": "#18181B",
        "inputBackgroundColor": "#FFFFFF"
      },
      "globalSettings": {
        "labelPlacement": "top",
        "descriptionPlacement": "below",
        "wrapperMaxWidth": "560px",
        "wrapperMaxWidthUnit": "px",
        "formPadding": { "top": 48, "right": 40, "bottom": 48, "left": 40 },
        "formMargin": { "top": 0, "right": 0, "bottom": 0, "left": 0 },
        "formBackgroundColor": "#FFFFFF",
        "formBorderColor": "transparent",
        "formBorderWidth": 0,
        "formBorderRadius": 24,
        "formBoxShadow": "0 10px 25px -5px rgba(0, 0, 0, 0.04), 0 8px 10px -6px rgba(0, 0, 0, 0.04)"
      }
    },
    "settings": {
      "formMaxWidth": 560,
      "wrapperMaxWidth": "560px",
      "wrapperMaxWidthUnit": "px",
      "formPadding": {
        "top": 48,
        "right": 40,
        "bottom": 48,
        "left": 40
      },
      "formMargin": {
        "top": 0,
        "right": "auto",
        "bottom": 0,
        "left": "auto"
      },
      "formBackgroundColor": "#FFFFFF",
      "formBorderColor": "transparent",
      "formBorderWidth": 0,
      "formBorderRadius": 24,
      "formBoxShadow": "0 10px 25px -5px rgba(0, 0, 0, 0.04), 0 8px 10px -6px rgba(0, 0, 0, 0.04)",
      "submitButtonAlignment": "full"
    },
    "fields": [
      {
        "id": "newsletter-2-vip-badge",
        "name": "Static Content",
        "type": "static-content",
        "label": "VIP Badge",
        "content": "VIP MEMBERSHIP",
        "contentType": "paragraph",
        "textStyle": {
          "bold": true,
          "italic": false,
          "underline": false
        },
        "textColor": "#9333EA",
        "backgroundColor": "transparent",
        "textAlign": "center",
        "fontSize": 11,
        "fontWeight": 800,
        "fontFamily": "Inter, sans-serif",
        "letterSpacing": 3,
        "padding": {
          "top": 0,
          "right": 0,
          "bottom": 0,
          "left": 0
        },
        "margin": {
          "top": 0,
          "right": 0,
          "bottom": 8,
          "left": 0
        }
      },
      {
        "id": "newsletter-2-heading",
        "name": "Static Content",
        "type": "static-content",
        "label": "Heading",
        "content": "Join The Private Club",
        "contentType": "heading2",
        "textStyle": {
          "bold": true,
          "italic": false,
          "underline": false
        },
        "textColor": "#18181B",
        "backgroundColor": "transparent",
        "textAlign": "center",
        "fontSize": 32,
        "fontWeight": 800,
        "fontFamily": "Playfair Display, serif",
        "isGoogleFont": true,
        "lineHeight": 1.2,
        "padding": {
          "top": 0,
          "right": 0,
          "bottom": 0,
          "left": 0
        },
        "margin": {
          "top": 0,
          "right": 0,
          "bottom": 12,
          "left": 0
        }
      },
      {
        "id": "newsletter-2-description",
        "name": "Static Content",
        "type": "static-content",
        "label": "Description",
        "content": "Receive private invitations, early collection previews,\nand seasonal champagne drops.",
        "contentType": "paragraph",
        "textStyle": {
          "bold": false,
          "italic": false,
          "underline": false
        },
        "textColor": "#64748B",
        "backgroundColor": "transparent",
        "textAlign": "center",
        "fontSize": 14,
        "fontFamily": "Inter, sans-serif",
        "lineHeight": 1.5,
        "padding": {
          "top": 0,
          "right": 0,
          "bottom": 0,
          "left": 0
        },
        "margin": {
          "top": 0,
          "right": 0,
          "bottom": 32,
          "left": 0
        }
      },
      {
        "id": "newsletter-2-grid",
        "name": "Pill Email Grid",
        "type": "grid",
        "width": "100%",
        "columnCount": 2,
        "columnWidths": "custom",
        "customColumnWidths": [70, 30],
        "columnPaddings": {
          "column1": { "top": 0, "right": 4, "bottom": 0, "left": 0 },
          "column2": { "top": 0, "right": 0, "bottom": 0, "left": 4 }
        },
        "columns": {
          "column1": [
            {
              "id": "newsletter-2-email",
              "name": "Email",
              "type": "email",
              "label": "Email",
              "required": true,
              "placeholder": "Enter your email address...",
              "labelVisibility": "hidden",
              "borderRadius": 9999,
              "fieldBorderRadius": 9999,
              "inputBorderColor": "#CBD5E1",
              "hoverBorderColor": "#94A3B8",
              "focusBorderColor": "#18181B",
              "placeholderTextColor": "#94A3B8",
              "inputBackgroundColor": "#FFFFFF",
              "textColor": "#18181B",
              "fontSize": 12,
              "fontFamily": "Inter, sans-serif",
              "width": "100%",
              "padding": {
                "top": 0,
                "right": 0,
                "bottom": 0,
                "left": 0
              },
              "margin": {
                "top": 0,
                "right": 0,
                "bottom": 0,
                "left": 0
              }
            }
          ],
          "column2": [
            {
              "id": "newsletter-2-submit",
              "name": "SUBSCRIBE",
              "label": "SUBSCRIBE",
              "buttonText": "SUBSCRIBE",
              "type": "submit",
              "submitButtonAlignment": "full",
              "borderRadius": 9999,
              "fieldBorderRadius": 9999,
              "backgroundColor": "#18181B",
              "textColor": "#FFFFFF",
              "fontSize": 12,
              "fontWeight": 700,
              "labelFontWeight": 700,
              "fontFamily": "Inter, sans-serif",
              "letterSpacing": 1.2,
              "width": "100%",
              "padding": {
                "top": 0,
                "right": 0,
                "bottom": 0,
                "left": 0
              },
              "margin": {
                "top": 0,
                "right": 0,
                "bottom": 0,
                "left": 0
              }
            }
          ]
        },
        "padding": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "margin": {
          "top": 0,
          "left": 0,
          "right": 0,
          "bottom": 0
        },
        "backgroundColor": "transparent",
        "borderColor": "transparent",
        "borderWidth": 0,
        "borderRadius": 0
      }
    ]
  },
  "newsletter-style-3": {
  "name": "15% Discount Incentive Newsletter",
  "description": "High-converting newsletter signup with instant discount code reveal and a welcome coupon",
  "category": "newsletter",
  "preview": "bg-emerald-50",
  "previewImage": "/images/template/newsletter-style-3.webp",
  "icon": "fas fa-gift",
  "isDisabled": true,
  "settings": {
    "formMaxWidth": 500,
    "formPadding": {
      "top": 32,
      "right": 24,
      "bottom": 32,
      "left": 24
    },
    "formMargin": {
      "top": 0,
      "right": "auto",
      "bottom": 0,
      "left": "auto"
    },
    "formBackgroundColor": "transparent",
    "formBorderColor": "transparent",
    "formBorderWidth": 0,
    "formBorderRadius": 0
  },
  "fields": [
    {
      "id": "newsletter-3-badge",
      "name": "Static Content",
      "type": "static-content",
      "label": "Promo Badge",
      "content": "🎉 GET 15% OFF YOUR FIRST ORDER",
      "contentType": "paragraph",
      "textStyle": {
        "bold": true,
        "italic": false,
        "underline": false
      },
      "textColor": "#065F46",
      "backgroundColor": "#D1FAE5",
      "textAlign": "center",
      "fontSize": 11,
      "borderRadius": 9999,
      "padding": {
        "top": 4,
        "right": 14,
        "bottom": 4,
        "left": 14
      },
      "margin": {
        "top": 0,
        "right": "auto",
        "bottom": 12,
        "left": "auto"
      }
    },
    {
      "id": "newsletter-3-heading",
      "name": "Static Content",
      "type": "static-content",
      "label": "Heading",
      "content": "Never Miss a Secret Drop",
      "contentType": "heading2",
      "textStyle": {
        "bold": true,
        "italic": false,
        "underline": false
      },
      "textColor": "#18181B",
      "backgroundColor": "transparent",
      "textAlign": "center",
      "fontSize": 24,
      "fontWeight": 900,
      "lineHeight": 1.2,
      "padding": {
        "top": 0,
        "right": 0,
        "bottom": 0,
        "left": 0
      },
      "margin": {
        "top": 0,
        "right": 0,
        "bottom": 8,
        "left": 0
      }
    },
    {
      "id": "newsletter-3-description",
      "name": "Static Content",
      "type": "static-content",
      "label": "Description",
      "content": "Instant coupon code sent directly to your inbox upon signup.",
      "contentType": "paragraph",
      "textStyle": {
        "bold": false,
        "italic": false,
        "underline": false
      },
      "textColor": "#71717A",
      "backgroundColor": "transparent",
      "textAlign": "center",
      "fontSize": 12,
      "lineHeight": 1.5,
      "padding": {
        "top": 0,
        "right": 0,
        "bottom": 0,
        "left": 0
      },
      "margin": {
        "top": 0,
        "right": 0,
        "bottom": 24,
        "left": 0
      }
    },
    {
      "id": "newsletter-3-grid",
      "name": "Email & Discount Button Grid",
      "type": "grid",
      "width": "100%",
      "columns": {
        "column1": [
          {
            "id": "newsletter-3-email",
            "name": "Email",
            "type": "email",
            "label": "Email",
            "required": true,
            "placeholder": "Enter your email to get 15% off...",
            "labelVisibility": "hidden",
            "borderRadius": 12,
            "inputBorderColor": "#D1D5DB",
            "inputBackgroundColor": "#FFFFFF",
            "textColor": "#18181B",
            "fontSize": 13,
            "padding": {
              "top": 14,
              "right": 16,
              "bottom": 14,
              "left": 16
            },
            "margin": {
              "top": 0,
              "right": 0,
              "bottom": 0,
              "left": 0
            }
          }
        ],
        "column2": [
          {
            "id": "newsletter-3-submit",
            "name": "Submit",
            "type": "submit",
            "label": "Claim 15% Off →",
            "borderRadius": 12,
            "backgroundColor": "#059669",
            "textColor": "#FFFFFF",
            "fontSize": 13,
            "fontWeight": 900,
            "padding": {
              "top": 14,
              "right": 20,
              "bottom": 14,
              "left": 20
            },
            "margin": {
              "top": 0,
              "right": 0,
              "bottom": 0,
              "left": 0
            }
          }
        ]
      },
      "columnWidths": "wide-narrow",
      "padding": {
        "top": 0,
        "left": 0,
        "right": 0,
        "bottom": 0
      },
      "margin": {
        "top": 0,
        "left": 0,
        "right": 0,
        "bottom": 0
      },
      "backgroundColor": "transparent",
      "borderColor": "transparent",
      "borderWidth": 0,
      "borderRadius": 0
    }
  ]
},
  "newsletter-style-4": {
  "name": "Name & Email Personalized Newsletter",
  "description": "2-field compact newsletter signup capturing first name and email for personalized email campaigns",
  "category": "newsletter",
  "preview": "bg-blue-50",
  "previewImage": "/images/template/newsletter-style-4.webp",
  "icon": "fas fa-paper-plane",
  "isDisabled": true,
  "settings": {
    "formMaxWidth": 500,
    "formPadding": {
      "top": 32,
      "right": 24,
      "bottom": 32,
      "left": 24
    },
    "formMargin": {
      "top": 0,
      "right": "auto",
      "bottom": 0,
      "left": "auto"
    },
    "formBackgroundColor": "transparent",
    "formBorderColor": "transparent",
    "formBorderWidth": 0,
    "formBorderRadius": 0
  },
  "fields": [
    {
      "id": "newsletter-4-heading",
      "name": "Static Content",
      "type": "static-content",
      "label": "Heading",
      "content": "Stay In The Loop",
      "contentType": "heading2",
      "textStyle": {
        "bold": true,
        "italic": false,
        "underline": false
      },
      "textColor": "#18181B",
      "backgroundColor": "transparent",
      "textAlign": "center",
      "fontSize": 24,
      "fontWeight": 700,
      "lineHeight": 1.2,
      "padding": {
        "top": 0,
        "right": 0,
        "bottom": 0,
        "left": 0
      },
      "margin": {
        "top": 0,
        "right": 0,
        "bottom": 8,
        "left": 0
      }
    },
    {
      "id": "newsletter-4-description",
      "name": "Static Content",
      "type": "static-content",
      "label": "Description",
      "content": "Get personalized styling advice and curated product releases weekly.",
      "contentType": "paragraph",
      "textStyle": {
        "bold": false,
        "italic": false,
        "underline": false
      },
      "textColor": "#71717A",
      "backgroundColor": "transparent",
      "textAlign": "center",
      "fontSize": 12,
      "lineHeight": 1.5,
      "padding": {
        "top": 0,
        "right": 0,
        "bottom": 0,
        "left": 0
      },
      "margin": {
        "top": 0,
        "right": 0,
        "bottom": 24,
        "left": 0
      }
    },
    {
      "id": "newsletter-4-grid",
      "name": "Name & Email Row Grid",
      "type": "grid",
      "width": "100%",
      "columns": {
        "column1": [
          {
            "id": "newsletter-4-name",
            "name": "Name",
            "type": "text",
            "label": "Name",
            "required": true,
            "placeholder": "Your Name",
            "labelVisibility": "hidden",
            "borderRadius": 12,
            "inputBorderColor": "#D1D5DB",
            "inputBackgroundColor": "#FFFFFF",
            "textColor": "#18181B",
            "fontSize": 13,
            "padding": {
              "top": 12,
              "right": 14,
              "bottom": 12,
              "left": 14
            },
            "margin": {
              "top": 0,
              "right": 0,
              "bottom": 0,
              "left": 0
            }
          }
        ],
        "column2": [
          {
            "id": "newsletter-4-email",
            "name": "Email",
            "type": "email",
            "label": "Email",
            "required": true,
            "placeholder": "Your Email",
            "labelVisibility": "hidden",
            "borderRadius": 12,
            "inputBorderColor": "#D1D5DB",
            "inputBackgroundColor": "#FFFFFF",
            "textColor": "#18181B",
            "fontSize": 13,
            "padding": {
              "top": 12,
              "right": 14,
              "bottom": 12,
              "left": 14
            },
            "margin": {
              "top": 0,
              "right": 0,
              "bottom": 0,
              "left": 0
            }
          }
        ]
      },
      "columnWidths": "even",
      "padding": {
        "top": 0,
        "left": 0,
        "right": 0,
        "bottom": 0
      },
      "margin": {
        "top": 0,
        "left": 0,
        "right": 0,
        "bottom": 12
      },
      "backgroundColor": "transparent",
      "borderColor": "transparent",
      "borderWidth": 0,
      "borderRadius": 0
    },
    {
      "id": "newsletter-4-submit",
      "name": "Submit",
      "type": "submit",
      "label": "JOIN THE NEWSLETTER ✈",
      "borderRadius": 12,
      "backgroundColor": "#2563EB",
      "textColor": "#FFFFFF",
      "fontSize": 12,
      "fontWeight": 700,
      "letterSpacing": 1,
      "width": "100%",
      "padding": {
        "top": 14,
        "right": 24,
        "bottom": 14,
        "left": 24
      },
      "margin": {
        "top": 0,
        "right": 0,
        "bottom": 0,
        "left": 0
      }
    }
  ]
}
};

// Helper function to get template by ID
export const getTemplateById = (templateId) => {
  return TEMPLATE_CONFIGURATIONS[templateId] || null;
};

// Helper function to get all templates
export const getAllTemplates = () => {
  return Object.entries(TEMPLATE_CONFIGURATIONS).map(([id, template]) => ({
    id,
    ...template
  }));
};

// Helper function to get templates by category
export const getTemplatesByCategory = (category) => {
  return Object.entries(TEMPLATE_CONFIGURATIONS)
    .filter(([id, template]) => template.category === category)
    .map(([id, template]) => ({
      id,
      ...template
    }));
};


// Define template categories (categories without templates are not shown)
export const TEMPLATE_CATEGORIES = [
  { id: "all", name: "All Templates", icon: "FileText", description: "Browse all available templates" },
  { id: "contact", name: "Contact Form", icon: "Mail", description: "Professional contact and inquiry forms" },
  { id: "newsletter", name: "Newsletter", icon: "Newspaper", description: "Email subscription and newsletter forms" },
  { id: "survey", name: "Survey", icon: "ClipboardList", description: "Survey and feedback collection forms" },
  { id: "register", name: "Register", icon: "UserPlus", description: "User registration and account creation forms" },
  { id: "wholesale", name: "Wholesale", icon: "Package", description: "B2B wholesale order and business forms" },
  { id: "warranty", name: "Warranty", icon: "Shield", description: "Product warranty registration and claim forms" },
  { id: "booking", name: "Booking", icon: "Calendar", description: "Appointment, reservation, and booking forms" }
];

// Template category mapping
export const TEMPLATE_CATEGORY_MAP = {
  blank: "all",
  "contact-style-1": "contact",
  "contact-style-2": "contact",
  "contact-style-3": "contact",
  "contact-style-4": "contact",
  "contact-style-5": "contact",
  "contact-style-6": "contact",
  "contact-style-7": "contact",
  "contact-style-8": "contact",
  "contact-style-9": "newsletter",
  "contact-style-10": "contact",
  "contact-style-11": "contact",
  "contact-style-12": "newsletter",
  "contact-style-13": "newsletter",
  "contact-style-14": "newsletter",
  "contact-style-15": "contact",
  "newsletter-style-1": "newsletter",
  "newsletter-style-2": "newsletter",
  "newsletter-style-3": "newsletter",
  "newsletter-style-4": "newsletter",
  "newsletter-style-19": "newsletter",
  "newsletter-style-20": "newsletter",
  "newsletter-style-21": "newsletter",
  "newsletter-style-22": "newsletter",
  "newsletter-style-23": "newsletter",
  "newsletter-style-24": "newsletter",
  "newsletter-style-25": "newsletter",
  "newsletter-style-26": "newsletter",
  "newsletter-style-27": "newsletter",
  "newsletter-style-28": "newsletter",
  "newsletter-style-29": "newsletter",
  "register-style-16": "register",
  "register-style-17": "register",
  "register-style-18": "register",
  "wholesale-style-1": "wholesale",
  "wholesale-style-2": "wholesale",
  "wholesale-style-3": "wholesale",
  "warranty-style-1": "warranty",
  "warranty-style-2": "warranty",
  "booking-style-1": "booking",
  "booking-style-2": "booking"
};

// Preferred order by category
export const PREFERRED_BY_CATEGORY = {
  all: ['blank', 'contact-style-15', 'newsletter-style-1', 'register-style-18', 'wholesale-style-3'],
  contact: ['contact-style-15', 'contact-style-1', 'contact-style-2', 'contact-style-3'],
  register: ['register-style-18', 'register-style-16', 'register-style-17'],
  newsletter: ['newsletter-style-1', 'newsletter-style-21', 'newsletter-style-19'],
  wholesale: ['wholesale-style-3', 'wholesale-style-1', 'wholesale-style-2'],
  warranty: ['warranty-style-1', 'warranty-style-2'],
  booking: ['booking-style-1', 'booking-style-2']
};
