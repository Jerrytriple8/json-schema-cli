# JSON Schema CLI

A fast and simple command-line tool for validating JSON files against JSON Schema.

## Features

- ✨ Fast validation using AJV (Another JSON Validator)
- 🎨 Colored output for easy reading
- 📋 Detailed error messages with path and params
- 🚀 Easy to use CLI interface

## Installation

```bash
npm install -g json-schema-cli
```

Or use directly with npx:

```bash
npx json-schema-cli schema.json data.json
```

## Usage

```bash
jsonschema <schema.json> <data.json>
```

### Example

Create a schema file (`user-schema.json`):

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "name": { "type": "string" },
    "age": { "type": "number", "minimum": 0 },
    "email": { "type": "string", "format": "email" }
  },
  "required": ["name", "email"]
}
```

Create a data file (`user.json`):

```json
{
  "name": "John Doe",
  "age": 30,
  "email": "john@example.com"
}
```

Validate:

```bash
jsonschema user-schema.json user.json
```

**Output:**
```
✓ Validation passed!
Schema: /path/to/user-schema.json
Data: /path/to/user.json
```

## Error Example

If validation fails, you'll get detailed error messages:

```
✗ Validation failed!
Schema: /path/to/user-schema.json
Data: /path/to/user.json

Error 1:
  Path: /email
  Message: must match format "email"
  Params: {"format":"email"}
```

## License

MIT © Jerrytriple8
