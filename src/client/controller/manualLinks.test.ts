import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { updateManualLinks } from './manualLinks';

describe('updateManualLinks', (): void => {
    it('sets English links to the corresponding guides', (): void => {
        const contentLink = { href: '' };
        const adminLink = { href: '' };

        updateManualLinks('en', contentLink, adminLink);

        assert.strictEqual(contentLink.href, '/manual/en/3_1.html');
        assert.strictEqual(adminLink.href, '/manual/en/2_1.html');
    });

    it('sets Japanese links without using the old jp directory', (): void => {
        const contentLink = { href: '' };
        const adminLink = { href: '' };

        updateManualLinks('ja', contentLink, adminLink);

        assert.strictEqual(contentLink.href, '/manual/ja/3_1.html');
        assert.strictEqual(adminLink.href, '/manual/ja/2_1.html');
    });

    it('updates both links when switching languages in either direction', (): void => {
        const contentLink = { href: '' };
        const adminLink = { href: '' };

        updateManualLinks('en', contentLink, adminLink);
        updateManualLinks('ja', contentLink, adminLink);

        assert.strictEqual(contentLink.href, '/manual/ja/3_1.html');
        assert.strictEqual(adminLink.href, '/manual/ja/2_1.html');

        updateManualLinks('en', contentLink, adminLink);

        assert.strictEqual(contentLink.href, '/manual/en/3_1.html');
        assert.strictEqual(adminLink.href, '/manual/en/2_1.html');
    });

    it('rejects unsupported runtime locales without creating broken links', (): void => {
        const contentLink = { href: '/manual/en/3_1.html' };
        const adminLink = { href: '/manual/en/2_1.html' };

        assert.throws((): void => {
            Reflect.apply(updateManualLinks, undefined, ['fr', contentLink, adminLink]);
        }, /Unsupported manual locale: fr/);

        assert.strictEqual(contentLink.href, '/manual/en/3_1.html');
        assert.strictEqual(adminLink.href, '/manual/en/2_1.html');
    });
});
