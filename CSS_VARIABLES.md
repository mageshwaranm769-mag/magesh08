/* =====================================================
   VEEDUFIND CSS VARIABLES QUICK REFERENCE
   ===================================================== */

:root {
  /* ============ PRIMARY COLORS ============ */
  --color-background: #FFFFFF;           /* Pure white background */
  --color-primary-pink: #FF00AA;         /* Vibrant neon pink */
  --color-primary-blue: #4F7CFF;         /* Electric blue */
  --color-accent-purple: #8B5CF6;        /* Rich purple */
  --color-text-white: #1F2937;           /* Dark gray text */
  --color-text-gray: #6B7280;            /* Medium gray text */
  
  /* ============ LIGHT THEME VARIANTS ============ */
  --color-dark-panel: #F3F4F6;           /* Light panel */
  --color-dark-elevated: #E5E7EB;        /* Elevated light */
  --color-dark-hover: #D1D5DB;           /* Interactive light */
  --color-border-subtle: #E5E7EB;        /* Soft border */
  --color-border-neon: #D1D5DB;          /* Light border */
  
  /* ============ LEGACY COMPATIBILITY ============ */
  --color-violet: #7c3aed;
  --color-magenta: #ff007f;
  --color-cyan: #00f0ff;
  --color-dark-slate: #050816;
  --color-slate-900: #0F1422;
  
  /* ============ NEON ACCENT COLORS ============ */
  --neon-pink: #FF00AA;
  --neon-blue: #4F7CFF;
  --neon-purple: #8B5CF6;
  --neon-cyan: #00F0FF;
  --neon-magenta: #FF007F;
  
  /* ============ SHADOW & GLOW ============ */
  --shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.3);
  --shadow-md: 0 4px 16px rgba(0, 0, 0, 0.5);
  --shadow-lg: 0 8px 32px rgba(0, 0, 0, 0.7);
  --shadow-xl: 0 16px 48px rgba(0, 0, 0, 0.9);
  
  --glow-pink: 0 0 20px rgba(255, 0, 170, 0.4);
  --glow-blue: 0 0 20px rgba(79, 124, 255, 0.4);
  --glow-purple: 0 0 20px rgba(139, 92, 246, 0.4);
  --glow-cyan: 0 0 20px rgba(0, 240, 255, 0.4);
  
  /* ============ TRANSITIONS ============ */
  --transition-fast: 0.2s ease;
  --transition-base: 0.3s ease;
  --transition-slow: 0.5s ease;
  --transition-smooth: cubic-bezier(0.4, 0, 0.2, 1);
}

/* =====================================================
   CUSTOMIZATION EXAMPLES
   ===================================================== */

/* Example 1: Change primary pink to different shade */
/* :root {
  --color-primary-pink: #FF1493;  [Change neon pink]
} */

/* Example 2: Change background to lighter dark theme */
/* :root {
  --color-background: #0A0E1C;  [Slightly lighter navy]
} */

/* Example 3: Increase glow intensity */
/* :root {
  --glow-pink: 0 0 40px rgba(255, 0, 170, 0.8);  [Double intensity]
} */

/* Example 4: Faster transitions for snappier feel */
/* :root {
  --transition-base: 0.15s ease;
} */

/* Example 5: Slower animations for smoother feel */
/* :root {
  --transition-slow: 0.8s ease;
} */

/* =====================================================
   HOW TO USE THESE VARIABLES
   ===================================================== */

/*
  1. COLORS:
     background-color: var(--color-background);
     color: var(--color-text-white);
     
  2. SHADOWS:
     box-shadow: var(--shadow-md);
     
  3. GLOWS:
     box-shadow: var(--glow-pink);
     
  4. TRANSITIONS:
     transition: all var(--transition-base);
     
  5. COMBINATIONS:
     box-shadow: var(--glow-pink), var(--shadow-md);
*/

/* =====================================================
   PREDEFINED GRADIENTS (IN style.css)
   ===================================================== */

/*
  .bg-gradient-eye-catch
  → linear-gradient(135deg, #FF00AA → #8B5CF6 → #4F7CFF)
  
  .bg-gradient-pink-blue
  → linear-gradient(90deg, #FF00AA → #4F7CFF)
  
  .bg-gradient-purple-pink
  → linear-gradient(90deg, #8B5CF6 → #FF00AA)
  
  .bg-gradient-cyber
  → linear-gradient(135deg, dark theme colors)
  
  .bg-gradient-neon
  → linear-gradient(45deg, neon overlays)
  
  .bg-gradient-premium
  → linear-gradient(135deg, premium blend)
*/

/* =====================================================
   COLOR HEX CODES (QUICK COPY)
   ===================================================== */

