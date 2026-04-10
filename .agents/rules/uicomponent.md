---
trigger: manual
---

{
  "rule_name": "soft_pastel_ui_component",
  "description": "Generate modern UI components with a soft pastel, rounded, friendly SaaS aesthetic with subtle tech feel (like macOS title bar buttons).",
  "apply_when": [
    "Creating new UI components",
    "Redesigning existing components",
    "Improving visual consistency",
    "Building modern SaaS or cozy app interfaces"
  ],
  "style": {
    "aesthetic": "clean, minimal, friendly",
    "palette": {
      "background": "#FFF7F8",
      "primary": "#F8C8DC",
      "secondary": "#CDEEDC",
      "accent": "#E6DDF7",
      "text": "#2F2F2F"
    },
    "border_radius": "rounded-[2.5rem]",
    "shadows": "shadow-sm, hover:shadow-md",
    "borders": "border-4 border-white",
    "background_style": "bg-pink-100 or soft pastel variants",
    "gradients": "very subtle, optional",
    "outline_style": "soft, low-contrast"
  },
  "typography": {
    "font_family": "sans-serif",
    "preferred_fonts": [
      "Inter",
      "Nunito",
      "DM Sans",
      "Poppins"
    ],
    "fallback_stack": "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
    "heading_weight": 500,
    "body_weight": 400,
    "line_height": 1.6
  },
  "layout": {
    "spacing": "generous (padding 16px–24px)",
    "grid": "aligned, balanced",
    "white_space": "high (airy feel)"
  },
  "components": {
    "container": {
      "class": "rounded-[2.5rem] bg-pink-100 border-4 border-white shadow-sm p-6",
      "background": "soft pastel",
      "padding": "20px"
    },
    "icons": {
      "style": "minimal, outline or soft filled",
      "size": "16–24px"
    }
  },
  "interactions": {
    "transition": "all 180ms ease-in-out",
    "hover": {
      "transform": "scale(1.03)",
      "shadow": "shadow-md",
      "color_shift": "slight pastel variation"
    }
  },
  "rules": [
    "Avoid sharp edges",
    "Avoid harsh shadows",
    "Avoid pure black text",
    "Avoid overly complex UI",
    "Maintain soft, friendly consistency"
  ],
  "output": {
    "quality": "production-ready",
    "spacing": "pixel-perfect",
    "style": "modern SaaS / cozy UI"
  }
}