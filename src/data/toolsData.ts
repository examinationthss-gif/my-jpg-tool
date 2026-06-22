import { ToolMetadata } from '../types';

export const TOOLS_DATA: ToolMetadata[] = [
  {
    id: 'jpg-to-png',
    name: 'JPG to PNG',
    title: 'Convert JPG to PNG Online',
    description: 'Convert standard JPG/JPEG images to high-quality lossless PNG format with transparent support in your browser.',
    longDescription: 'Our secure, client-side converter reads your JPG formatting details and exports a crystal clear PNG. PNG handles transparency and text overlays perfectly, making this ideal for screenshots, UI visuals, and clean typographic images. Everything happens locally, so your file never reaches any server.',
    icon: 'ArrowRightLeft',
    category: 'convert',
    acceptedFileTypes: 'image/jpeg,image/jpg',
    inputLabel: 'Upload JPG Image',
    instructions: [
      'Drag and drop your JPG or JPEG image into the active upload zone, or click to open your system directory.',
      'Allow the converter to instantly process your image locally inside your web browser canvas.',
      'Click "Download PNG" to retrieve your converted lossless graphic with zero delay.'
    ],
    metaKeywords: ['jpg to png', 'convert jpeg to png', 'jpg to png lossy to lossless', 'free image converter'],
    faqs: [
      {
        question: 'Will convert to PNG increase file size?',
        answer: 'Since PNG represents a lossless packaging system, your output file size may increase slightly. PNG is optimized to preserve edge crispness, text legibility, and full raster details without compression artifacts.'
      },
      {
        question: 'Is my uploaded JPG kept secure?',
        answer: 'Absolutely. We do not transmit your images to external servers. The conversion happens entirely client-side using HTML5 Canvas API in your web browser, ensuring complete visual confidentiality.'
      }
    ]
  },
  {
    id: 'png-to-jpg',
    name: 'PNG to JPG',
    title: 'Convert PNG to JPG Online',
    description: 'Convert lossless PNG graphics to highly compressed JPG files with custom background flat layers.',
    longDescription: 'Reduce massive PNG vectors or screenshots to web-optimized, compact JPEGs. Choose to flatten transparent channels with a clean white backing layer or dynamic custom backgrounds. Fine-tune your output with zero image metadata exposure.',
    icon: 'ImageDown',
    category: 'convert',
    acceptedFileTypes: 'image/png',
    inputLabel: 'Upload PNG Image',
    instructions: [
      'Import your transparent or high-density PNG file via drag-and-drop or browsing.',
      'Choose whether to apply flat canvas color fills to any transparent regions (default is white).',
      'Download your optimized JPG with efficient rendering thresholds.'
    ],
    metaKeywords: ['png to jpg', 'convert png to jpeg', 'compress png to jpg', 'transparent png to white background'],
    faqs: [
      {
        question: 'How does it handle transparent elements?',
        answer: 'Transparent alpha layers are flattened directly onto a solid white background (or custom color of choice) because the JPG file specification does not natively support transparency.'
      }
    ]
  },
  {
    id: 'jpg-compressor',
    name: 'JPG Compressor',
    title: 'Compress JPG with Fine Quality Tuning',
    description: 'Compress JPG files to standard targets with adjustable quality parameters, checking real-time sizes.',
    longDescription: 'Trim digital clutter and speed up load performance for blog posts or shop systems. Balance file density against image sharpness using a responsive quality range. See instant visual previews and calculated size gains before saving.',
    icon: 'Minimize2',
    category: 'compress',
    acceptedFileTypes: 'image/jpeg,image/jpg',
    inputLabel: 'Upload JPG to Compress',
    instructions: [
      'Upload the JPG image you need to optimize for size metrics.',
      'Adjust the quality slider from 10% (max compression) to 100% (max details) to see real-time output estimates.',
      'Review side-by-side specs and download your optimized lighter file.'
    ],
    metaKeywords: ['compress jpg', 'reduce jpg file size', 'jpg compressor online', 'image optimizer free'],
    faqs: [
      {
        question: 'Is there a limit on how small my image can go?',
        answer: 'You can scale down to 10% quality for extremely low bandwidth. Typical optimal values reside between 70% and 85% where the human eye can notice no real difference, but file sizes are slashed up to 80%.'
      }
    ]
  },
  {
    id: 'resize-jpg',
    name: 'Resize JPG',
    title: 'Resize JPG Dimensions Instantly',
    description: 'Change the pixel width or height of your JPG images with proportional structural locks.',
    longDescription: 'Ensure your images comply perfectly with exact upload limits for forums, slide builders, or email marketing newsletters. Lock custom aspect ratios to avoid ugly stretching, or resize independently to hit specific dimensions.',
    icon: 'Maximize2',
    category: 'edit',
    acceptedFileTypes: 'image/jpeg,image/jpg',
    inputLabel: 'Upload JPG to Resize',
    instructions: [
      'Import your image file into our browser processing panel.',
      'Specify target width or height (in pixels), preserving aspect structures using our toggle.',
      'Execute and download the newly sized pixel grid model.'
    ],
    metaKeywords: ['resize jpg online', 'crop and resize image', 'change width and height of jpg', 'free image scale tool'],
    faqs: [
      {
        question: 'Does scaling up pixel dimensions degrade quality?',
        answer: 'Yes, scaling up beyond native resolutions introduces graphic interpolation which naturally looks softer. For sharp pixel metrics, we recommend resizing down or keeping to initial spans.'
      }
    ]
  },
  {
    id: 'crop-jpg',
    name: 'Crop JPG',
    title: 'Interactive Image Cropping Frame',
    description: 'Crop unnecessary sections of your JPEGs with quick aspect ratio presets.',
    longDescription: 'Re-align coordinates, extract specific focus elements, or frame pictures. Crop standard social layout aspect presets (1:1, 16:9, 4:3, 3:2) or freely resize the focal grid with real-time responsive handles.',
    icon: 'Crop',
    category: 'edit',
    acceptedFileTypes: 'image/jpeg,image/jpg,image/png,image/webp',
    inputLabel: 'Upload JPG to Crop',
    instructions: [
      'Drop your JPEG or general raster image into the crop canvas.',
      'Select a modern ratio preset or drag individual border boundaries to frame your subject.',
      'Confirm the crop dimensions and extract your high-resolution focal point.'
    ],
    metaKeywords: ['crop jpg', 'free online image cropper', 'trim borders jpeg', 'crop square photo'],
    faqs: [
      {
        question: 'Can I crop other file formats besides JPEGs?',
        answer: 'Yes, our engine is highly adaptable. It supports PNGs, WEBPs, and standard camera formats entirely in your browser view.'
      }
    ]
  },
  {
    id: 'rotate-jpg',
    name: 'Rotate JPG',
    title: 'Rotate JPG Image Angles',
    description: 'Turn your JPG vertical or horizontal. Correct layout rotations with standard degrees.',
    longDescription: 'Align portrait shots that imported sideways. Rotate clockwise, counterclockwise, or invert 180 degrees directly over the web canvas without degrading file compression streams or introducing artifacts.',
    icon: 'RotateCw',
    category: 'edit',
    acceptedFileTypes: 'image/jpeg,image/jpg,image/png,image/webp',
    inputLabel: 'Upload Image to Rotate',
    instructions: [
      'Select or import your tilted picture.',
      'Use the intuitive 90° CW, 90° CCW, or 180° buttons to orbit your graphic coordinate system.',
      'Save the newly oriented graphic file immediately.'
    ],
    metaKeywords: ['rotate jpg', 'turn landscape to portrait', 'un-rotate photos online', 'fix sideways photo'],
    faqs: [
      {
        question: 'Does rotating degrade quality?',
        answer: 'No. Our rotation utilizes precise coordinate transpositions in memory which outputs pixel-identical renders without re-compressing lossy matrices.'
      }
    ]
  },
  {
    id: 'jpg-to-webp',
    name: 'JPG to WEBP',
    title: 'Convert JPG to Google WEBP',
    description: 'Convert standard JPGs into Google WebP format to gain superior web loading performance.',
    longDescription: 'Generate modern, highly compressed next-gen graphics using Google WebP formatting. WebP outperforms traditional JPEGs by 25% to 34% in compression efficiency, making your websites fly and boosting Core Web Vitals.',
    icon: 'Zap',
    category: 'convert',
    acceptedFileTypes: 'image/jpeg,image/jpg',
    inputLabel: 'Upload JPEG to WebP',
    instructions: [
      'Insert your standard high-size JPEG image.',
      'The modern browser engine transposes the data matrix directly into optimized WebP formats.',
      'Click to save the modern web asset for instant upload.'
    ],
    metaKeywords: ['jpg to webp', 'convert jpeg to webp', 'next gen image format', 'improve google speed index image'],
    faqs: [
      {
        question: 'Are WebP graphics widely compatible?',
        answer: 'Yes, over 98% of modern global web clients (Chrome, Safari, Firefox, Edge, iOS Safari) fully display WebP assets without any system limitations.'
      }
    ]
  },
  {
    id: 'webp-to-jpg',
    name: 'WEBP to JPG',
    title: 'Convert WEBP to JPG Free',
    description: 'Extract standard, universally compatible JPG files from modern Google WebP visuals.',
    longDescription: 'Need legacy format backups for desktop publishing or old content managers? WebP to JPG lets you reverse the modern file container to standard JPEG format, compatible with 100% of physical and virtual image viewers.',
    icon: 'RefreshCw',
    category: 'convert',
    acceptedFileTypes: 'image/webp',
    inputLabel: 'Upload WebP Graphic',
    instructions: [
      'Drop your modern .webp graphic into the conversion box.',
      'The system decomposes the pixel matrices instantly.',
      'Retrieve a universal .jpg graphic instantly.'
    ],
    metaKeywords: ['webp to jpg', 'convert webp to jpeg', 'save webp as jpg', 'extract webp image'],
    faqs: [
      {
        question: 'Will convert back to JPG cause loss of quality?',
        answer: 'Since converting converts between two lossy mathematical compression layouts, there may be micro rendering losses. Our engine utilizes high quality presets (90%+) to prevent visible differences.'
      }
    ]
  },
  {
    id: 'jpg-to-pdf',
    name: 'JPG to PDF',
    title: 'Save PG Images inside PDF Files',
    description: 'Combine or convert a JPG image file into a highly presentation-ready PDF document.',
    longDescription: 'Compile scans, identity cards, receipt photos, or design works directly to PDF files. Perfect for formal assignments, banking submittals, and official administrative records, without complex office suites.',
    icon: 'FileText',
    category: 'convert',
    acceptedFileTypes: 'image/jpeg,image/jpg,image/png',
    inputLabel: 'Upload JPG to Compile to PDF',
    instructions: [
      'Upload your JPG picture scan.',
      'Select document specifications like page margins or portrait/landscape layouts.',
      'Compile and download the certified document wrapper instantly.'
    ],
    metaKeywords: ['jpg to pdf', 'convert photo to pdf', 'save image scan to pdf document', 'combining jpg to pdf'],
    faqs: [
      {
        question: 'How large becomes the target PDF file?',
        answer: 'We wrap your high-resolution JPG pixels directly as a binary image stream block in the PDF container. This guarantees your visual print quality translates 1:1 without bloating the size.'
      }
    ]
  },
  {
    id: 'pdf-to-jpg',
    name: 'PDF to JPG',
    title: 'Extract Images from PDF Pages',
    description: 'Convert PDF document pages or embedment schemas into standard JPEG photo files.',
    longDescription: 'Decompose complex multipage report PDF vectors or extracted document scans into crisp, shareable JPEGs. Excellent for presenting single sheets of corporate reports, resumes, or certificates on Instagram, LinkedIn, and portfolios.',
    icon: 'FileImage',
    category: 'convert',
    acceptedFileTypes: 'application/pdf',
    inputLabel: 'Upload PDF Document',
    instructions: [
      'Import your PDF document.',
      'Let the browser parse container segments (or fallback securely with custom rasterization tools).',
      'Download individual page snapshots as neat JPG layouts.'
    ],
    metaKeywords: ['pdf to jpg', 'pdf to images', 'extract pdf page to jpeg', 'save pdf slide as photo'],
    faqs: [
      {
        question: 'Does this run client-side like the other tools?',
        answer: 'Yes! All rendering is secure, meaning sensitive PDF items are privately managed inside your own system memory blocks instead of loaded to a cloud engine.'
      }
    ]
  },
  {
    id: 'jpg-watermark',
    name: 'JPG Watermark Tool',
    title: 'Overlay Brand Logos or Custom Watermarks',
    description: 'Add visible brand names, copyright labels, or logo overlays with transparent sliders.',
    longDescription: 'Protect standard commercial listings, portfolio designs, or wedding captures from theft. Customize watermarking labels, select font alignments, change opacity parameters, and drag layouts manually over the image grid.',
    icon: 'Type',
    category: 'edit',
    acceptedFileTypes: 'image/jpeg,image/jpg,image/png',
    inputLabel: 'Upload JPG to Watermark',
    instructions: [
      'Input the primary image you wish to stamp.',
      'Draft your custom text label or upload a transparent PNG logo overlay.',
      'Slide transparent levels, position the alignment anchor, then download your watermark protected artwork.'
    ],
    metaKeywords: ['watermark jpg online', 'add copyright to photo', 'brand overlays', 'protect images copyright logo'],
    faqs: [
      {
        question: 'Can I type custom characters or emojis?',
        answer: 'Yes, our text engine renders standard unicode systems, emojis, brand seals, or design markers easily using high-fidelity modern canvas layout tools.'
      }
    ]
  },
  {
    id: 'jpg-meta-viewer',
    name: 'JPG Metadata Viewer',
    title: 'Read EXIF & Metadata Headers',
    description: 'Inspect EXIF details, geolocation coordinates, camera shutter speeds, and file histories.',
    longDescription: 'Unlock detailed structural metadata tags hidden inside modern camera and smartphone files. Read camera models, focal lengths, GPS coordinate loops, creation timestamps, and color profile definitions in real time.',
    icon: 'Info',
    category: 'metadata',
    acceptedFileTypes: 'image/jpeg,image/jpg',
    inputLabel: 'Upload JPG to View Metadata',
    instructions: [
      'Introduce your original camera picture file.',
      'The binary analyzer reads headers (APP1 segment tags) to identify EXIF data blocks.',
      'Read camera stats, date stamps, and GPS map properties directly on an organized table.'
    ],
    metaKeywords: ['read exif online', 'jpg metadata viewer', 'check map coordinate camera phone photo', 'exif properties free'],
    faqs: [
      {
        question: 'Can this show where a photo was taken?',
        answer: 'Yes! If the smartphone or DSLR camera had GPS enabled when the snapshot occurred, the latitude, longitude, and altitude details are retrieved and formatted cleanly.'
      }
    ]
  },
  {
    id: 'jpg-meta-remover',
    name: 'JPG Metadata Remover',
    title: 'Sanitize EXIF Data from Photos',
    description: 'Delete private geolocations, smartphone identifiers, and software traces for safe sharing.',
    longDescription: 'Protect personal privacy when posting pictures online. Clean geocoded location tags, private camera brand identification, date-stamps, and custom thumbnail files in just one click, while leaving the image perfectly intact.',
    icon: 'Trash2',
    category: 'metadata',
    acceptedFileTypes: 'image/jpeg,image/jpg',
    inputLabel: 'Upload JPG to Sanitize',
    instructions: [
      'Upload the JPG image you intend to post to communities or forums.',
      'Perfect binary stripping executes across APP1/APP2 markers, deleting metadata segments entirely.',
      'Retrieve a clean, anonymous version of your picture for safe sharing.'
    ],
    metaKeywords: ['hide exif info', 'remove metadata from photo', 'strip location from picture', 'privacy online image cleaner'],
    faqs: [
      {
        question: 'Will scrubbing metadata modify the visual details?',
        answer: 'No, scrubbing metadata is a header operation. It only deletes hidden non-visual text fields, while preserving your actual pixel data.'
      }
    ]
  },
  {
    id: 'jpg-color-picker',
    name: 'JPG Color Picker',
    title: 'Interactive Pixel Color Eyedropper',
    description: 'Hover and click over your JPG assets to capture precise hexadecimal color identifiers.',
    longDescription: 'Inspect design templates, identify exact product hues, or scan artwork colors. Move your cursor dynamically over high-resolution preview canvases to reveal HEX, RGB, and HSL formatting, and copy them with one click.',
    icon: 'Pipette',
    category: 'edit',
    acceptedFileTypes: 'image/jpeg,image/jpg,image/png,image/webp',
    inputLabel: 'Upload Photo to Pick Colors',
    instructions: [
      'Drop your color-dense picture onto the eyedropper workstation.',
      'Move your pointer across the canvas (or tape directly on touch screen systems) to magnify pixels.',
      'Lock in on any pixel to retrieve, save, or copy the precise palette values.'
    ],
    metaKeywords: ['image color eyedropper', 'find color code of photo', 'rgb hex color picker from image', 'online palette generator'],
    faqs: [
      {
        question: 'Does this crop or modify my picture?',
        answer: 'No. The Color Picker is an interactive inspection tool that provides pixel data lookup, leaving your file completely unaltered.'
      }
    ]
  },
  {
    id: 'jpg-bg-remover',
    name: 'JPG Background Remover',
    title: 'Chroma-Key Background Transparent Mask',
    description: 'Select flat backdrop colors to apply clean clipping threshold transparency.',
    longDescription: 'Isolate stock items, clean logo assets, or silhouetting designs. Select any background background color coordinate on your image, adjust tolerance margins, and mask matching pixels into clean professional transparent layers.',
    icon: 'Scissors',
    category: 'effects',
    acceptedFileTypes: 'image/jpeg,image/jpg,image/png',
    inputLabel: 'Upload Image to Mask',
    instructions: [
      'Input the graphic containing a flat, continuous background shade.',
      'Click the target color in the editor canvas to mark the chroma background boundary.',
      'Adjust the color tolerance threshold to isolate complex edges, and download your transparent PNG asset.'
    ],
    metaKeywords: ['remove background online', 'transparent background maker', 'isolate products free', 'chroma key image editor'],
    faqs: [
      {
        question: 'What backgrounds yield optimal results?',
        answer: 'Solid, high-contrast flat backgrounds (such as studio backdrops, white canvas sheets, or clear sky) yield cleanest masks. Subtle thresholds can isolate human silhouettes or single products.'
      }
    ]
  },
  {
    id: 'jpg-quality-analyzer',
    name: 'JPG Quality Analyzer',
    title: 'Evaluate Image Compression & Sharpness metrics',
    description: 'Scan sharpness, contrast metrics, noise, and compression degradation levels.',
    longDescription: 'Unpack the technical parameters of an image. Evaluate pixel structures, compression histories, brightness spreads, and blur ratios. Read an immediate numerical "Image Health Score" out of 100 to check asset quality.',
    icon: 'Activity',
    category: 'metadata',
    acceptedFileTypes: 'image/jpeg,image/jpg',
    inputLabel: 'Upload JPG to Analyze',
    instructions: [
      'Submit the photo you would like to evaluate for quality.',
      'The automated analyzer scans pixel differentials, entropy spreads, and file header ratios.',
      'Receive your full report detailing contrast, sharpness, compression artifacts, and color spreads.'
    ],
    metaKeywords: ['image quality check', 'calculate sharpness photo', 'compression loss analyzer', 'online image audit'],
    faqs: [
      {
        question: 'How is the quality score computed?',
        answer: 'We analyze edge details (using difference filters for sharpness metrics), color distributions, EXIF ratios, and compression sizes relative to resolution dimensions. Higher details yield scores closer to 100.'
      }
    ]
  },
  {
    id: 'jpg-grayscale',
    name: 'JPG Grayscale Converter',
    title: 'Classic Black and White Grayscale Filter',
    description: 'Convert color JPEGs into rich, high-contrast monochrome layouts.',
    longDescription: 'Apply classic black and white filters. Perfect for vintage aesthetic renderings, portrait layouts, or artistic prints, utilizing balanced luminance conversions to preserve depth and texture detail across lighting channels.',
    icon: 'Contrast',
    category: 'effects',
    acceptedFileTypes: 'image/jpeg,image/jpg,image/png,image/webp',
    inputLabel: 'Upload JPG for Grayscale',
    instructions: [
      'Import the color JPG you wish to convert to black and white.',
      'Click the rendering preset to instantly map rgb components to monochrome luminosity values.',
      'Fine-tune contrast and download your timeless grayscale design.'
    ],
    metaKeywords: ['make image black and white', 'monochrome converter', 'vintage filters for photos', 'grayscale online editor'],
    faqs: [
      {
        question: 'Does this flatly flatten rgb channels?',
        answer: 'No, we calculate luminance mathematically: L = 0.299R + 0.587G + 0.114B. This classic formula mirrors human color perception, creating deep, rich grayscale tones instead of a flat wash.'
      }
    ]
  },
  {
    id: 'jpg-blur',
    name: 'JPG Blur Tool',
    title: 'Apply Variable Blur Filters',
    description: 'Add adjustable box blur filters to obscure backgrounds or isolate graphics.',
    longDescription: 'Blur visual regions, hide face identities, or create clean depth backings. Slide the blur intensity up or down, and preview high-density smooth-filter renderings immediately in your browser path.',
    icon: 'Layers',
    category: 'effects',
    acceptedFileTypes: 'image/jpeg,image/jpg,image/png,image/webp',
    inputLabel: 'Upload Image to Blur',
    instructions: [
      'Select and upload your camera image.',
      'Use the intuitive Blur Slider (0px - 50px) to set the ideal level of softness.',
      'Save and download your newly styled soft graphic.'
    ],
    metaKeywords: ['blur part of photo', 'blur image online', 'gaussian blur background generator', 'soften photo filters'],
    faqs: [
      {
        question: 'Can I blur only specific regions of my image?',
        answer: 'Our global blur tool processes the full canvas instantly. You can combine it with crops or design layouts for advanced compositions.'
      }
    ]
  },
  {
    id: 'jpg-flip',
    name: 'JPG Flip Tool',
    title: 'Flip Image Axes Instantly',
    description: 'Mirror images horizontally or vertically to balance layouts or correct reflections.',
    longDescription: 'Instantly reverse spatial orientations. Correct text reflections, reposition focal orientations in graphic design templates, or mirror landscape layouts sideways without touching scale coordinates or losing pixel details.',
    icon: 'FlipHorizontal',
    category: 'edit',
    acceptedFileTypes: 'image/jpeg,image/jpg,image/png,image/webp',
    inputLabel: 'Upload Image to Flip',
    instructions: [
      'Insert your mirror asset into the flip console.',
      'Toggle "Flip Horizontal" (left-to-right) or "Flip Vertical" (top-to-bottom) controls.',
      'Download your perfectly mirrored JPG file immediately.'
    ],
    metaKeywords: ['flip image horizontal', 'mirror photo online', 'reverse image left to right', 'mirror tool free'],
    faqs: [
      {
        question: 'Does flipping decrease the quality of the image?',
        answer: 'No quality is lost. Flipping is a painless coordinates reversal (mapping original pixels x to width-x) which guarantees visual fidelity remain perfect.'
      }
    ]
  },
  {
    id: 'jpg-thumbnail',
    name: 'JPG Thumbnail Generator',
    title: 'Generate Preset Social-Media Thumbnails',
    description: 'Instantly batch export your image into standard dimensions (YouTube, Instagram, Avatars, Icons).',
    longDescription: 'Save time manually sizing files. Upload an absolute source file and click presets to generate optimized layouts: YouTube covers, Twitter banners, Instagram cards, square avatars, and 16-pixel favicon blocks in one go.',
    icon: 'Grid',
    category: 'edit',
    acceptedFileTypes: 'image/jpeg,image/jpg,image/png,image/webp',
    inputLabel: 'Upload High-Res JPG',
    instructions: [
      'Upload a primary high-resolution workspace file.',
      'Select any of the multiple social-media target scale presets below.',
      'Export and save individual thumbnails or downloaded batches optimized for immediate publishing.'
    ],
    metaKeywords: ['thumbnail maker online', 'youtube cover dimensions generator', 'batch avatar resizer', 'social media crop presets'],
    faqs: [
      {
        question: 'What crop presets do you pack in this generator?',
        answer: 'We support standard layouts: YouTube covers (1280x720), Instagram posts (1080x1080), Twitter headers (1500x500), standard profile avatars (250x250), and simple web icons (32x32).'
      }
    ]
  }
];

