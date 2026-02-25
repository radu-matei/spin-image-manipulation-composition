
import { AutoRouter } from 'itty-router';
import { imageManipulation as image } from '@spin-deps/component-image-manipulation-lib';

let router = AutoRouter();

router
  .post("/api/ts/grayscale", async (req) => {
    let img = new Uint8Array(await req.arrayBuffer());
    let transformed = image.grayscale(img, 80);

    return new Response(transformed.buffer as ArrayBuffer, {
      headers: { "Content-Type": "image/jpeg" },
    });
  })

  .post("/api/ts/sepia", async (req) => {
    let img = new Uint8Array(await req.arrayBuffer());
    let transformed = image.sepia(img, 80);


    return new Response(transformed.buffer as ArrayBuffer, {
      headers: { "Content-Type": "image/jpeg" },
    });
  });

//@ts-ignore
addEventListener('fetch', (event: FetchEvent) => {
  event.respondWith(router.fetch(event.request));
});
