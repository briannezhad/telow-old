import { Document } from 'langchain/document';

// eslint-disable-next-line import/prefer-default-export
export class BlobLoader {
  private blob: Blob;

  private splitPages: boolean;

  protected parsedItemSeparator: string;

  constructor(
    blob: Blob,
    { splitPages = true, parsedItemSeparator = '' } = {}
  ) {
    this.blob = blob;
    this.splitPages = splitPages;
    this.parsedItemSeparator = parsedItemSeparator;
  }

  /**
   * A method that reads the blob data as text and splits it into pages if required.
   * @param metadata The metadata of the document.
   * @returns A promise that resolves to an array of `Document` instances.
   */
  public async parse(metadata: Document['metadata']): Promise<Document[]> {
    const textContent = await this.blob.text();

    const documents: Document[] = [];
    if (this.splitPages) {
      const pages = textContent.split(this.parsedItemSeparator);
      // eslint-disable-next-line no-plusplus
      for (let i = 0; i < pages.length; i++) {
        documents.push(
          new Document({
            pageContent: pages[i],
            metadata: {
              ...metadata,
              loc: {
                pageNumber: i + 1,
              },
            },
          })
        );
      }
    } else {
      documents.push(
        new Document({
          pageContent: textContent,
          metadata: {
            ...metadata,
          },
        })
      );
    }

    return documents;
  }
}
