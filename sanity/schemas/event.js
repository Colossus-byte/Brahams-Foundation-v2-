export default {
  name: 'event',
  title: 'Event',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Event Title',
      type: 'string',
      validation: (Rule) => Rule.required().min(3).max(120),
    },
    {
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          { title: 'Upcoming', value: 'Upcoming' },
          { title: 'Ongoing', value: 'Ongoing' },
          { title: 'Fundraising Now', value: 'Fundraising Now' },
          { title: 'Past', value: 'Past' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      description: 'Used for the shareable event page URL, e.g. /events/your-slug-here.',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Categories',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'Sports', value: 'Sports' },
          { title: 'Education', value: 'Education' },
          { title: 'Community', value: 'Community' },
          { title: 'Cultural', value: 'Cultural' },
          { title: 'Health', value: 'Health' },
          { title: 'Women', value: 'Women' },
          { title: 'Disability', value: 'Disability' },
        ],
      },
      validation: (Rule) => Rule.required().min(1),
    },
    {
      name: 'date',
      title: 'Date & Time',
      type: 'datetime',
      options: { dateFormat: 'YYYY-MM-DD', timeFormat: 'HH:mm' },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'endDate',
      title: 'End Date (optional)',
      type: 'datetime',
      options: { dateFormat: 'YYYY-MM-DD', timeFormat: 'HH:mm' },
    },
    {
      name: 'location',
      title: 'Location',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'coverPhoto',
      title: 'Cover Photo',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'shortDescription',
      title: 'Short Description (max 200 characters)',
      description: 'Card teaser shown in the events grid.',
      type: 'string',
      validation: (Rule) => Rule.required().max(200),
    },
    {
      name: 'heroTagline',
      title: 'Detail View: Hero Tagline',
      description: 'Short punchy line shown at the top of the expanded event view, e.g. "Every child deserves to play." Falls back to the event title if left empty.',
      type: 'string',
    },
    {
      name: 'heroSubhead',
      title: 'Detail View: Subhead',
      description: 'One-sentence expansion under the hero tagline. Falls back to the short description if left empty.',
      type: 'text',
      rows: 2,
    },
    {
      name: 'fullDescription',
      title: 'Detail View: Story',
      description: 'The main narrative body of the expanded event view.',
      type: 'array',
      of: [{ type: 'block' }],
    },
    {
      name: 'fundraisingTarget',
      title: 'Fundraising Target (KSh)',
      type: 'number',
    },
    {
      name: 'fundraisingRaised',
      title: 'Amount Raised So Far (KSh)',
      type: 'number',
      initialValue: 0,
    },
    {
      name: 'budgetItems',
      title: 'Detail View: What The Budget Covers',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'label', title: 'Label', type: 'string', validation: (Rule) => Rule.required() },
            { name: 'detail', title: 'Detail', type: 'text', rows: 2, validation: (Rule) => Rule.required() },
          ],
          preview: {
            select: { title: 'label', subtitle: 'detail' },
          },
        },
      ],
    },
    {
      name: 'whyThisSchool',
      title: 'Detail View: Why This School / Community',
      type: 'text',
      rows: 4,
    },
    {
      name: 'gallery',
      title: 'Gallery Photos',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'caption',
              title: 'Caption',
              type: 'string',
            },
          ],
        },
      ],
    },
    {
      name: 'registrationLink',
      title: 'Registration Link (optional)',
      type: 'url',
    },
    {
      name: 'featured',
      title: 'Featured Event',
      type: 'boolean',
      description: 'Featured events appear larger in the events grid',
      initialValue: false,
    },
  ],
  orderings: [
    {
      title: 'Date (Newest First)',
      name: 'dateDesc',
      by: [{ field: 'date', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      media: 'coverPhoto',
      subtitle: 'status',
    },
    prepare({ title, media, subtitle }) {
      return {
        title,
        media,
        subtitle: `${subtitle || 'No status'}`,
      };
    },
  },
};
