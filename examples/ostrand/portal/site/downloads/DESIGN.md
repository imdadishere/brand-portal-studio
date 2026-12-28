---
version: alpha
name: "Ostrand"
description: "Five ferry lines between the mainland and nine islands. Clear at a glance."
colors:
  primary: "#0E4A3A"
  green: "#0E4A3A"
  white: "#FFFFFF"
  foam: "#E6F1EB"
  yellow: "#FFC629"
  night: "#0A2620"
  buoy: "#D93A24"
  harbour: "#1B63A8"
  moss: "#3F7A2A"
  heather: "#8A3B7A"
  slate: "#4A5A63"
typography:
  sign:
    fontFamily: "Archivo"
    fontSize: 120px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -0.02em
  headline:
    fontFamily: "Archivo"
    fontSize: 64px
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: -0.02em
  title:
    fontFamily: "Archivo"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.01em
  text:
    fontFamily: "Archivo"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  timetable:
    fontFamily: "Archivo"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0em
rounded:
  control: 6px
  card: 6px
---

# Ostrand

## Overview

Ostrand runs five ferry lines between the mainland and nine islands. People look at us for two seconds, in the wind, with a suitcase in one hand. Everything has to be clear at a glance: few colors, large type, simple shapes. If something needs a second look, take something away.

## Colors

Ferry green leads. Signal yellow marks one thing per layout, the thing to see first. Each line has its own color. Line colors are never decoration, and two of them only meet on the network map. Text on a line color is white. Text on yellow is night or green, never white.

| Color | HEX | What for |
|---|---|---|
| Ferry green | #0E4A3A | Signs, uniforms, the hull |
| White | #FFFFFF | Backgrounds, text on green |
| Foam | #E6F1EB | Quiet backgrounds |
| Signal yellow | #FFC629 | The one thing to see first |
| Night | #0A2620 | Text, dark backgrounds |
| Buoy | #D93A24 | Line 1 to Norhavn |
| Harbour | #1B63A8 | Line 2 to Lille Eik |
| Moss | #3F7A2A | Line 3 to Sandvar |
| Heather | #8A3B7A | Line 4 to Tolm |
| Slate | #4A5A63 | Line 5 to Ytre Holm |

Text on color, only these pairs:
- Night on White
- Ferry green on White
- Night on Foam
- Ferry green on Foam
- Night on Signal yellow
- Ferry green on Signal yellow
- White on Ferry green
- Signal yellow on Ferry green
- White on Night
- Signal yellow on Night
- White on Buoy
- White on Harbour
- White on Moss
- White on Heather
- White on Slate

## Typography

Archivo only. Signs and headlines are bold and expanded (width 125), in sentence case. Everything else is normal width. Times use equal-width numbers.

| Style | Font | Weight | Size | Line height | Tracking | What for |
|---|---|---|---|---|---|---|
| Sign | Archivo | 700 | 120 px | 100% | -2% | Destinations and posters. |
| Headline | Archivo | 700 | 64 px | 105% | -2% | One per page. |
| Title | Archivo | 600 | 28 px | 120% | -1% | Names a section. |
| Text | Archivo | 400 | 17 px | 150% | 0% | Everything longer than a line. |
| Timetable | Archivo | 500 | 20 px | 140% | 0% | Times. Always with equal-width numbers. |

## Shapes

Corners: controls 6px, cards 6px.

## Components

Signs: always ferry green. The line number stands on its line color at the start. One destination, up to 14 letters. Up to three white icons after it. The arrow stands on the side it points to.
Tickets: logo and line number on top, then where, then when, the code at the bottom on white with 16 px free around it.
Icons: solid, never smaller than 20 px, one color at a time: night, green or white.
Illustrations: only bars, half circles and quarter circles. The horizon sits at two thirds from the top. One yellow thing per picture. No outlines, gradients or people.

Logo files:
- Logo, Green: logos/ostrand-logo-green.svg, on White, Foam
- Logo, Yellow decks: logos/ostrand-logo-green-yellow.svg, on White, Foam
- Logo, Yellow decks: logos/ostrand-logo-white-yellow.svg, on Ferry green, Night
- Logo, White: logos/ostrand-logo-white.svg, on Ferry green, Night, Buoy, Harbour, Moss, Heather, Slate
- Symbol, Green: logos/ostrand-symbol-green.svg, on White, Foam
- Symbol, Yellow decks: logos/ostrand-symbol-green-yellow.svg, on White, Foam
- Symbol, Yellow decks: logos/ostrand-symbol-white-yellow.svg, on Ferry green, Night
- Symbol, White: logos/ostrand-symbol-white.svg, on Ferry green, Night, Buoy, Harbour, Moss, Heather, Slate

## Do's and Don'ts

- Keep the height of the hull (0.37 of the logo's height) free around the logo.
- Never put the logo with yellow decks on yellow or on a line color. Use the white logo there.
- Never tilt the logo, never use the name without the ferry, never make the hull yellow.
