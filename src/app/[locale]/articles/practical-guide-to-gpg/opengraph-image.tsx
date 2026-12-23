import { OG_IMAGE_SIZE, renderArticleOgImage, type ArticleOgContent } from '../article-og-image';

const CONTENT: Record<string, ArticleOgContent> = {
  en: {
    title: 'A practical guide to GPG',
    description: 'Signing, verifying and encrypting files, with real outputs.',
    alt: 'A practical guide to GPG, by David Costa',
  },
  'pt-br': {
    title: 'Guia prático de GPG',
    description: 'Assinar, conferir e criptografar arquivos, com outputs reais.',
    alt: 'Guia prático de GPG, por David Costa',
  },
};

// Per-locale metadata so the alt text matches the page language
export async function generateImageMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { alt } = CONTENT[locale] ?? CONTENT.en;
  return [{ id: 'cover', alt, size: OG_IMAGE_SIZE, contentType: 'image/png' }];
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { title, description } = CONTENT[locale] ?? CONTENT.en;
  return renderArticleOgImage({ title, description, tags: ['linux', 'security', 'gpg'] });
}
