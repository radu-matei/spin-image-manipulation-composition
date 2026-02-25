declare module 'component:image-manipulation-lib/image-manipulation' {
  export function grayscale(img: Image, quality: number): Image;
  export function sepia(img: Image, quality: number): Image;
  export type ImageError = ImageErrorImageError | ImageErrorIoError | ImageErrorUnknown;
  export interface ImageErrorImageError {
    tag: 'image-error',
    val: string,
  }
  export interface ImageErrorIoError {
    tag: 'io-error',
    val: string,
  }
  export interface ImageErrorUnknown {
    tag: 'unknown',
    val: string,
  }
  export type Image = Uint8Array;
}
