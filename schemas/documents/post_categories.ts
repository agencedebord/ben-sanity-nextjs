import { BookIcon } from "@sanity/icons";

export const post_categories = {
  name: "post_categories",
  title: "Projects categories",
  icon: BookIcon,
  type: "document",
  fields: [
    {
      name: "name",
      title: "Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    },
  ],
};
