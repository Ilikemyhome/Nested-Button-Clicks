# Nested Button Clicks

This project demonstrates how DOM event propagation works in React, specifically focusing on the bubbling phase and how to prevent it using event.stopPropagation().
The assignment uses a nested component structure where clicking an inner element should not trigger the outer element’s click handler.

## Setup Instructions
Create the Vite Project
npm create vite@latest event-propagation-assignment -- --template react
cd event-propagation-assignment
npm install
npm run dev

## Test Cases

Action: Click directly on the Outer container (not the button).
Expected Result: Only the outer alert appears: “Outer container clicked!”.
Purpose: Confirms the parent element’s click handler works normally.

Action: Click the Inner button.
Expected Result: Only the inner alert appears: “Inner button clicked!”.
Purpose: Confirms the child element’s handler works and is isolated.

Action: Click the Outer container multiple times in a row.
Expected Result: The outer alert fires every time, consistently.
Purpose: Ensures the outer handler behaves predictably under repeated interaction.

### Edge Test Cases

Action: Click the very edge of the Inner button (border area).
Expected Result: Only the inner alert appears; the outer alert must NOT fire.
Purpose: Verifies that stopPropagation() works even on boundary clicks.

Action: Rapid‑fire click sequence: Inner → Outer → Inner.
Expected Result:
- Inner clicks never trigger the outer alert.
- Outer clicks still trigger the outer alert normally.
Purpose: Tests event isolation under fast, mixed interactions.

Action: Click a child element inside the Outer container that is not the button (for example, the <h2> text).
Expected Result: Only the outer alert appears.
Purpose: Ensures that only the button stops propagation, not all nested elements.
