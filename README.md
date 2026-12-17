# Kooloo

Kooloo is the source project for **Basekit**, a browser-based Base64 decoder built with React, Vite, and Radix UI. Decode UTF-8 text or recover binary files such as images and PDFs. All decoding happens in your browser. The app never sends your input to a server.

## Run locally

Use Node.js 20.19 or later in the 20.x series, or Node.js 22.12 or newer, with npm. From the project root, run these commands.

```sh
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173/) or the address Vite prints in the terminal.

## Decode text

Paste `SGVsbG8sIHdvcmxkIQ==` into **Base64 input** or select **Try example**. Click **Decode** to see `Hello, world!`. You can copy the result or download it as `decoded.txt`.

The decoder accepts standard Base64, URL-safe Base64, and Base64 data URLs such as `data:text/plain;base64,SGVsbG8=`. It ignores whitespace and line breaks. If the decoded bytes contain a null byte or invalid UTF-8, use the file decoder.

## Recover a binary file

1. In **File decoder**, drop a text file containing the Base64 string or select **browse files**.
2. Click **Download** to save the decoded bytes.
3. Rename the download using the original file extension. For example, if you upload `photo.png.b64`, rename `photo.png.decoded` to `photo.png`.

Base64 represents bytes as printable text. It does not encrypt them or reliably identify the original file type. The built-in **Base64 guide** explains the alphabet, padding, and size overhead.

## Run the browser tests

Install Google Chrome and keep the development server running at `http://localhost:5173`. The test script uses that exact address. In a second terminal, run the following command.

```sh
npm test
```

Playwright launches headless Chrome, checks the example text and downloaded binary bytes, toggles dark mode, and checks for horizontal overflow at 375 and 1280 pixels.

## Build and preview

```sh
npm run build
npm run preview
```

Open the preview URL printed by Vite. To deploy, serve the contents of `dist/` from the root of a static website. No application backend is required.

## License

[Apache License 2.0](LICENSE)
