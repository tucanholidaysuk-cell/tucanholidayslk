import { revalidatePath } from "next/cache";

export function revalidateCatalogPaths(extraPaths: string[] = []): void {
  revalidatePath("/", "layout");
  revalidatePath("/");
  revalidatePath("/outbound-tours-from-sri-lanka");
  revalidatePath("/sitemap.xml");
  for (const path of extraPaths) {
    revalidatePath(path);
  }
}
