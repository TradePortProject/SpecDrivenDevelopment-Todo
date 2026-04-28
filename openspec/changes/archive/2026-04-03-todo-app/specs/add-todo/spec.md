## ADDED Requirements

### Requirement: Add a new todo
The system SHALL allow the user to create a new todo item by entering a title and submitting.

#### Scenario: Successful add
- **WHEN** user types a title and submits the form
- **THEN** system adds the todo to the list and clears the input field

#### Scenario: Empty input
- **WHEN** user submits with an empty input
- **THEN** system SHALL NOT create a todo and input remains focused
