import type {
  StructuredTextGraphQlResponse,
  StructuredTextGraphQlResponseRecord,
} from 'react-datocms';

type Category =
  | 'Front-end'
  | 'Carreira'
  | 'Pessoas'
  | 'Produtividade'
  | 'Ferramentas'
  | 'Equipamentos';

export interface PostProps {
  data: {
    post: {
      title: string;
      seoTitle?: string;
      slug: string;
      content: StructuredTextGraphQlResponse<DatoBlock>;
      metaDescription: string;
      _firstPublishedAt: string;
      _updatedAt: string;
      category: Category;
      keywords: string;
      thumbnail: {
        alt: string;
        width: number;
        height: number;
        responsiveImage: {
          src: string;
        };
      };
    };
  };
}

type DatoRecord<
  TypeName extends string,
  Fields,
> = StructuredTextGraphQlResponseRecord & { __typename: TypeName } & Fields;

type DatoImageRecord = DatoRecord<
  'ImageRecord',
  {
    image: {
      alt: string;
      caption: string;
      width: number;
      height: number;
      responsiveImage: { src: string };
    };
  }
>;

type DatoExternalVideoRecord = DatoRecord<
  'ExternalVideoRecord',
  { video: { title: string; providerUid: string } }
>;

type DatoVideoRecord = DatoRecord<
  'VideoRecord',
  { video: { url: string; alt: string } }
>;

type DatoTableRecord = DatoRecord<
  'TableRecord',
  { caption: string; tableSummary: string; table: string }
>;

type DatoTextBoxRecord = DatoRecord<
  'TextBoxRecord',
  { textBoxContent: StructuredTextGraphQlResponse<DatoBlock> }
>;

type DatoBlockquoteRecord = DatoRecord<
  'BlockquoteRecord',
  {
    quoteContent: StructuredTextGraphQlResponse<DatoBlock>;
    author: string;
    source: string;
  }
>;
type DatoTweetRecord = DatoRecord<
  'TweetRecord',
  { tweetEmbedCodeblock: string }
>;

type DatoQuizRecord = DatoRecord<
  'QuizRecord',
  {
    question: string;
    alternativeOne: string;
    alternativeTwo: string;
    alternativeThree: string;
    alternativeFour: string;
    correctAlternativeIndex: number;
  }
>;

export type DatoBlock =
  | DatoImageRecord
  | DatoExternalVideoRecord
  | DatoVideoRecord
  | DatoTableRecord
  | DatoTextBoxRecord
  | DatoBlockquoteRecord
  | DatoTweetRecord
  | DatoQuizRecord;

export type PostSummaryProps = Pick<
  PostProps['data']['post'],
  | 'title'
  | 'slug'
  | 'metaDescription'
  | '_firstPublishedAt'
  | '_updatedAt'
  | 'category'
  | 'keywords'
  | 'thumbnail'
>;

/**
 * {
 *   slug: string
 *   _updatedAt?: string
 * }
 */
export type SitemapItem = Pick<PostProps['data']['post'], 'slug'> &
  Partial<Pick<PostProps['data']['post'], '_updatedAt'>>;
