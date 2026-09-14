# Campus and Lab Imagery Update

## Overview
Refresh the homepage with the supplied realistic campus and computer-lab photography while preserving the current course, enrollment, and contact experience.

## Changes
- Replace the looping hero video with the wide instructor-led computer lab photo, keeping the existing dark readability overlay and headline content.
- Add an “Our Campus & Labs” gallery immediately above the contact section.
- Use the three supplied photos for:
  1. Hands-on Lab Workstation Setup
  2. Interactive Instructor-Led Classroom
  3. Student Collaboration & Project Practice
- Present each image in a stable, responsive frame with rounded-xl corners, meaningful alt text, and a subtle hover zoom.
- Add reliable image fallbacks using relevant Unsplash Source URLs if a supplied image cannot load.
- Update the homepage navigation with a Campus link and remove the now-unused hero video import.

## Technical Details
- Upload the supplied photos through the project asset system and reference their generated asset pointers.
- Keep all styling within the existing white, navy, and orange design system.
- Use fixed aspect ratios and `object-cover` so the gallery remains aligned across mobile and desktop.
- Verify the homepage visually at desktop and mobile widths, including image loading, text contrast, and section placement.
