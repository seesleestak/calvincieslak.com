import { error } from "@sveltejs/kit";
import { videos } from "../../../../videos.js";

export function load({ params }) {
  const video = videos.find((item) => item.url === params.url);
  if (!video) {
    error(404, "Video not found");
  }

  return { video };
}
