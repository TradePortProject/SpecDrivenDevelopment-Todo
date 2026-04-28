## ADDED Requirements

### Requirement: Toggle todo completion
The system SHALL allow the user to mark a todo as completed or uncompleted.

#### Scenario: Mark as complete
- **WHEN** user clicks the checkbox on an incomplete todo
- **THEN** system marks it as completed and shows a visual completed state (e.g., strikethrough)

#### Scenario: Mark as incomplete
- **WHEN** user clicks the checkbox on a completed todo
- **THEN** system marks it as incomplete and restores the normal visual state
