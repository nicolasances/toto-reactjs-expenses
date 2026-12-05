const AMOUNT_REGEX = /^[0-9]+((,|\.)([0-9])*)?$/;

/**
 * Parses an amount typed by the user. Accepts "," or "." as decimal separator.
 *
 * @param text the typed text
 * @returns the amount as a number, or undefined if the text is not a valid amount
 */
export function parseAmount(text: string): number | undefined {
    if (!AMOUNT_REGEX.test(text)) return undefined;
    return parseFloat(text.replace(',', '.'));
}
