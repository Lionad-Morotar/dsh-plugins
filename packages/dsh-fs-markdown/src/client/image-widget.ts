/**
 * The block widget that paints one image in reading mode.
 *
 * A picture is not editable in place — the source line is — so a plain click
 * puts the caret on the line and lets the source come back, exactly as a table
 * does. With the follow modifier held, the same press opens the image in its own
 * panel instead, which is the gesture that means "take me to this file".
 *
 * The bytes never live here: the pane owns the file service, so it hands over a
 * URL for one destination and this widget only displays it. That keeps the
 * editor free of transport, and keeps one resolution policy (a path is written
 * beside its document, then from the workspace root) in the half that also
 * resolves link follows.
 */
import { WidgetType, type EditorView } from "@codemirror/view";

import type { MediaBytes } from "./contracts.ts";
import type { ImageBlock } from "./images.ts";

/** What the widget needs from the editor that mounted it. */
export interface ImageWidgetDeps {
  /** The bytes for one destination, or undefined when it cannot be read. */
  readonly load: (target: string) => Promise<MediaBytes | undefined>;
}

/** The class the stylesheet paints the block with. */
export const IMAGE_BLOCK_CLASS = "fmd-image-block";

export class ImageWidget extends WidgetType {
  /** Content fingerprint; two plans for the same line paint the same DOM. */
  private readonly key: string;
  /** The object URL this widget made, so it can release it when torn down. */
  private url: string | null = null;

  /**
   * @param image - the block, in document coordinates.
   * @param deps - the loader the editor owns.
   */
  constructor(
    private readonly image: ImageBlock,
    private readonly deps: ImageWidgetDeps,
  ) {
    super();
    this.key = `${String(image.from)}:${String(image.to)}:${image.source}`;
  }

  override eq(other: WidgetType): boolean {
    return other instanceof ImageWidget && other.key === this.key;
  }

  /**
   * The widget handles its own press; letting CodeMirror also treat it as a
   * selection gesture would fight the reveal below.
   */
  override ignoreEvent(): boolean {
    return true;
  }

  override toDOM(view: EditorView): HTMLElement {
    const wrap = document.createElement("figure");
    wrap.className = IMAGE_BLOCK_CLASS;
    wrap.dataset.testid = "fs-md-image";
    wrap.dataset.src = this.image.destination;
    // The follow gesture reads this back: the offset of the destination's first
    // character, so a press anywhere in the picture answers with the file it
    // names instead of guessing at the alt text.
    wrap.dataset.fmdRef = String(this.image.destinationFrom);
    wrap.addEventListener("mousedown", event => this.revealSource(event, view));
    this.paint(wrap);
    return wrap;
  }

  /**
   * Paint the load, then the picture or the source.
   *
   * The alt text is what shows while the bytes are in flight and what stays if
   * the file cannot be read at all — a reader who sees a filename and a reason
   * can act on it; a blank box cannot be told apart from a slow one.
   * @param wrap - the figure this widget owns.
   */
  private paint(wrap: HTMLElement): void {
    const placeholder = document.createElement("span");
    placeholder.className = "fmd-image-alt";
    placeholder.textContent = this.image.alt === "" ? this.image.destination : this.image.alt;
    wrap.append(placeholder);

    void this.deps.load(this.image.destination).then(
      media => {
        if (!wrap.isConnected) return;
        if (media === undefined) {
          this.showMissing(wrap);
          return;
        }
        const image = document.createElement("img");
        image.className = "fmd-image";
        image.alt = this.image.alt;
        image.loading = "lazy";
        image.decoding = "async";
        image.src = this.objectUrl(media);
        // A decode failure is a file the browser cannot read; the source line is
        // then the only honest thing left to show.
        image.addEventListener("error", () => {
          if (wrap.isConnected) this.showMissing(wrap);
        });
        placeholder.remove();
        wrap.append(image);
      },
      () => {
        if (wrap.isConnected) this.showMissing(wrap);
      },
    );
  }

  /**
   * The object URL for one image, made once per widget.
   *
   * A `blob:` is the only address available: the bytes arrive through the host's
   * file service and there is no static route to point at. The URL lives as long
   * as this widget does and is released in {@link destroy}.
   * @param media - bytes and their type.
   * @returns a URL the element can load.
   */
  private objectUrl(media: MediaBytes): string {
    if (this.url !== null) return this.url;
    this.url = URL.createObjectURL(new Blob([media.data as unknown as BlobPart], { type: media.mime }));
    return this.url;
  }

  /** Release the object URL; CodeMirror calls this when the widget leaves. */
  override destroy(dom: HTMLElement): void {
    dom.replaceChildren();
    if (this.url === null) return;
    URL.revokeObjectURL(this.url);
    this.url = null;
  }

  /**
   * Replace the placeholder with the source line.
   *
   * Keeping the Markdown means the reader can still see (and copy) what the
   * document said, which is the thing they need when the picture is missing.
   * @param wrap - the figure this widget owns.
   */
  private showMissing(wrap: HTMLElement): void {
    wrap.replaceChildren();
    const note = document.createElement("code");
    note.className = "fmd-image-missing";
    note.dataset.testid = "fs-md-image-missing";
    note.textContent = this.image.source.trim();
    wrap.append(note);
  }

  /**
   * Move the selection onto the image line so the source shows.
   * @param event - the widget's own mousedown.
   * @param view - the editor that owns this widget.
   */
  private revealSource(event: MouseEvent, view: EditorView): void {
    if (event.button !== 0) return;
    // The follow gesture is decided by the editor's host listener, which runs
    // before this one; reaching here means the reader asked to edit the line.
    event.preventDefault();
    view.dispatch({ selection: { anchor: this.image.from } });
    view.focus();
  }
}
