import type { ImageMetadata } from "astro";

const files = import.meta.glob<ImageMetadata>("../assets/logos/*.{png,jpg,svg}", {
	eager: true,
	import: "default",
});

export function logoImage(fileName: string): ImageMetadata {
	const image = files[`../assets/logos/${fileName}`];
	if (!image) throw new Error(`sponsors.yaml: "${fileName}" is not in src/assets/logos/`);
	return image;
}
