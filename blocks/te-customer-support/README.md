# te-customer-support Block

## Overview

"We are here to help" widget with Chat, Email, and Call CTAs. Provides direct access to TE support channels from any product page.

## Integration

**Current state:** Links and contact details are hardcoded. Content can be made author-configurable via block table rows.

### Inspector tags

- Block: `Customer Support (Microservice)`
- Slots: `Heading`, `Intro`, `Actions`, `Action` (per CTA)

<!-- No URL parameters, localStorage, or custom events. -->

## Behavior Patterns

- **Static**: No API call. Content is either hardcoded or author-provided.
- **Chat link**: Opens TE chat in a new window or triggers a chat widget.

### Error Handling

- No failure modes — static content only.
