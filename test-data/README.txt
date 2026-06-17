TEST DATA FILES — PixelsSuite Crop Feature
==========================================
Place the following files in this folder before running Playwright tests:

VALID FILES (positive tests):
  valid-image.jpg    approx. 2MB    — TC: PW-004, PW-005, PW-007, PW-008
  valid-image.png    approx. 1.5MB  — TC: PW-004, PW-007, PW-014
  valid-image.webp   approx. 1MB    — TC: PW-006, PW-009

INVALID FILES (negative tests):
  invalid-file.txt   plain text     — TC: PW-010
  invalid-file.pdf   PDF document   — TC: PW-011
  invalid-file.gif   GIF image      — TC: PW-013

NEAR-LIMIT FILES (edge case tests):
  large-image.jpg    approx. 18.5MB — TC: edge case
  large-image.png    approx. 18.7MB — TC: edge case
  large-image.webp   approx. 18.5MB — TC: edge case
