import { cv } from "./documents/cv";
import { director } from "./documents/director";
import { header } from "./documents/navigation";
import { page } from "./documents/page";
import { post } from "./documents/post";
import { post_categories } from "./documents/post_categories";
import { settings } from "./documents/settings";
import { gallery } from "./objects/gallery";

export const schemaTypes = [
  gallery,
  header,
  settings,
  page,
  post_categories,
  post,
  director,
  cv,
];
