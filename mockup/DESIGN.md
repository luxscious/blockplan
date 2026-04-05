```markdown
# Design System Strategy: Tactical Play

## 1. Overview & Creative North Star
**Creative North Star: "The Digital Architect’s Sandbox"**

This design system moves beyond the rigid, utilitarian nature of standard technical SaaS to embrace a philosophy of "Playful Precision." We are blending the rigorous logic of a technical creative tool with the tactile, modular joy of a voxel-based environment. 

The system rejects the "flat web" in favor of **Organic Brutalism**. We use heavy corner radii (`xl: 1.5rem`) to make technical tools feel approachable, and we break the traditional "boxed-in" SaaS grid through intentional asymmetry and tonal layering. The interface should feel like a physical workbench: clean, high-end, and composed of modular blocks that invite interaction.

---

## 2. Colors & Surface Philosophy

### The Tonal Palette
Our palette is rooted in the `surface` and `background` (#f5f7f2), providing a warm, limestone-neutral base that prevents the interface from feeling clinical. 

*   **Primary (#006b1b):** Our "Grass Green." Use this for core actions. To add "soul," never use it purely flat; apply a subtle linear gradient from `primary` to `primary_dim` to give the impression of light hitting a physical object.
*   **Secondary (#006096):** Our "Blueprint Blue." This is reserved for technical callouts, drafting states, and secondary navigation.

### The "No-Line" Rule
**Explicit Instruction:** Prohibit the use of 1px solid borders for sectioning. 
Visual boundaries must be created through background shifts. A `surface_container_low` section sitting on a `background` provides all the definition a user needs. We define space through mass, not outlines.

### Surface Hierarchy & Nesting
Treat the UI as a series of stacked, physical materials.
*   **Level 0 (Base):** `background` (#f5f7f2).
*   **Level 1 (Sections):** `surface_container` (#e6e9e4) for large layout blocks.
*   **Level 2 (Interactive Cards):** `surface_container_lowest` (#ffffff) to make them "pop" forward.
*   **Level 3 (Overlays):** Glassmorphic panels using `surface_bright` at 80% opacity with a 12px backdrop blur.

---

## 3. Typography: The Editorial Scale

We utilize a tri-font system to balance technicality with personality.

*   **The Hero (Space Grotesk):** Used for `display` and `headline` levels. Its quirky, geometric terminals mirror the "blocky" nature of the tool while maintaining a premium, architectural feel.
*   **The Workhorse (Inter):** Used for `title` and `body` scales. Inter provides the legibility required for a technical SaaS. Use `title-md` for card headers to ensure a clear visual anchor.
*   **The Label (Manrope):** Used for `label-md` and `label-sm`. Manrope’s slightly wider stance makes it perfect for uppercase metadata or "micro-copy" above input fields.

**Visual Hierarchy Tip:** Use `on_surface_variant` (#595c59) for body text to reduce eye strain, reserving `on_surface` (#2c2f2c) for high-priority headlines.

---

## 4. Elevation & Depth

### The Layering Principle
Depth is achieved through **Tonal Layering**. To elevate a component, do not automatically reach for a shadow. Instead, move it one step up the surface tier (e.g., placing a `surface_container_highest` item onto a `surface_container` background).

### Ambient Shadows
When a "floating" effect is required (such as a material selection popover), use an **Ambient Shadow**:
*   **Shadow:** `0px 20px 40px rgba(44, 47, 44, 0.06)`
*   The shadow color is derived from `on_surface` at a very low opacity, mimicking natural light rather than a "drop shadow" effect.

### The Ghost Border Fallback
If accessibility requirements demand a border, use the **Ghost Border**: `outline_variant` at 15% opacity. This provides a "suggestion" of an edge without breaking the soft aesthetic.

---

## 5. Components

### Block-Swatch (Signature Component)
A custom component for material selection.
*   **Structure:** A 48x48px square with a `md` radius.
*   **State:** When selected, the swatch does not get a thick border; instead, it gains a `primary` "halo" (a 2px glow using `primary_container`) and scales up by 5% to feel tactile.

### Buttons
*   **Primary:** Gradient fill (`primary` to `primary_dim`), `full` roundedness, and `on_primary` text. Use a soft `primary_container` shadow on hover.
*   **Secondary:** `surface_container_highest` background with `on_surface` text. No border.

### Form Elements
*   **Inputs:** Use `surface_container_lowest` for the field background. The focus state should not be a blue ring; instead, the background should shift to `surface_bright` and a 2px `primary` indicator should appear on the left edge of the input.
*   **Checkboxes:** Always use the `lg` (1rem) radius. A checked state should use the `primary` fill with a `white` checkmark.

### Cards & Lists
*   **Rule:** Forbid divider lines. 
*   Separate list items using 8px of vertical whitespace or by alternating background tones between `surface_container_low` and `surface_container`.

---

## 6. Do’s and Don'ts

### Do
*   **Do** use subtle voxel patterns (opacity 5%) in the background of hero sections to reinforce the technical "creative tool" vibe.
*   **Do** embrace white space. If a layout feels cramped, increase the padding to the next step in the spacing scale rather than adding a divider.
*   **Do** use `tertiary_container` (#10eafe) for "success" or "new feature" badges to provide a high-energy contrast to the green.

### Don't
*   **Don't** use pure black (#000000) for anything. It kills the "soft neutral" professional tone. Use `on_surface` (#2c2f2c).
*   **Don't** use sharp 90-degree corners. Even "square" elements should have at least a `sm` (0.25rem) radius to stay within the design system's DNA.
*   **Don't** stack more than three levels of surface containers. If you need more depth, use a backdrop blur or a subtle ambient shadow.

---

## 7. Interactive Voxel Grid
To elevate the tool, the "Canvas" area should utilize a dynamic grid background. Use the `outline_variant` at 10% opacity to create a subtle 32px grid. As the user zooms in, reveal a sub-grid at 8px, creating a "sense of scale" that feels professional, intentional, and high-end.```