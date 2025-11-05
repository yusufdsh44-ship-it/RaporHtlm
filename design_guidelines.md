# Design Guidelines: Arnavutköy Municipality Employee Satisfaction Report

## Design Approach
**Reference-Based: Professional Government/Corporate Report Design**
Drawing inspiration from modern municipal reports, consulting presentations (McKinsey, Deloitte style), and data-rich dashboards. This is a formal document requiring institutional credibility combined with modern visual appeal.

## Core Design Principles
1. **Document Hierarchy**: Clear visual progression through report sections
2. **Data Clarity**: Statistics and metrics presented through visual cards and charts
3. **Print Optimization**: A4-friendly layout with proper margins and breaks
4. **Professional Authority**: Municipal institution credibility through restrained, confident design

## Typography System

**Font Families:**
- Primary: 'Inter' or 'Roboto' (clean, professional sans-serif for body)
- Headings: 'Poppins' or 'Inter' (bold weights for hierarchy)

**Hierarchy:**
- Page Title: Bold, 36-40px, centered with subtle underline accent
- Section Headers: Bold, 28-32px, left-aligned with accent border-left
- Subsection Headers: Semibold, 20-24px
- Body Text: Regular, 15-16px, line-height 1.6 for readability
- Stat Numbers: Bold, 42-48px for key metrics
- Table Text: Regular, 14px

## Layout System

**Spacing Units:** Tailwind units of 3, 4, 6, 8, 12, 16 (e.g., p-4, mb-8, gap-6)

**Page Structure:**
- Max-width container: max-w-6xl (for document feel, not full-width)
- Section spacing: py-12 to py-16 between major sections
- Content padding: px-6 md:px-8
- Card spacing: gap-4 to gap-6 in grids

**Grid Layouts:**
- Statistics cards: 3-column grid (lg:grid-cols-3)
- Comparison tables: 2-column for data pairs
- Priority areas: Single column with nested 2-column breakdowns

## Color Palette

**Primary Municipal Colors:**
- Primary Blue: #1E40AF (trustworthy, institutional)
- Accent Blue: #3B82F6 (highlights, links)
- Success Green: #10B981 (positive metrics, high scores)
- Warning Amber: #F59E0B (moderate concerns)
- Alert Red: #EF4444 (critical issues, low scores)

**Neutrals:**
- Dark Text: #1F2937
- Medium Gray: #6B7280
- Light Gray: #F3F4F6 (section backgrounds)
- White: #FFFFFF (cards, contrast)

**Application:**
- Section headers: Primary Blue left border (border-l-4)
- Metric cards: White backgrounds with colored accents
- Score visualization: Green (>3.5), Amber (2.5-3.5), Red (<2.5)
- Tables: Alternating row backgrounds (light gray/white)

## Component Library

### Hero Section
- Full-width header with subtle gradient background (blue tones)
- Municipality name and report title prominently displayed
- Key stats summary bar: 3-column grid showing participation rate, total respondents, satisfaction score
- Print button positioned top-right

### Metric Cards
- White background with subtle shadow (shadow-md)
- Colored top border (4px) indicating category
- Large number display (48px bold) with label below
- Icon support using Heroicons (chart-bar, users, building-office)
- Compact padding: p-6

### Data Tables
- Clean borders with rounded corners (rounded-lg)
- Header row: medium gray background, bold text
- Striped rows for readability
- Color-coded cells for "Red Alarm" departments (light red background)
- Responsive: scroll horizontal on mobile if needed

### Section Containers
- White background cards with border radius (rounded-xl)
- Subtle drop shadow (shadow-sm)
- Left accent border (border-l-4) in section color
- Generous internal padding: p-8
- Margin between sections: mb-8

### List Presentations
- Bullet points with custom colored markers
- Nested sub-lists with proper indentation (ml-6)
- Key metrics highlighted inline with bold + color

### Statistics Visualization
- Progress bar style indicators for percentages
- Circular score displays for ratings (x/4.00 format)
- Comparison bars for department rankings
- Color gradient fills based on performance levels

## Images & Icons

**Icons:** Heroicons (outline style) via CDN
- Use sparingly for section headers and metric cards
- Categories: users, chart-bar, building-office-2, clipboard-document-list

**No photo images needed** - this is a data-heavy report. Visual interest comes from:
- Data visualization elements
- Color-coded metrics
- Structured layouts
- Typography hierarchy

## Page Sections Structure

1. **Header**: Title, subtitle, print button
2. **Executive Summary**: Key metrics in 3-card grid
3. **Methodology**: Text-based with bullet points in card
4. **Strengths Section**: Green-accented card with top metrics
5. **Priority Areas**: 4 subsections (Cafeteria, Transport, Workload, Facilities) each in amber/red cards
6. **Department Analysis**: Table with color-coded rows
7. **Well-being Data**: Health metrics in card grid
8. **Recommendations**: Structured list in primary blue card
9. **Footer**: Report date, authorship info

## Print Optimization

- Page breaks before major sections: `print:break-before-page` on section containers
- Hide print button when printing: `print:hidden`
- Ensure margins: 15mm all sides
- Black text on white for cost-effective printing (with subtle color accents preserved)
- Font sizes adjusted: slightly smaller (14px base) for print density

## Responsive Behavior

- Desktop (lg): 3-column grids, full data tables
- Tablet (md): 2-column grids, tables scroll
- Mobile: Single column stack, all cards full-width, horizontal scroll tables

**Critical:** This is a complete, information-dense document. Every section from the PDF must be fully represented with all text content preserved. Visual enhancement supports but never replaces the comprehensive written content.