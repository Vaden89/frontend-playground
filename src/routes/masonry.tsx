import { createFileRoute } from "@tanstack/react-router";
import MasonryCss from "../styles/masonry.css?url";
import { Navigation } from "../components/Navbar";

export const Route = createFileRoute("/masonry")({
  loader: async () => {
    const response = await fetch("https://picsum.photos/v2/list?limit=20");
    if (!response.ok) throw new Error("Failed to fetch images");

    // Returns: Array of { id, author, width, height, download_url, ... }
    return response.json();
  },
  component: RouteComponent,
  head: () => ({
    links: [{ rel: "stylesheet", href: MasonryCss }],
  }),
});

function RouteComponent() {
  const images = Route.useLoaderData();

  console.log(images);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="pt-20 px-6">
        <div className="max-w-7xl mx-auto py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Masonry Layout
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            A responsive masonry grid layout using pure CSS. Images are loaded
            dynamically from Lorem Picsum.
          </p>
        </div>
        <div className="masonry-container">
          <div className=" aspect-square bg-red-300 masonry-item" />
          <div className="h-[500px] bg-red-300 masonry-item" />

          <div className=" aspect-3/2 bg-red-300 masonry-item" />
          <div className="aspect-square bg-red-300 masonry-item" />

          <div className="aspect-square bg-red-300 masonry-item" />
          <div className=" aspect-3/2 bg-red-300 masonry-item" />
          <div className="aspect-square bg-red-300 masonry-item" />
          <div className="aspect-3/2 bg-red-300 masonry-item" />
        </div>
      </div>
    </div>
  );
}
