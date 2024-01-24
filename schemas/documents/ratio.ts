import { PresentationIcon } from '@sanity/icons'
import { description } from "lib/demo.data";

export const ratio = {
  name: "ratio",
  title: "Ratio des images",
  icon: PresentationIcon,
  type: "document",
  fields: [
    {
      name: "name",
      title: "Name",
      type: "string",
      description: "Pour fonctionner, ce champ doit être rempli de la manière suivante : VALEUR / VALEUR, exemple : 16 / 9",
      validation: (Rule) => Rule.required(),
    },
  ],
};
