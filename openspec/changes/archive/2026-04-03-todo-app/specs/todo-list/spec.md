## ADDED Requirements

### Requirement: Display all todos
The system SHALL render a list of all todo items, each showing its title and completion status.

#### Scenario: Empty state
- **WHEN** no todos exist
- **THEN** system displays a message indicating the list is empty

#### Scenario: Todos exist
- **WHEN** one or more todos exist
- **THEN** system displays each todo with its title and a visual indicator of completion status
