#!/usr/bin/env node
import './failures.mjs';
import { build } from './build.mjs';

await build({
  feedUrl: 'https://milwaukee.here.events/events.json',
  archiveUrl: 'https://raw.githubusercontent.com/sfosdal/milwaukee-events/archive/events-archive.json',
});
