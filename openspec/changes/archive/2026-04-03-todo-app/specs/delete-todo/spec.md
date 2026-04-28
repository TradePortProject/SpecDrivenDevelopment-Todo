## ADDED Requirements

### Requirement: Delete a todo
The system SHALL allow the user to permanently remove a todo item.

#### Scenario: Delete a todo
- **WHEN** user clicks the delete button on a todo
- **THEN** system removes it from the list immediately

#### Scenario: List updates after delete
- **WHEN** the last todo is deleted
- **THEN** system displays the empty state message
