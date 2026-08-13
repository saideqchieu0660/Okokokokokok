const fs = require('fs');

let doc = fs.readFileSync('src/components/DocumentConverter.tsx', 'utf8');
doc = doc.replace(/importTab: "file" \| "text" \| "json" \| "manual";/g, 'importTab: "file" | "text" | "json" | "manual" | "united";');
fs.writeFileSync('src/components/DocumentConverter.tsx', doc);

let card = fs.readFileSync('src/vibe-sandbox/VibeFanoutDeckCard.tsx', 'utf8');
card = card.replace(/import \{ .*Card.* \} from "\.\.\/lib\/store";/, 'import { Deck } from "../lib/store";');
fs.writeFileSync('src/vibe-sandbox/VibeFanoutDeckCard.tsx', card);

