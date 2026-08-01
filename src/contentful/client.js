import { createClient } from "contentful";

const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID,
  accessToken: process.env.CONTENTFUL_DELIVERY_TOKEN,
});

// lib/contentful/utils.js
/**
 * Recursively extracts fields from a Contentful entry
 * and flattens assets/links dynamically.
 */
export function mapEntryFields(entry) {
  if (!entry || !entry.fields) return null;

  const mapFields = (fields) => {
    const result = {};

    for (const key in fields) {
      const value = fields[key];

      if (Array.isArray(value)) {
        // Map array of linked entries or assets
        result[key] = value.map((item) => mapFields(item.fields ?? item));
      } else if (value?.sys && value.sys.type === "Asset") {
        // Map image/file asset
        result[key] = value.fields.file.url;
      } else if (value?.fields) {
        // Nested entry
        result[key] = mapFields(value.fields);
      } else {
        result[key] = value;
      }
    }

    return result;
  };

  return mapFields(entry.fields);
}

export async function fetchEntries() {
  const res = await client.getEntries({ content_type: "page" });
  const res = await client.getEntries({ content_type: "page" });
  const res = await client.getEntries({ content_type: "page" });

  if (!res.items || res.items.length === 0) return [];

  // Map each entry individually
  return res.items.map((entry) => mapEntryFields(entry));
  console.log('testing')
}
