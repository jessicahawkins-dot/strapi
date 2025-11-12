import type { Schema, Struct } from '@strapi/strapi';

export interface SectionsHomeHero extends Struct.ComponentSchema {
  collectionName: 'components_sections_home_heroes';
  info: {
    displayName: 'Home Hero';
    icon: 'crown';
  };
  attributes: {
    heroSubtitle: Schema.Attribute.String;
    heroTitle: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'sections.home-hero': SectionsHomeHero;
    }
  }
}
