# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Developers and operators who work in a terminal and need to inspect and filter live log output in a local browser. They use Streamline while investigating an issue or monitoring a running process.

## Product Purpose

Streamline helps people find and inspect relevant entries in a running stream of logs. They can narrow the visible results, inspect individual records, and return to following new output when they are ready.

## Positioning

A local Go binary serves the browser interface and captures output from stdin or a command. Recognized log formats become structured records that users can search, filter, and display in selectable columns. Unrecognized plain output remains available in a raw text view.

## Operating Context

Users start Streamline from a shell or open a command tab in the browser. Output can continue while they inspect an older entry or switch sources. Each source retains its viewer settings, and saved configurations let users reuse searches, filters, and column selections.

## Capabilities and Constraints

- Auto mode recognizes common structured log formats. Text mode streams individual lines, and JSON document mode reads a complete object or array of objects after input ends.
- Search and field filters apply to parsed records. The viewer can display raw output when structured parsing is unavailable.
- The log table loads and renders visible rows on demand. Row details provide access to fields beyond the currently selected columns.
- Command tabs are supported on Linux and macOS. Commands capture output without interactive terminal input.

## Product Principles

- Keep incoming output easy to follow while giving users control over when the view moves.
- Preserve the selected record and applied viewer settings while users investigate a source.
- Make it possible to move from a stream of output to a specific record using search, filters, row navigation, and row details.

## Accessibility & Inclusion

Preserve keyboard access to source tabs, search, columns, filters, row navigation, and row details. Keep ordinary text editing and focus behavior available while global shortcuts are active.
