#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const Ajv = require('ajv');
const chalk = require('chalk');

const args = process.argv.slice(2);

if (args.length < 2) {
  console.log(chalk.yellow('Usage: jsonschema <schema.json> <data.json>'));
  console.log(chalk.gray('Example: jsonschema schema.json data.json'));
  process.exit(1);
}

const schemaPath = path.resolve(args[0]);
const dataPath = path.resolve(args[1]);

try {
  const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));
  const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

  const ajv = new Ajv({ allErrors: true });
  const validate = ajv.compile(schema);
  const valid = validate(data);

  if (valid) {
    console.log(chalk.green('✓ Validation passed!'));
    console.log(chalk.gray(`Schema: ${schemaPath}`));
    console.log(chalk.gray(`Data: ${dataPath}`));
  } else {
    console.log(chalk.red('✗ Validation failed!'));
    console.log(chalk.gray(`Schema: ${schemaPath}`));
    console.log(chalk.gray(`Data: ${dataPath}`));
    console.log('');
    validate.errors.forEach((error, index) => {
      console.log(chalk.red(`Error ${index + 1}:`));
      console.log(`  Path: ${error.instancePath || '/'}`);
      console.log(`  Message: ${error.message}`);
      if (error.params) {
        console.log(`  Params: ${JSON.stringify(error.params)}`);
      }
    });
    process.exit(1);
  }
} catch (error) {
  console.log(chalk.red('Error:'), error.message);
  process.exit(1);
}
