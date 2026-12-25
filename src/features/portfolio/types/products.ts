export type Product = {
  /** Stable unique identifier (used as list key/anchor). */
  id: string
  title: string
  /** Public product site. */
  link: string
  /**
   * Heading the product is listed under (e.g., "Mac apps").
   * Categories render in the order they first appear in the data.
   */
  category: string
  /** Operating system or environment the product runs on. */
  platform: string
  /** One sentence shown on the page and in structured data. */
  summary: string
  /** Markdown bullet list for the llms.txt routes and the chat corpus. */
  description: string
  skills: string[]
}
