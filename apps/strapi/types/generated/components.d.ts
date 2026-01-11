import type { Schema, Attribute } from '@strapi/strapi';

export interface BlocksFaqSection extends Schema.Component {
  collectionName: 'components_blocks_faq_sections';
  info: {
    displayName: 'FAQ Section';
    description: 'Frequently asked questions';
  };
  attributes: {
    title: Attribute.String & Attribute.Required;
    faqs: Attribute.Component<'elements.faq-item', true>;
  };
}

export interface BlocksFeaturedProducts extends Schema.Component {
  collectionName: 'components_blocks_featured_products';
  info: {
    displayName: 'Featured Products';
    description: 'Showcase featured products from Medusa';
  };
  attributes: {
    title: Attribute.String & Attribute.Required;
    subtitle: Attribute.Text;
    medusaProductIds: Attribute.JSON & Attribute.Required;
    layout: Attribute.Enumeration<['grid', 'carousel']> &
      Attribute.DefaultTo<'grid'>;
  };
}

export interface BlocksHero extends Schema.Component {
  collectionName: 'components_blocks_heroes';
  info: {
    displayName: 'Hero';
    description: 'Hero banner section';
  };
  attributes: {
    heading: Attribute.String & Attribute.Required;
    subheading: Attribute.Text;
    backgroundImage: Attribute.Media<'images'> & Attribute.Required;
    ctaText: Attribute.String;
    ctaLink: Attribute.String;
    textPosition: Attribute.Enumeration<['left', 'center', 'right']> &
      Attribute.DefaultTo<'center'>;
  };
}

export interface BlocksImageText extends Schema.Component {
  collectionName: 'components_blocks_image_texts';
  info: {
    displayName: 'Image Text';
    description: 'Image with text content';
  };
  attributes: {
    title: Attribute.String & Attribute.Required;
    content: Attribute.RichText & Attribute.Required;
    image: Attribute.Media<'images'> & Attribute.Required;
    imagePosition: Attribute.Enumeration<['left', 'right']> &
      Attribute.DefaultTo<'right'>;
  };
}

export interface BlocksNewsletter extends Schema.Component {
  collectionName: 'components_blocks_newsletters';
  info: {
    displayName: 'Newsletter';
    description: 'Newsletter signup section';
  };
  attributes: {
    title: Attribute.String & Attribute.Required;
    description: Attribute.Text;
    placeholder: Attribute.String & Attribute.DefaultTo<'Enter your email'>;
    buttonText: Attribute.String & Attribute.DefaultTo<'Subscribe'>;
  };
}

export interface BlocksPromoBanner extends Schema.Component {
  collectionName: 'components_blocks_promo_banners';
  info: {
    displayName: 'Promo Banner';
    description: 'Promotional banner section';
  };
  attributes: {
    text: Attribute.String & Attribute.Required;
    backgroundColor: Attribute.String & Attribute.DefaultTo<'#000000'>;
    textColor: Attribute.String & Attribute.DefaultTo<'#FFFFFF'>;
    ctaText: Attribute.String;
    ctaLink: Attribute.String;
  };
}

export interface BlocksTestimonials extends Schema.Component {
  collectionName: 'components_blocks_testimonials';
  info: {
    displayName: 'Testimonials';
    description: 'Customer testimonials section';
  };
  attributes: {
    title: Attribute.String & Attribute.Required;
    testimonials: Attribute.Component<'elements.testimonial', true>;
  };
}

export interface BlocksTextSection extends Schema.Component {
  collectionName: 'components_blocks_text_sections';
  info: {
    displayName: 'Text Section';
    description: 'Rich text content section';
  };
  attributes: {
    title: Attribute.String;
    content: Attribute.RichText & Attribute.Required;
  };
}

export interface ElementsFaqItem extends Schema.Component {
  collectionName: 'components_elements_faq_items';
  info: {
    displayName: 'FAQ Item';
    description: 'Single FAQ question and answer';
  };
  attributes: {
    question: Attribute.String & Attribute.Required;
    answer: Attribute.RichText & Attribute.Required;
  };
}

export interface ElementsTestimonial extends Schema.Component {
  collectionName: 'components_elements_testimonials';
  info: {
    displayName: 'Testimonial';
    description: 'Single testimonial';
  };
  attributes: {
    customerName: Attribute.String & Attribute.Required;
    rating: Attribute.Integer &
      Attribute.SetMinMax<
        {
          min: 1;
          max: 5;
        },
        number
      > &
      Attribute.DefaultTo<5>;
    content: Attribute.Text & Attribute.Required;
    avatar: Attribute.Media<'images'>;
  };
}

export interface ProductFeature extends Schema.Component {
  collectionName: 'components_product_features';
  info: {
    displayName: 'Product Feature';
    description: 'Product feature or highlight';
  };
  attributes: {
    title: Attribute.String & Attribute.Required;
    description: Attribute.Text;
    icon: Attribute.String;
  };
}

export interface SharedSeo extends Schema.Component {
  collectionName: 'components_shared_seos';
  info: {
    displayName: 'SEO';
    description: 'SEO metadata';
  };
  attributes: {
    metaTitle: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    metaDescription: Attribute.Text &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    metaImage: Attribute.Media<'images'>;
    keywords: Attribute.Text;
    canonicalURL: Attribute.String;
  };
}

export interface SizeMeasurement extends Schema.Component {
  collectionName: 'components_size_measurements';
  info: {
    displayName: 'Size Measurement';
    description: 'Size measurements for size guide';
  };
  attributes: {
    size: Attribute.String & Attribute.Required;
    chest: Attribute.String;
    length: Attribute.String;
    shoulder: Attribute.String;
    sleeve: Attribute.String;
  };
}

declare module '@strapi/types' {
  export module Shared {
    export interface Components {
      'blocks.faq-section': BlocksFaqSection;
      'blocks.featured-products': BlocksFeaturedProducts;
      'blocks.hero': BlocksHero;
      'blocks.image-text': BlocksImageText;
      'blocks.newsletter': BlocksNewsletter;
      'blocks.promo-banner': BlocksPromoBanner;
      'blocks.testimonials': BlocksTestimonials;
      'blocks.text-section': BlocksTextSection;
      'elements.faq-item': ElementsFaqItem;
      'elements.testimonial': ElementsTestimonial;
      'product.feature': ProductFeature;
      'shared.seo': SharedSeo;
      'size.measurement': SizeMeasurement;
    }
  }
}
