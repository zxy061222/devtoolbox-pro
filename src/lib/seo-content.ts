export interface ToolSeoContent {
  whatIs: { title: string; body: string };
  howToUse: string[];
  faq: { question: string; answer: string }[];
  keywords: string[];
}

export const toolSeoContent: Record<string, ToolSeoContent> = {
  "json-formatter": {
    whatIs: {
      title: "What is a JSON Formatter?",
      body: "JSON (JavaScript Object Notation) is the universal data format for APIs, config files, and data exchange. A JSON formatter takes minified or messy JSON strings and transforms them into properly indented, human-readable output. Our JSON formatter also includes validation — it detects syntax errors, missing commas, and trailing commas before you deploy broken JSON to production. Everything runs locally in your browser; your data never touches a server.",
    },
    howToUse: [
      "Paste your raw JSON into the input panel above",
      "Choose <strong>Format</strong> to prettify with adjustable indentation, or <strong>Minify</strong> to compress it",
      "If there's a syntax error, the exact line and position will be highlighted in red",
      "Copy the formatted result or download it as a .json file",
    ],
    faq: [
      { question: "Is this JSON formatter free?", answer: "Yes, completely free. You get 50 uses per tool per day without signing up. Upgrade to Pro for unlimited usage." },
      { question: "Where is my JSON data processed?", answer: "100% in your browser. We never upload, store, or log your data. You can disconnect from the internet and it still works." },
      { question: "What's the difference between Format and Minify?", answer: "Format adds indentation and line breaks for readability. Minify removes all whitespace to produce the smallest possible JSON string — ideal for embedding in URLs or reducing payload size." },
    ],
    keywords: ["json formatter", "format json online", "json beautifier", "json validator", "json minifier", "pretty print json"],
  },
  "base64-encoder": {
    whatIs: {
      title: "What is Base64 Encoding?",
      body: "Base64 is a binary-to-text encoding scheme that represents binary data as ASCII characters. It's widely used for embedding images in HTML/CSS (data URIs), transmitting files over text-based protocols, and encoding credentials in HTTP Basic Auth headers. Our Base64 tool encodes and decodes instantly in your browser — no file uploads required.",
    },
    howToUse: [
      "Switch to <strong>Encode</strong> mode and type or paste text to get its Base64 representation",
      "Switch to <strong>Decode</strong> mode and paste a Base64 string to recover the original text",
      "Invalid Base64 input will show an error message explaining what went wrong",
      "Copy the result or download it as a .txt file with one click",
    ],
    faq: [
      { question: "What is Base64 used for?", answer: "Common use cases include embedding images in HTML/CSS via data URIs, encoding credentials in HTTP Basic Auth, transmitting binary data in JSON payloads, and storing binary data in text-only databases." },
      { question: "Can I encode binary files?", answer: "In the free web version you can encode text strings. For binary file encoding, upgrade to Pro to access the API which supports file uploads." },
      { question: "Is Base64 encryption?", answer: "No. Base64 is encoding, not encryption. It provides zero security — anyone can decode it. Use proper encryption (AES, RSA) if you need to protect data." },
    ],
    keywords: ["base64 encoder", "base64 decoder", "base64 encode online", "decode base64", "base64 to text", "text to base64"],
  },
  "jwt-decoder": {
    whatIs: {
      title: "What is a JWT Decoder?",
      body: "JWT (JSON Web Token) is the most widely used format for API authentication, OAuth flows, and session management. A JWT decoder lets you inspect the header, payload, and signature of any JWT without writing code. Our decoder shows the algorithm, claims, issued-at and expiration timestamps, and warns you if the token has expired.",
    },
    howToUse: [
      "Paste your JWT token (e.g., <code>eyJhbGciOi...</code>) into the input panel",
      "The decoded header and payload will appear in the output panel in formatted JSON",
      "Check the expiration warning — if the token is expired, it will be clearly flagged",
      "Use this to debug authentication issues, verify token contents, or inspect third-party tokens",
    ],
    faq: [
      { question: "Does this JWT decoder verify the signature?", answer: "No. Signature verification requires the secret key or public key which should never be pasted into an online tool. This decoder inspects the header and payload only — use your backend or jwt.io for full verification." },
      { question: "Can I decode a JWT offline?", answer: "Yes. Once the page loads, the decoding happens entirely in your browser with no network calls. You can disconnect and it continues working." },
      { question: "What does 'expired' mean?", answer: "The 'exp' claim in the payload is a Unix timestamp. If that time has passed, the token is expired and most APIs will reject it. The decoder will flag this with a warning." },
    ],
    keywords: ["jwt decoder", "decode jwt", "jwt token decoder", "jwt inspector", "jwt debugger", "decode json web token"],
  },
  "timestamp-converter": {
    whatIs: {
      title: "What is a Timestamp Converter?",
      body: "Unix timestamps (also called Epoch time) count seconds since January 1, 1970. They're the standard way computers represent time in databases, APIs, and log files. Our timestamp converter handles both second and millisecond precision, converts in both directions, and shows the current Unix timestamp updating in real time.",
    },
    howToUse: [
      "Enter a Unix timestamp (e.g., <code>1700000000</code>) and click Process to see the human-readable date",
      "Or enter a date string (e.g., <code>2024-01-01</code>) to get its Unix timestamp",
      "The tool automatically detects whether your input is a timestamp or a date",
      "Use the live current timestamp for scripts and API calls that need the current time",
    ],
    faq: [
      { question: "Seconds or milliseconds?", answer: "The tool handles both. If your timestamp is 13 digits (milliseconds), it divides by 1000 automatically. 10-digit timestamps are treated as seconds. The live display shows both formats." },
      { question: "What timezone is used?", answer: "All conversions use your browser's local timezone. The UTC equivalent is also shown so there's no ambiguity." },
      { question: "Why do Unix timestamps start at 1970?", answer: "January 1, 1970 is the Unix epoch — the arbitrary reference point chosen by early Unix engineers. It's now the universal standard across all operating systems and programming languages." },
    ],
    keywords: ["unix timestamp converter", "epoch converter", "timestamp to date", "date to timestamp", "unix time converter", "current unix timestamp"],
  },
  "uuid-generator": {
    whatIs: {
      title: "What is a UUID Generator?",
      body: "UUID (Universally Unique Identifier) is a 128-bit number used to uniquely identify records, users, and resources across distributed systems. Unlike auto-incrementing IDs, UUIDs can be generated independently on multiple servers without collisions. Our generator supports both UUID v1 (time-based) and UUID v4 (random), with batch generation and bulk export.",
    },
    howToUse: [
      "Select <strong>UUID v4</strong> (random, most common) or <strong>UUID v1</strong> (time-based, includes MAC address)",
      "Set the quantity to generate multiple UUIDs at once",
      "Click individual UUIDs to copy them, or use the download button to export all at once",
      "Generated UUIDs are cryptographically random and suitable for production use",
    ],
    faq: [
      { question: "UUID v1 vs v4 — which should I use?", answer: "UUID v4 is the default recommendation. It's fully random and reveals nothing about your infrastructure. UUID v1 encodes the timestamp and machine MAC address, which can be useful for debugging but may leak information." },
      { question: "Can UUIDs collide?", answer: "For UUID v4, the probability of collision is astronomically low — you'd need to generate 1 billion UUIDs per second for 85 years to have a 50% chance of one collision. For all practical purposes, they're unique." },
      { question: "Are the generated UUIDs RFC 4122 compliant?", answer: "Yes. We use the standard uuid library which generates RFC 4122-compliant version 1 and version 4 UUIDs." },
    ],
    keywords: ["uuid generator", "generate uuid", "uuid v4 generator", "guid generator", "generate unique id", "online uuid generator"],
  },
  "yaml-json-converter": {
    whatIs: {
      title: "What is a YAML/JSON Converter?",
      body: "YAML (YAML Ain't Markup Language) is the preferred configuration format for Docker, Kubernetes, GitHub Actions, and most CI/CD tools. JSON is the standard for APIs and data exchange. Converting between them is a daily task for DevOps and backend engineers. Our bidirectional converter handles nested structures, arrays, and preserves data types.",
    },
    howToUse: [
      "Paste YAML content to convert it to JSON, or paste JSON to convert it to YAML",
      "The tool automatically detects the input format and converts accordingly",
      "Invalid YAML syntax (e.g., inconsistent indentation) will produce a clear error message",
      "Copy the result or download it — useful for converting Docker Compose files or CI configs",
    ],
    faq: [
      { question: "Does it preserve comments?", answer: "JSON to YAML: yes, standard JSON has no comments so the output YAML won't have any. YAML to JSON: JSON doesn't support comments, so YAML comments will be lost in conversion. This is a limitation of the JSON format itself." },
      { question: "What YAML spec does this support?", answer: "We support YAML 1.2 via the js-yaml library, which covers all common use cases including anchors, aliases, and multi-line strings." },
      { question: "Can it handle large files?", answer: "The browser-based tool handles typical config files (up to a few MB) instantly. For larger files, upgrade to Pro and use the API for server-side processing." },
    ],
    keywords: ["yaml to json", "json to yaml", "yaml converter", "yaml to json online", "convert yaml to json", "yaml json converter"],
  },
  "regex-tester": {
    whatIs: {
      title: "What is a Regex Tester?",
      body: "Regular expressions (regex) are pattern-matching strings used for validation, search-and-replace, and text parsing in virtually every programming language. A regex tester lets you build and debug patterns interactively — see matches, capture groups, and edge cases in real time instead of guessing whether your regex works.",
    },
    howToUse: [
      "Enter your regex pattern in the top field — include flags like <code>/pattern/gmi</code>",
      "Paste your test text in the input panel below",
      "Matches are highlighted in real time, with individual capture groups shown separately",
      "Use the common patterns reference for quick access to email, URL, and phone regex templates",
    ],
    faq: [
      { question: "Which regex flavor is supported?", answer: "This tool uses JavaScript's built-in RegExp engine, which is ECMAScript-compliant. Most patterns work identically across languages, but PCRE-specific features (recursive patterns, possessive quantifiers) are not supported." },
      { question: "How do I use flags?", answer: "Append flags after the closing slash: <code>/pattern/gi</code> for global + case-insensitive. Supported flags: g (global), i (case-insensitive), m (multiline), s (dotall), u (unicode)." },
      { question: "Can I test replacement patterns?", answer: "Yes, the tool supports find-and-replace mode. Enter your replacement string and see the result of String.replace() instantly." },
    ],
    keywords: ["regex tester", "regex test online", "regular expression tester", "regex validator", "test regex", "regex matcher", "regex debugger"],
  },
  "diff-checker": {
    whatIs: {
      title: "What is a Diff Checker?",
      body: "A diff checker (or text comparison tool) highlights the differences between two blocks of text. It's essential for code review, comparing config files, checking document versions, and debugging output changes. Our diff checker uses a line-by-line comparison algorithm and color-codes additions in green and deletions in red.",
    },
    howToUse: [
      "Paste the original text in the left panel and the modified text in the right panel",
      "Click <strong>Compare</strong> to compute the diff",
      "Added lines are shown in green with a <code>+</code> prefix, removed lines in red with a <code>-</code> prefix",
      "Copy the full diff output or use it for documentation, PR descriptions, and changelogs",
    ],
    faq: [
      { question: "How does the diff algorithm work?", answer: "It uses a longest-common-subsequence (LCS) algorithm to find the minimal set of changes between the two texts. This produces the same output as the Unix diff command." },
      { question: "Can I compare code files?", answer: "Yes. Paste the file contents into the panels. For syntax-highlighted code diffs, Pro users can use the API which supports programming language detection." },
      { question: "Is there a character-level diff?", answer: "The online tool uses line-level diff. For word-level and character-level diffs, use the Pro API endpoint which supports granular comparison modes." },
    ],
    keywords: ["diff checker", "text diff", "compare text online", "diff tool", "text comparison", "online diff", "file diff"],
  },
  "color-converter": {
    whatIs: {
      title: "What is a Color Converter?",
      body: "CSS and design tools use multiple color formats — HEX for brevity, RGB/RGBA for dynamic values, HSL for intuitive adjustments, and HSV/HSB for color pickers. A color converter instantly translates between all of them, so you don't have to do mental math when switching between design tools and code.",
    },
    howToUse: [
      "Enter any color value — HEX (<code>#3b82f6</code>), RGB (<code>rgb(59,130,246)</code>), or HSL",
      "All other formats are computed and displayed instantly as you type",
      "Use the visual color preview to confirm the color looks correct",
      "Click any format to copy it to your clipboard for pasting into CSS or design tools",
    ],
    faq: [
      { question: "Does it support alpha/opacity?", answer: "Yes. RGBA and HSLA formats with alpha channels are supported. Enter rgba(59,130,246,0.5) and the alpha value is preserved across all conversions." },
      { question: "What's the difference between HSL and HSV?", answer: "HSL (Hue, Saturation, Lightness) models color the way painters mix paint — lightness goes from black → pure color → white. HSV (Hue, Saturation, Value) models color the way light works — value goes from black → pure color. HSL is more intuitive for CSS; HSV is common in color pickers." },
      { question: "Are CSS named colors supported?", answer: "Yes. You can enter names like 'tomato', 'slateblue', or 'rebeccapurple' and get all format equivalents." },
    ],
    keywords: ["color converter", "hex to rgb", "rgb to hex", "color format converter", "hex to hsl", "css color converter", "color picker converter"],
  },
  "markdown-previewer": {
    whatIs: {
      title: "What is a Markdown Previewer?",
      body: "Markdown is the de facto standard for README files, documentation, blog posts, and issue trackers. A Markdown previewer lets you write in plain text with simple formatting syntax and instantly see the rendered HTML output. Our previewer supports GitHub Flavored Markdown including tables, task lists, strikethrough, and code blocks with syntax highlighting.",
    },
    howToUse: [
      "Type or paste Markdown text in the left panel",
      "The right panel shows the rendered HTML preview, updated as you type",
      "Use the toolbar for quick insertion of headings, links, images, and code blocks",
      "Copy the raw HTML output for pasting into CMS platforms or email templates",
    ],
    faq: [
      { question: "Does it support GitHub Flavored Markdown?", answer: "Yes. Tables, task lists (<code>- [ ]</code>), strikethrough (<code>~~text~~</code>), autolinks, and fenced code blocks with language hints are all supported. Emoji shortcodes are also rendered." },
      { question: "Is the output sanitized against XSS?", answer: "Yes. Raw HTML in Markdown input is sanitized using DOMPurify before rendering, so malicious scripts cannot execute in the preview." },
      { question: "Can I export the rendered HTML?", answer: "Yes. Click the copy button in the output panel to get the sanitized HTML, ready for pasting into any CMS, email template, or static site." },
    ],
    keywords: ["markdown previewer", "markdown editor", "markdown to html", "markdown live preview", "online markdown editor", "markdown viewer"],
  },
};