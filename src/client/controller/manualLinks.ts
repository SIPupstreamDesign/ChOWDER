import type { Locale } from '../i18n';

export function updateManualLinks(
    locale: Locale,
    contentLink: Pick<HTMLAnchorElement, 'href'>,
    adminLink: Pick<HTMLAnchorElement, 'href'>,
): void {
    if (locale !== 'en' && locale !== 'ja') {
        throw new Error(`Unsupported manual locale: ${locale}`);
    }

    contentLink.href = `/manual/${locale}/3_1.html`;
    adminLink.href = `/manual/${locale}/2_1.html`;
}
