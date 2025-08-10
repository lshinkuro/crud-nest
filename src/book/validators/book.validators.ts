import {
    ValidatorConstraint,
    ValidatorConstraintInterface,
    ValidationArguments,
  } from 'class-validator';
  
  @ValidatorConstraint({ name: 'TitleDescriptionNotEqual', async: false })
  export class TitleDescriptionNotEqual implements ValidatorConstraintInterface {
    validate(_: any, args: ValidationArguments) {
      const obj = args.object as any;
      return obj.title !== obj.description;
    }
  
    defaultMessage(args: ValidationArguments) {
      return `Title and description must not be the same`;
    }
  }
  