/*
  Background:     #050816
  Neon Pink:      #FF00AA
  Electric Blue:  #4F7CFF
  Rich Purple:    #8B5CF6
  Text White:     #FFFFFF
  Text Gray:      #A1A1AA
  Ice Cyan:       #00F0FF
  Dark Panel:     #0F1422
  Dark Elevated:  #1A1F35
  Dark Hover:     #252B47
*/

/* =====================================================
   ANIMATION DURATIONS
   ===================================================== */

/*
  laser:          2s linear infinite
  float:          4s ease-in-out infinite
  pulse-glow:     3s ease-in-out infinite
  shimmer:        3s ease-in-out infinite
  neon-glow:      2s ease-in-out infinite
  particle-float: 4s linear infinite
  slide-in-*:     0.5s ease-out
  gradient-shift: 6s ease infinite
*/

/* =====================================================
   RESPONSIVE BREAKPOINTS (Tailwind)
   ===================================================== */

/*
  Mobile:    < 640px    (sm: 640px)
  Tablet:    640-1024px (md: 768px, lg: 1024px)
  Desktop:   1024-1280px (xl: 1280px)
  Ultra:     > 1280px   (2xl: 1536px)
*/

/* =====================================================
   BROWSER SUPPORT
   ===================================================== */

/*
  ✅ Chrome 90+
  ✅ Firefox 88+
  ✅ Safari 14+
  ✅ Edge 90+
  ⚠️  Mobile browsers (with webkit prefixes)
*/

/* =====================================================
   PERFORMANCE TIPS
   ===================================================== */

/*
  1. Use CSS variables instead of hardcoded values
  2. Combine multiple glows: box-shadow: var(--glow-pink), var(--shadow-md);
  3. Leverage transitions for smooth animations
  4. Use backdrop-blur for glassmorphism effect
  5. Apply transform for hardware acceleration
*/

/* =====================================================
   ACCESSIBILITY CONSIDERATIONS
   ===================================================== */

/*
  • @media (prefers-reduced-motion: reduce)
    → Disables all animations
    
  • @media (prefers-contrast: more)
    → Increases contrast for readability
    
  • @media (prefers-color-scheme: dark)
    → Optimizes for dark mode preference
    
  • Focus states on all interactive elements
  • Keyboard navigation support
  • Color not as only differentiator
*/

/* =====================================================
   DESIGN PHILOSOPHY
   ===================================================== */

/*
  ✨ PREMIUM:      Luxury fintech + real estate feel
  🚀 FUTURISTIC:   Cyberpunk + neon aesthetic
  🌙 DARK THEME:   Easy on eyes, modern appearance
  🎯 PROFESSIONAL: Clean, organized, business-ready
  📱 RESPONSIVE:   Mobile-first, works everywhere
  ♿ ACCESSIBLE:   WCAG compliant, inclusive design
  🎨 CUSTOMIZABLE: All colors via CSS variables
*/

/* =====================================================
   USAGE IN HTML/JSX
   ===================================================== */

/*
  <div class="card-premium glow-brand">
    <h2 class="text-heading-premium">Premium Title</h2>
    <p class="text-label-premium">Subtitle</p>
    <button class="btn-neon btn-neon-pink">Action</button>
  </div>
  
  <div style="
    background-color: var(--color-primary-pink);
    box-shadow: var(--glow-pink);
    transition: all var(--transition-smooth);
  ">Custom Element</div>
*/

/* =====================================================
   TAILWIND INTEGRATION
   ===================================================== */

/*
  Tailwind classes are available:
  - bg-gradient-eye-catch
  - text-gradient-eye-catch
  - glow-brand, glow-cyan, glow-blue, etc.
  - animate-laser, animate-float, animate-pulse-glow
  - card-premium, glass-card, glass-nav
  - btn-neon-pink, btn-neon-blue, btn-neon-outline
  - input-neon
  - shadow-neon-pink, shadow-neon-blue
*/

/* =====================================================
   EXTEND VARIABLES (If needed)
   ===================================================== */

/*
  // Add custom colors by updating :root
  :root {
    --color-custom-green: #00D966;
    --glow-custom: 0 0 20px rgba(0, 217, 102, 0.4);
  }
  
  // Then use in your CSS
  .custom-element {
    background: var(--color-custom-green);
    box-shadow: var(--glow-custom);
  }
*/

/* =====================================================
   VERSION & MAINTENANCE
   ===================================================== */

/*
  Version: 1.0
  Last Updated: May 2026
  Platform: VeeduFind Tamil Nadu Rental Properties
  Maintained By: Design System Team
  
  To update:
  1. Modify :root variables
  2. Test across breakpoints
  3. Verify accessibility
  4. Update documentation
*/

/* ===================================================== */