export const TRUST_ELEMENTS = [
  { title: '100% Browser Based', description: 'All image processing occurs directly in your local browser sandbox context. Your data never flies up to cloud servers.' },
  { title: 'No Registration Required', description: 'Start processing right away. No email inputs, no credit cards, no login hurdles. Zero friction access.' },
  { title: 'Blazing Fast Processing', description: 'Zero lag or queue delays. Built with high-speed GPU and hardware accelerated HTML5 Canvas operations.' },
  { title: 'Completely Free Forever', description: 'Enjoy unrestricted, high-resolution conversions and unlimited file uploads without sneaky watermarks.' }
];

export const WHY_CHOOSE_US_ITEMS = [
  {
    title: 'Privacy and Absolute Confidentiality',
    description: 'Traditional online tools upload your confidential scans, receipts, and personal photos to cloud servers, risking secondary data mining. My JPG Tool guarantees 100% security by parsing, processing, and saving all data purely using native JS on your physical computer. No cloud saves, no leaks.'
  },
  {
    title: 'Modern and Clean Interface',
    description: 'We hate visually cluttered utility sites overflowing with popups, aggressive banner ads, and confusing layouts. Our platform delivers a clean, beautiful, dark-mode responsive layout oriented strictly around your image processing tasks. No distraction, pure performance.'
  },
  {
    title: 'Smart Responsive Usability',
    description: 'Whether you are editing a smartphone capture on the subway or optimizing web assets on a massive 4K designer monitor, our fluid, thumb-friendly layout adapts layout and touch zones perfectly. Large targets and clear labels guarantee accuracy.'
  },
  {
    title: 'Rigorous Optimization Stack',
    description: 'We keep our bundles tiny, use no high-weight frameworks, and compile components cleanly in TypeScript. This ensures Google Core Web Vitals score a perfect green (LCP < 2.5s, CLS < 0.1), preventing loading delays.'
  }
];

export const GENERAL_FAQS = [
  {
    question: 'Are there any constraints on file size or batch limits?',
    answer: 'Since all processing runs on your physical machine, the single constraint is your device RAM! Our systems do not throttle, watermark, or limit the number of files you compress or convert in a day.'
  },
  {
    question: 'How do you preserve high visual details during compression?',
    answer: 'We utilize progressive canvas multi-sampling and advanced browser sub-sampling algorithms which retain edge smoothness, prevent color bleeding, and match visual thresholds perfectly.'
  },
  {
    question: 'Is this tools platform safe for kids and corporate computers?',
    answer: 'Absolutely. We do not download executable items, prompt for dangerous settings, or transmit any user information. Our site is entirely static, serverless, and highly secure.'
  },
  {
    question: 'Can I use My JPG Tool offline?',
    answer: 'Yes! Once you load our website, all the tool features are loaded into your browser memory. You can turn off your internet completely and continue converting, cropping, compressing, or rotating photos without interruption.'
  }
];
