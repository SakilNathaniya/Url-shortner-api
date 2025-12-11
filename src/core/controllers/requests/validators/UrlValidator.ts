import { ValidatorConstraint, ValidatorConstraintInterface, ValidationArguments } from 'class-validator';

@ValidatorConstraint({ name: 'isValidHttpUrl', async: false })
export class IsValidHttpUrl implements ValidatorConstraintInterface {
    validate(url: string, args: ValidationArguments) {
        if (!url) return false;

        const trimmedUrl = url.trim();

        if (trimmedUrl.length < 10) return false;

        try {
            const parsed = new URL(trimmedUrl);

            if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
                return false;
            }

            if (!parsed.hostname || parsed.hostname.length === 0) {
                return false;
            }

            if (parsed.hostname !== 'localhost' && !parsed.hostname.includes('.')) {
                return false;
            }

            if (parsed.hostname.length === 0 && parsed.pathname === '/') {
                return false;
            }

            return true;
        } catch {
            return false;
        }
    }

    defaultMessage(args: ValidationArguments) {
        return 'Please provide a valid HTTP or HTTPS URL';
    }
}